/**
 * Blessings persistence service with server-verified private read access.
 *
 * Security model:
 *   - Public site (/): Guests can ONLY submit new blessings (write-only).
 *     Submitted blessings are NEVER fetched or rendered on the main site.
 *   - Private page (/couple-blessings): Requests require the couple's passcode.
 *     When VITE_BLESSINGS_API_URL is configured (recommended for production),
 *     the backend verifies the passcode BEFORE returning or deleting any data,
 *     so unauthorized users never receive submitted blessings over the network.
 */

const STORAGE_KEY = 'aalind_roshni_blessings_v2';
const REMOTE_URL = import.meta.env.VITE_BLESSINGS_API_URL?.trim() || '';
const LOCAL_PASSCODE_HASH =
  '96ff78572aa1e298d0d256f09fcea91c73eea4f7b685db4c7a8bf206e09d20ad';

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function verifyLocalPasscode(code) {
  const normalized = code.trim().toUpperCase();
  if (window.crypto?.subtle) {
    const hash = await sha256Hex(normalized);
    return hash === LOCAL_PASSCODE_HASH;
  }
  return false;
}

function readLocalBlessings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalBlessings(items) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function isCloudSyncEnabled() {
  return Boolean(REMOTE_URL);
}

/**
 * Guest write-only submission from the main wedding invitation page.
 */
export async function addBlessing({ name, relation, message, hearts = 0 }) {
  const newEntry = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `b-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: name.trim(),
    relation: relation.trim(),
    message: message.trim(),
    hearts: Math.max(0, Number(hearts) || 0),
    favorite: false,
    createdAt: new Date().toISOString(),
  };

  if (REMOTE_URL) {
    const response = await fetch(REMOTE_URL, {
      method: 'POST',
      // Use text/plain to avoid CORS preflight OPTIONS requests rejected by Google Apps Script
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'create', blessing: newEntry }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.ok === false) {
      throw new Error(data?.error || 'Could not send your blessing right now. Please try again.');
    }
    return newEntry;
  }

  // Local preview mode fallback
  const current = readLocalBlessings();
  writeLocalBlessings([newEntry, ...current]);
  return newEntry;
}

/**
 * Private couple-only read. Passcode is verified server-side when cloud sync
 * is enabled (VITE_BLESSINGS_API_URL).
 */
export async function fetchPrivateBlessings(passcode) {
  const code = passcode.trim();
  if (!code) {
    throw new Error('Please enter the private passcode.');
  }

  if (REMOTE_URL) {
    const separator = REMOTE_URL.includes('?') ? '&' : '?';
    const response = await fetch(
      `${REMOTE_URL}${separator}action=list&passcode=${encodeURIComponent(code)}`,
      { method: 'GET' }
    );
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.ok === false) {
      throw new Error(data?.error || 'Incorrect passcode. Access denied.');
    }
    const list = Array.isArray(data) ? data : data?.blessings || [];
    return list;
  }

  // Frontend-only passcode verification (case-insensitive)
  const valid = await verifyLocalPasscode(code);
  if (!valid) {
    throw new Error('Incorrect passcode. Access denied.');
  }
  return readLocalBlessings();
}

/**
 * Toggle favorite/pin state for a blessing inside the private wall.
 */
export async function toggleBlessingFavorite(id, favorite, passcode) {
  if (REMOTE_URL) {
    const response = await fetch(REMOTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'favorite', id, favorite, passcode }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.ok === false) {
      throw new Error(data?.error || 'Could not update favorite status.');
    }
    return data?.blessings || null;
  }

  const updated = readLocalBlessings().map((item) =>
    item.id === id ? { ...item, favorite } : item
  );
  writeLocalBlessings(updated);
  return updated;
}

/**
 * Delete a blessing inside the private wall (server-verified in cloud mode).
 */
export async function deletePrivateBlessing(id, passcode) {
  if (REMOTE_URL) {
    const response = await fetch(REMOTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'delete', id, passcode }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.ok === false) {
      throw new Error(data?.error || 'Could not delete this blessing.');
    }
    return data?.blessings || null;
  }

  const updated = readLocalBlessings().filter((item) => item.id !== id);
  writeLocalBlessings(updated);
  return updated;
}

/**
 * Exports all blessings to a clean CSV keepsake file for the couple.
 */
export function exportBlessingsCsv(items) {
  const escape = (val = '') => `"${String(val).replace(/"/g, '""')}"`;
  const rows = [
    ['Name', 'Relationship', 'Hearts Collected', 'Favorite', 'Message', 'Submitted At']
      .map(escape)
      .join(','),
    ...items.map((item) =>
      [
        item.name,
        item.relation,
        Number(item.hearts) || 0,
        item.favorite ? 'Yes' : 'No',
        item.message,
        item.createdAt,
      ]
        .map(escape)
        .join(',')
    ),
  ];
  const blob = new Blob([rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Aalind-and-Roshni-Blessings.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
