/**
 * Pluggable blessings persistence & approval-moderation service.
 *
 * Every submitted blessing has a moderation status:
 *   - 'pending'  : Saved safely for the couple; NOT visible on public wall.
 *   - 'approved' : Visible publicly to all guests on the Blessings Wall.
 *   - 'hidden'   : Archived/hidden from public wall; kept for the couple.
 *
 * Persistence modes:
 *   - Default (local mode): Saved persistently in localStorage (survives page
 *     reloads on the current browser — ideal for local preview/testing).
 *   - Cloud mode: Set VITE_BLESSINGS_API_URL in .env to a Google Apps Script
 *     Web App URL or backend endpoint supporting:
 *       GET  ?scope=public|all
 *       POST { action: 'create'|'update'|'delete', ... }
 */

const STORAGE_KEY = 'aalind_roshni_blessings_v2';
const REMOTE_URL = import.meta.env.VITE_BLESSINGS_API_URL?.trim() || '';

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
 * Loads blessings.
 *   scope = 'public' -> returns ONLY status === 'approved'
 *   scope = 'all'    -> returns ALL submissions (for couple's review)
 */
export async function loadBlessings(scope = 'public') {
  let list = [];

  if (REMOTE_URL) {
    try {
      const separator = REMOTE_URL.includes('?') ? '&' : '?';
      const response = await fetch(`${REMOTE_URL}${separator}scope=${scope}`, {
        method: 'GET',
      });
      if (response.ok) {
        const data = await response.json();
        const remoteList = Array.isArray(data) ? data : data?.blessings;
        if (Array.isArray(remoteList)) {
          list = remoteList;
          if (scope === 'all') {
            writeLocalBlessings(remoteList);
          }
          return scope === 'public'
            ? list.filter((item) => item.status === 'approved')
            : list;
        }
      }
    } catch {
      // Fall back cleanly to local cache if network fails
    }
  }

  list = readLocalBlessings();
  return scope === 'public'
    ? list.filter((item) => item.status === 'approved')
    : list;
}

/**
 * Submits a new guest blessing. Always defaults to status = 'pending' so only
 * approved wishes appear publicly on the Blessings Wall.
 */
export async function addBlessing({ name, relation, message }) {
  const newEntry = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `b-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: name.trim(),
    relation: relation.trim(),
    message: message.trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  if (REMOTE_URL) {
    const response = await fetch(REMOTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'create', blessing: newEntry }),
    });
    if (!response.ok) {
      throw new Error('Could not save your blessing right now. Please try again.');
    }
  }

  const current = readLocalBlessings();
  const updated = [newEntry, ...current];
  writeLocalBlessings(updated);
  return { entry: newEntry, all: updated };
}

/**
 * Updates moderation status ('approved' | 'hidden' | 'pending').
 */
export async function updateBlessingStatus(id, status) {
  if (REMOTE_URL) {
    const response = await fetch(REMOTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update', id, status }),
    });
    if (!response.ok) {
      throw new Error('Could not update blessing status. Please try again.');
    }
  }

  const updated = readLocalBlessings().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  writeLocalBlessings(updated);
  return updated;
}

/**
 * Removes a blessing entry permanently.
 */
export async function deleteBlessing(id) {
  if (REMOTE_URL) {
    const response = await fetch(REMOTE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete', id }),
    });
    if (!response.ok) {
      throw new Error('Could not delete blessing. Please try again.');
    }
  }

  const updated = readLocalBlessings().filter((item) => item.id !== id);
  writeLocalBlessings(updated);
  return updated;
}

/**
 * Exports all submitted blessings as a clean CSV file for the couple to keep.
 */
export function exportBlessingsCsv(items) {
  const escape = (val = '') => `"${String(val).replace(/"/g, '""')}"`;
  const rows = [
    ['Name', 'Relation', 'Status', 'Message', 'Submitted At'].map(escape).join(','),
    ...items.map((item) =>
      [item.name, item.relation, item.status, item.message, item.createdAt]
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
