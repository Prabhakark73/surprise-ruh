// Run:  node tools/check.js      (from the "surprise" folder). Checks your config and content, tells you what is left to fill in.
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'site');
const ctx = { window: {} }; vm.createContext(ctx);
['config.js', 'data-ctet.js', 'data-english.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f }));
const C = ctx.window.CFG, Q = ctx.window.CTET, E = ctx.window.ENG;
let bad = 0, warn = 0; const err = m => { bad++; console.log('  ✗ ' + m); }, wr = m => { warn++; console.log('  ! ' + m); };
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

console.log('Structure');
if (C.letters.length !== 31) err('letters: expected 31, found ' + C.letters.length);
if (C.passwords.length !== 31) err('passwords: expected 31, found ' + C.passwords.length);
if (!C.exam || !C.exam.date) err('exam.date missing');
if (!['2026-12-12', '2026-12-13'].includes(C.exam.date)) wr('exam.date is ' + C.exam.date + ' but CTET 22nd edition is on 12 and 13 Dec 2026. Check her admit card.');
C.letters.forEach((l, i) => { if (!l.t || !l.b || !l.task || !l.tip) err('letter ' + (i + 1) + ' is missing a field'); });
for (const [d, k] of Object.entries(C.specials)) { const i = (Date.parse(d) - Date.parse(C.start)) / 864e5 + 1; if (i < 1 || i > 31) err('special date outside the 31 days: ' + d); else console.log('  • day ' + i + ' (' + d + ') = ' + k); }
console.log('Dates: start ' + C.start + ' → day 31 = ' + addDays(C.start, 30) + ' · English ' + C.englishStart + ' → ' + addDays(C.englishStart, 19));

console.log('CTET questions');
let total = 0; const cnt = { M: 0, S: 0, C: 0, P: 0 }; const pos = [0, 0, 0, 0];
for (const [day, rows] of Object.entries(Q.days)) {
  rows.forEach((r, n) => {
    total++; cnt[r[0]] = (cnt[r[0]] || 0) + 1;
    if (!Q.subjects[r[0]]) err('day ' + day + ' q' + (n + 1) + ': unknown subject ' + r[0]);
    if (r[3].length !== 4) err('day ' + day + ' q' + (n + 1) + ': needs 4 options');
    if (!(r[4] >= 0 && r[4] < r[3].length)) err('day ' + day + ' q' + (n + 1) + ': bad answer index');
    if (new Set(r[3]).size !== r[3].length) err('day ' + day + ' q' + (n + 1) + ': duplicate options');
    if (!r[5]) err('day ' + day + ' q' + (n + 1) + ': no explanation');
    pos[r[4]]++;
  });
  if (+day <= 6 && rows.length !== 15) err('day ' + day + ' has ' + rows.length + ' questions, expected 15');
}
console.log('  total ' + total + ' · by subject ' + JSON.stringify(cnt) + ' · correct-answer position spread (before shuffle) ' + pos.join('/'));
console.log('English');
E.grammar.forEach((r, n) => { if (r[1].length !== 4 || !(r[2] >= 0 && r[2] < 4) || !r[3]) err('grammar #' + (n + 1) + ' invalid'); });
['words', 'shadow', 'prompts'].forEach(k => { if (E[k].length !== 20) err(k + ': expected 20, found ' + E[k].length); });
if (E.grammar.length !== 60) err('grammar: expected 60, found ' + E.grammar.length);

console.log('Things you still need to do');
const empty = C.passwords.map((p, i) => (!p.a ? i + 1 : 0)).filter(Boolean);
if (empty.length) wr(empty.length + ' password answers are empty (days ' + empty.join(', ') + '). Until you fill them, she opens those days by holding a heart for 2 seconds.');
if (C.her === 'love') wr('her = "love". Put her real name or pet name in config.js.');
if (!C.backendUrl) wr('backendUrl is empty: you will NOT see her answers until you set up the Google Sheet backend (README step 2).');
if (C.previewKey === 'preview-1234') wr('Change previewKey so she cannot time-travel by guessing it.');
C.goals.ctet.tiers.concat(C.goals.eng.tiers).forEach(t => { if (/arrange|parcel|gift|planned/i.test(t.reward)) console.log('  ? Reward you must really deliver: "' + t.name + '": ' + t.reward); });
console.log(bad ? '\n' + bad + ' error(s).' : '\nNo errors.', warn + ' warning(s).');
process.exit(bad ? 1 : 0);
