/**
 * Final exam results receiver (Pre-Engineering).
 * The written final, the circuit practical and the SolidWorks practical each send one row here
 * when a student finishes. Paste this into Extensions > Apps Script of your results Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 *
 * Score report emails: the Final Exam Results page saves one email per student to the
 * "Score reports" tab. Nothing is emailed until you use the Score reports menu in the Sheet
 * (Score reports > Send me a test / Send all unsent reports). Emails go out from your account.
 * After pasting a new version of this script: Deploy > Manage deployments > pencil > Version: New version > Deploy
 * (same web app address, nothing changes on the exam pages).
 */
const TAB = 'Results';
const HEAD = ['Received', 'Exam', 'Name', 'Period', 'Score (0-4)', 'Details', 'Attempt', 'Minutes', 'Started', 'Result code', 'Sent from'];
const CODE_COL = 10; // "Result code"

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.type === 'report') return reply(saveReport_(d));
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


/* ---------------- Score report emails ---------------- */
const RTAB = 'Score reports';
const RHEAD = ['Saved', 'Email', 'Name', 'Period', 'Final (0-4)', 'Subject', 'Status', 'Key', 'Report (email HTML)'];
const R = { saved: 1, email: 2, name: 3, period: 4, final: 5, subject: 6, status: 7, key: 8, html: 9 };
const FROM_NAME = 'Mr. Brown';

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Score reports')
    .addItem('Send me a test (first unsent report)', 'sendTestReport')
    .addItem('Send all unsent reports', 'sendAllReports')
    .addToUi();
}

function reportSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(RTAB);
  if (!sh) sh = ss.insertSheet(RTAB);
  if (sh.getLastRow() === 0) {
    sh.appendRow(RHEAD);
    sh.getRange(1, 1, 1, RHEAD.length).setFontWeight('bold').setBackground('#f3e4dc');
    sh.setFrozenRows(1);
    sh.getRange('A:A').setNumberFormat('m/d/yyyy h:mm');
    sh.setColumnWidth(R.email, 240);
    sh.setColumnWidth(R.status, 200);
    sh.setColumnWidth(R.html, 120);
  }
  return sh;
}

// One row per student (Key = name + period). Saving the same student again updates the row;
// a report that was already sent keeps its "Sent" status (clear the Status cell to send it again).
function saveReport_(d) {
  const email = String(d.email || '').trim();
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[A-Za-z]{2,}$/.test(email)) return { ok: false, error: 'bad email' };
  const html = String(d.html || '');
  if (!html || html.length > 49000) return { ok: false, error: html ? 'report too long' : 'empty report' };
  const key = String(d.key || '').slice(0, 80);
  if (!key) return { ok: false, error: 'no key' };
  const sh = reportSheet_();
  const row = [new Date(), email, text_(d.name, 60), Number(d.period) || '', isFinite(d.final) ? Number(d.final) : '',
    text_(d.subject || 'Your final exam score report', 150), '', text_(key, 80), html];
  const n = sh.getLastRow() - 1;
  const keys = n > 0 ? sh.getRange(2, R.key, n, 1).getValues().map((r) => r[0]) : [];
  const at = keys.indexOf(key);
  if (at < 0) { sh.appendRow(row); return { ok: true, added: true }; }
  const r = at + 2;
  row[R.status - 1] = sh.getRange(r, R.status).getValue(); // keep "Sent ..." if it was sent
  sh.getRange(r, 1, 1, row.length).setValues([row]);
  return { ok: true, updated: true };
}

function unsentRows_() {
  const sh = reportSheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return { sh, rows: [] };
  const vals = sh.getRange(2, 1, n, RHEAD.length).getValues();
  const rows = [];
  vals.forEach((v, i) => { if (!String(v[R.status - 1]).trim() && v[R.email - 1] && v[R.html - 1]) rows.push({ r: i + 2, v }); });
  return { sh, rows };
}

function plain_(html) {
  return String(html).replace(/<(br|\/p|\/div|\/h1|\/h2|\/tr)[^>]*>/gi, '\n').replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&#10003;/g, '✓').replace(/&#10007;/g, '✗').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    .replace(/\n\s*\n\s*\n+/g, '\n\n').trim();
}

function send_(to, subject, html) {
  MailApp.sendEmail({ to: to, subject: subject, htmlBody: html, body: plain_(html), name: FROM_NAME });
}

function sendTestReport() {
  const ui = SpreadsheetApp.getUi();
  const { rows } = unsentRows_();
  if (!rows.length) { ui.alert('There are no unsent reports in the "' + RTAB + '" tab.'); return; }
  const me = Session.getEffectiveUser().getEmail();
  const v = rows[0].v;
  send_(me, '[TEST for ' + v[R.name - 1] + ' → ' + v[R.email - 1] + '] ' + v[R.subject - 1], v[R.html - 1]);
  ui.alert('Sent a test copy of ' + v[R.name - 1] + '\'s report to you (' + me + '). The student did not get it.');
}

function sendAllReports() {
  const ui = SpreadsheetApp.getUi();
  const { sh, rows } = unsentRows_();
  if (!rows.length) { ui.alert('There are no unsent reports in the "' + RTAB + '" tab.'); return; }
  const domains = {};
  rows.forEach((x) => { const dm = String(x.v[R.email - 1]).split('@')[1].toLowerCase(); domains[dm] = (domains[dm] || 0) + 1; });
  const quota = MailApp.getRemainingDailyQuota();
  const msg = 'Send ' + rows.length + ' score report email' + (rows.length > 1 ? 's' : '') + ' now?\n\nAddresses: ' +
    Object.keys(domains).map((k) => domains[k] + ' @' + k).join(', ') +
    '\nYou can send ' + quota + ' more emails today.' + (quota < rows.length ? '\nOnly the first ' + quota + ' will go out today.' : '');
  if (ui.alert(msg, ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const t0 = Date.now();
  let sent = 0, failed = 0;
  for (const x of rows) {
    if (sent >= quota || Date.now() - t0 > 300000) break; // stay under the 6-minute limit; run again for the rest
    try {
      send_(x.v[R.email - 1], x.v[R.subject - 1], x.v[R.html - 1]);
      sh.getRange(x.r, R.status).setValue('Sent ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'M/d h:mm a'));
      sent++;
    } catch (err) {
      sh.getRange(x.r, R.status).setValue('');
      sh.getRange(x.r, R.status).setNote('Last try failed: ' + err);
      failed++;
    }
    if (sent % 10 === 0) SpreadsheetApp.flush();
  }
  const left = unsentRows_().rows.length;
  ui.alert('Sent ' + sent + ' report' + (sent === 1 ? '' : 's') + '.' + (failed ? ' ' + failed + ' failed (see the note on its Status cell).' : '') +
    (left ? '\n' + left + ' still unsent. Run "Send all unsent reports" again.' : ''));
}
