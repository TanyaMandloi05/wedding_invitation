# Private Blessings Backend Setup (Shared Cloud Storage + Real Privacy)

Without a backend URL, browsers fall back to local device storage (`localStorage`), which means each guest only sees wishes submitted on **their own phone/browser**, and Aalind & Roshni cannot see everyone's blessings together.

Connecting this free **Google Sheets + Apps Script** backend (~3 minutes) solves both problems:
- **Every guest's blessing + collected hearts** goes into ONE shared Google Sheet.
- Only Aalind & Roshni (with `COUPLE_PASSCODE`, e.g. `AAROSH2027`) can read, favorite, or delete blessings on `/couple-blessings`.

## Steps

1. Create a new Google Sheet named **Aalind & Roshni Blessings**.
2. Rename the bottom tab from `Sheet1` to **`Blessings`** and put these headers in **Row 1**:
   `id` | `name` | `relation` | `message` | `hearts` | `favorite` | `createdAt`
3. Open **Extensions → Apps Script**, delete the default code, and paste:

```javascript
const SHEET_NAME = 'Blessings';

// Set your private passcode in Project Settings -> Script Properties
// with key: COUPLE_PASSCODE (e.g. AAROSH2027)
function getPasscode() {
  return (PropertiesService.getScriptProperties().getProperty('COUPLE_PASSCODE') || '').trim().toUpperCase();
}

function getSheet() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function readAllRows(sheet) {
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  const [, ...rows] = values;
  return rows
    .filter((r) => r[0])
    .map((r) => ({
      id: String(r[0]),
      name: String(r[1]),
      relation: String(r[2]),
      message: String(r[3]),
      hearts: Number(r[4]) || 0,
      favorite: r[5] === true || r[5] === 'true',
      createdAt: String(r[6]),
    }))
    .reverse();
}

function isAuthorized(passcode) {
  const expected = getPasscode();
  return Boolean(expected) && String(passcode || '').trim().toUpperCase() === expected;
}

function doGet(e) {
  if (e.parameter.action !== 'list') {
    return jsonOut({ ok: false, error: 'Unsupported action' });
  }
  if (!isAuthorized(e.parameter.passcode)) {
    return jsonOut({ ok: false, error: 'Incorrect passcode. Access denied.' });
  }
  return jsonOut({ ok: true, blessings: readAllRows(getSheet()) });
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents || '{}');
  const sheet = getSheet();

  // Public write-only submission from guests
  if (body.action === 'create' && body.blessing) {
    const b = body.blessing;
    sheet.appendRow([
      b.id,
      b.name,
      b.relation,
      b.message,
      Math.max(0, Number(b.hearts) || 0),
      false,
      b.createdAt,
    ]);
    return jsonOut({ ok: true });
  }

  // Everything below requires valid server-side passcode
  if (!isAuthorized(body.passcode)) {
    return jsonOut({ ok: false, error: 'Incorrect passcode. Access denied.' });
  }

  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(body.id)) {
      if (body.action === 'favorite') {
        sheet.getRange(i + 1, 6).setValue(Boolean(body.favorite));
      } else if (body.action === 'delete') {
        sheet.deleteRow(i + 1);
      }
      break;
    }
  }

  return jsonOut({ ok: true, blessings: readAllRows(sheet) });
}
```

4. Go to **Project Settings → Script Properties → Add script property**:
   - Property: `COUPLE_PASSCODE`
   - Value: `AAROSH2027` *(or any strong secret passcode you prefer)*
5. Click **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Authorize access when prompted, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Add the environment variable:
   - **On Cloudflare Pages (Production):** *Workers & Pages → your project → Settings → Environment variables → Add variable*:
     - Name: `VITE_BLESSINGS_API_URL`
     - Value: *(paste your Web app URL)*
     - **Redeploy** the site so Vite bakes the URL into the build.
   - **For local testing:** paste the same line into a local `.env` file (`VITE_BLESSINGS_API_URL=https://...`) and restart `npm run dev`.

Now:
- **Every guest on any device** sends blessings straight into the shared Google Sheet.
- Only Aalind & Roshni can unlock `/couple-blessings` and see **all** submitted blessings, collected hearts, favorites, CSV export, and delete controls.
- They can also view the raw list inside Google Sheets anytime.
