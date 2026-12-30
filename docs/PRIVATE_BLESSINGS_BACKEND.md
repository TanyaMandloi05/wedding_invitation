# Private Blessings Backend Setup (Server-Verified Security)

The main wedding site (`/`) is **write-only**: guests can send blessings, and no blessings are ever fetched or rendered publicly.

The private couple page (`/couple-blessings`) requires a passcode. To make it **truly private** (so unauthorized visitors can never retrieve blessings over the network or by inspecting frontend code), deploy this free **Google Sheets + Apps Script** backend in ~3 minutes.

## Steps

1. Create a new Google Sheet named **Aalind & Roshni Blessings**.
2. Rename Sheet1 to **`Blessings`** and add these column headers in Row 1:
   `id` | `name` | `relation` | `message` | `favorite` | `createdAt`
3. Open **Extensions → Apps Script**, delete the default code, and paste:

```javascript
const SHEET_NAME = 'Blessings';

// Set your private passcode in Project Settings -> Script Properties
// with key: COUPLE_PASSCODE
function getPasscode() {
  return PropertiesService.getScriptProperties().getProperty('COUPLE_PASSCODE') || '';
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
      favorite: r[4] === true || r[4] === 'true',
      createdAt: String(r[5]),
    }))
    .reverse();
}

function isAuthorized(passcode) {
  const expected = getPasscode();
  return Boolean(expected) && String(passcode || '').trim() === expected;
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
    sheet.appendRow([b.id, b.name, b.relation, b.message, false, b.createdAt]);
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
        sheet.getRange(i + 1, 5).setValue(Boolean(body.favorite));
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
   - Value: *(choose a strong secret passcode for Aalind & Roshni)*
5. Click **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Copy the generated Web App URL and add it to `.env`:
   ```env
   VITE_BLESSINGS_API_URL=https://script.google.com/macros/s/YOUR_ID/exec
   ```
7. Rebuild / redeploy your site. Now:
   - Guests on `/` can **only submit** blessings.
   - Nobody can read or delete blessings without the server-verified `COUPLE_PASSCODE` on `/couple-blessings`.
   - Aalind & Roshni can also view every single submission directly inside Google Sheets anytime!
