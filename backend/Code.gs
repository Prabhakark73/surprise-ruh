/**
 * MASTER BACKEND (Google Apps Script). Your private "inbox" for everything she does on the site.
 * Setup is in README.md, step 2. Short version:
 *   1. Create a new Google Sheet. Extensions > Apps Script. Paste this whole file. Change MASTER_KEY.
 *   2. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Authorise when asked.
 *   3. Copy the Web app URL into site/config.js (backendUrl) and admin uses the same URL.
 * Her answers are stored in YOUR sheet, in the tab "events". Only someone with MASTER_KEY can read them back.
 */
const MASTER_KEY = 'CHANGE-THIS-TO-A-LONG-SECRET';  // you type this into admin.html
const NOTIFY_EMAIL = '';                              // optional: your email, for instant alerts
const NOTIFY_TYPES = ['mood', 'hug', 'coupon', 'exam_note', 'resolutions', 'finale_read', 'goal_reveal', 'quiz'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('events');
  if (!sh) { sh = ss.insertSheet('events'); sh.appendRow(['received', 'ts', 'id', 'dev', 'type', 'data']); sh.setFrozenRows(1); }
  return sh;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function parse_(s) { try { return JSON.parse(s); } catch (e) { return s; } }

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents), evs = (body.events || []).slice(0, 50), sh = sheet_();
    const rows = evs.map(ev => [new Date(), ev.ts || '', ev.id || '', ev.dev || '', ev.type || '', JSON.stringify(ev.data || {}).slice(0, 40000)]);
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, 6).setValues(rows);
    notify_(evs);
    return out_({ ok: true, n: rows.length });
  } catch (err) { return out_({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); }
}

function doGet(e) {
  if (!e || !e.parameter || e.parameter.key !== MASTER_KEY) return out_({ error: 'unauthorized' });
  const v = sheet_().getDataRange().getValues().slice(1);
  return out_({ events: v.map(r => ({ received: r[0], ts: r[1], id: r[2], dev: r[3], type: r[4], data: parse_(r[5]) })) });
}

function notify_(evs) {
  if (!NOTIFY_EMAIL) return;
  evs.filter(ev => NOTIFY_TYPES.indexOf(ev.type) >= 0).forEach(ev => {
    try {
      const d = ev.data || {};
      let subj = 'Envelopes: ' + ev.type;
      if (ev.type === 'quiz') subj = 'She scored ' + d.score + '/' + d.total + ' (' + d.kind + ' ' + d.key + ')';
      if (ev.type === 'mood') subj = 'Mood check-in: ' + d.v + '/5 (' + d.ctx + ')';
      if (ev.type === 'hug') subj = 'She sent you a hug';
      if (ev.type === 'coupon') subj = 'Coupon redeemed: ' + d.title;
      MailApp.sendEmail(NOTIFY_EMAIL, subj, JSON.stringify(d, null, 2));
    } catch (err) { }
  });
}
