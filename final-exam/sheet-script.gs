/**
 * Final exam results receiver (Pre-Engineering).
 * The written final, the circuit practical and the SolidWorks practical each send one row here
 * when a student finishes. Paste this into Extensions > Apps Script of your results Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 */
const TAB = 'Results';
const HEAD = ['Received', 'Exam', 'Name', 'Period', 'Score (0-4)', 'Details', 'Attempt', 'Minutes', 'Started', 'Result code', 'Sent from'];
const CODE_COL = 10; // "Result code"

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const code = String(d.code || '').trim().toUpperCase();
    if (!/^(FX|CK|CD)[0-9A-Z]{5}(-[0-9A-Z]{1,5})+$/.test(code)) return reply({ ok: false, error: 'no result code' });
    const sh = sheet_();
    const n = sh.getLastRow() - 1;
    const codes = n > 0 ? sh.getRange(2, CODE_COL, n, 1).getValues().map((r) => r[0]) : [];
    if (codes.indexOf(code) < 0) { // a resend of the same result is ignored
      sh.appendRow([
        new Date(),
        text_(d.exam, 20),
        text_(d.name, 60),
        Number(d.period) || '',
        isFinite(d.score) ? Number(d.score) : '',
        text_(d.details, 300),
        Number(d.attempt) || '',
        Number(d.minutes) || '',
        d.start ? new Date(d.start) : '',
        code,
        text_(d.page, 120),
      ]);
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app address in a browser just says it is running (it never shows any results).
function doGet() {
  return reply({ ok: true, message: 'Final exam results receiver is running.' });
}

// Run this once from the editor (select setup, press Run) to make the Results tab and its header.
function setup() {
  sheet_();
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(TAB);
  if (!sh) sh = ss.insertSheet(TAB);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEAD);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#f3e4dc');
    sh.setFrozenRows(1);
    sh.getRange('A:A').setNumberFormat('m/d/yyyy h:mm');
    sh.getRange('I:I').setNumberFormat('m/d/yyyy h:mm');
    sh.setColumnWidth(6, 360);
    sh.setColumnWidth(10, 380);
  }
  return sh;
}

// Plain text only: a value starting with = + - @ would otherwise run as a formula.
function text_(v, max) {
  const s = String(v == null ? '' : v).slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
