/* 31 Envelopes: app logic. Plain JavaScript, no build step. Content lives in config.js and data-*.js */
(function () {
'use strict';
const C = window.CFG, Q = window.CTET, E = window.ENG;
const N = 31, QSUB = Q.subjects;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const para = s => esc(s).replace(/\{\{me\}\}/g, esc(C.me)).replace(/\{\{her\}\}/g, esc(C.her)).split('\n\n').map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('');
const norm = s => String(s).toLowerCase().replace(/(\d)(st|nd|rd|th)\b/g, '$1').replace(/[^a-z0-9]/g, '');
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- state ---------- */
const URLQ = new URLSearchParams(location.search);
const PREVIEW = !!C.previewKey && URLQ.get('preview') === C.previewKey;
const SK = PREVIEW ? 'lh_state_preview' : 'lh_state_v1';
let S; try { S = JSON.parse(localStorage.getItem(SK) || '{}'); } catch (e) { S = {}; }
['opened', 'quiz', 'qlog', 'eng', 'coupons', 'tries', 'misc', 'mood', 'days'].forEach(k => S[k] = S[k] || {});
S.dev = S.dev || ('w' + Math.random().toString(36).slice(2, 9));
const save = () => { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (e) { } };

/* ---------- time (everything is India time) ---------- */
let PD = null;
if (PREVIEW) { try { const d = URLQ.get('date'); if (d) sessionStorage.setItem('lh_pd', d); PD = sessionStorage.getItem('lh_pd'); } catch (e) { PD = URLQ.get('date'); } }
const nowIST = () => new Date((PD ? Date.parse(PD + 'T10:00:00+05:30') : Date.now()) + 19800000);
const today = () => nowIST().toISOString().slice(0, 10);
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const diffDays = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const fd = iso => { const p = iso.split('-'); return (+p[2]) + ' ' + MON[+p[1] - 1]; };
const wd = iso => WD[new Date(iso + 'T00:00:00Z').getUTCDay()];
const monthsBetween = (a, b) => { const x = a.split('-').map(Number), y = b.split('-').map(Number); return (y[0] - x[0]) * 12 + (y[1] - x[1]) - (y[2] < x[2] ? 1 : 0); };
const dayDate = i => addDays(C.start, i - 1);
const dayOf = iso => diffDays(C.start, iso) + 1;
const isAvail = i => dayDate(i) <= today();
const quizLast = () => addDays(C.exam.date, -1);
const quizOpen = () => today() <= quizLast();
const engIdx = i => { const d = diffDays(C.englishStart, dayDate(i)) + 1; return d >= 1 && d <= 20 ? d : 0; };
const kindOf = i => { const t = dayDate(i), s = C.specials[t]; if (t === C.exam.date) return 'exam'; return s === 'exam' ? null : (s || null); };
const TOTAL_ENG = 20;

/* ---------- tracking: queue, retry, send to your Google Sheet ---------- */
const QK = 'lh_queue_v1';
let queue = []; try { queue = JSON.parse(localStorage.getItem(QK) || '[]'); } catch (e) { }
let flushing = false;
const persistQ = () => { try { localStorage.setItem(QK, JSON.stringify(queue.slice(-500))); } catch (e) { } };
function track(type, data) {
  if (PREVIEW) return;
  queue.push({ id: S.dev + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), ts: new Date().toISOString(), dev: S.dev, type, data: data || {} });
  persistQ(); flush();
}
async function flush() {
  if (!C.backendUrl || !queue.length || flushing || !navigator.onLine) return;
  flushing = true; const batch = queue.slice(0, 20);
  try {
    await fetch(C.backendUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ events: batch }) });
    queue = queue.slice(batch.length); persistQ(); flushing = false; if (queue.length) setTimeout(flush, 800);
  } catch (e) { flushing = false; }
}
window.addEventListener('online', flush); setInterval(flush, 30000);

/* ---------- small helpers ---------- */
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
function rain(emojis, n) {
  const list = emojis || ['💖', '✨', '💌', '🌸', '⭐']; n = n || 26;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'float'; s.textContent = rnd(list);
    s.style.left = Math.random() * 100 + 'vw'; s.style.animationDuration = (2.4 + Math.random() * 2.6) + 's'; s.style.animationDelay = Math.random() * 0.8 + 's';
    document.body.appendChild(s); setTimeout(() => s.remove(), 6500);
  }
}
const buzz = () => { try { navigator.vibrate && navigator.vibrate(30); } catch (e) { } };
function markActive() { S.days[today()] = 1; save(); }
function streak() { let n = 0, d = today(); if (!S.days[d]) d = addDays(d, -1); while (S.days[d]) { n++; d = addDays(d, -1); } return n; }
const bestPct = i => (S.quiz[i] && S.quiz[i].best) || 0;
const ctetAvg = () => { let s = 0; for (let i = 1; i <= 6; i++) s += bestPct(i); return Math.round(s / 6); };
const engDone = d => { const e = S.eng[d]; return !!(e && e.gram != null && (e.shadow > 0 || e.talk > 0)); };
const engDoneCount = () => { let n = 0; for (let d = 1; d <= TOTAL_ENG; d++) if (engDone(d)) n++; return n; };

/* ---------- speech helpers ---------- */
const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
function speak(text, rate) {
  if (!('speechSynthesis' in window)) return toast('This phone cannot speak out loud here.');
  try {
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-IN'; u.rate = rate || 0.92;
    const vs = speechSynthesis.getVoices(); const v = vs.find(v => /en[-_]IN/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { }
}
const wordsOf = s => (String(s).toLowerCase().replace(/[’]/g, "'").match(/[a-z0-9']+/g) || []);
function align(target, heard) {
  const T = wordsOf(target), H = wordsOf(heard), n = T.length, m = H.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) dp[i][j] = T[i - 1] === H[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  const marks = new Array(n).fill(false); let i = n, j = m;
  while (i > 0 && j > 0) { if (T[i - 1] === H[j - 1]) { marks[i - 1] = true; i--; j--; } else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--; }
  const hit = marks.filter(Boolean).length;
  return { T, marks, pct: n ? Math.round(hit / n * 100) : 0 };
}
const diffHtml = a => a.T.map((w, k) => '<span class="' + (a.marks[k] ? 'w-ok' : 'w-no') + '">' + esc(w) + '</span>').join(' ');
function metrics(text, secs) {
  const w = wordsOf(text), uniq = new Set(w).size;
  const fillers = (String(text).toLowerCase().match(/\b(um+|uh+|er+|like|basically|actually|you know)\b/g) || []).length;
  return { words: w.length, uniq, uniqPct: w.length ? Math.round(uniq / w.length * 100) : 0, fillers, wpm: secs ? Math.round(w.length / (secs / 60)) : 0, secs: secs || 0, long: w.filter(x => x.length >= 7).length };
}
function talkTips(m) {
  const t = [];
  t.push(m.words < 40 ? 'Keep going for the whole minute next time. Simple sentences count!' : m.words < 90 ? 'Lovely flow. Aim for 90 or more words next time.' : 'A full minute of English. Wonderful!');
  if (m.fillers > 3) t.push('Try a silent pause instead of "um" or "like". Pauses sound confident.');
  if (m.words >= 20 && m.uniqPct < 55) t.push('Try to use a few new words, like today\'s word of the day.');
  else if (m.words >= 20) t.push('Good variety of words.');
  return t;
}

/* ---------- views ---------- */
const view = (html, after) => ({ html, after });
const top = () => '<div class="top"><a class="brand" href="#/">💌 ' + esc(C.siteTitle) + '</a><div class="clocks"><span>🇮🇳 <b data-ck="Asia/Kolkata"></b></span><span>🇳🇱 <b data-ck="Europe/Amsterdam"></b></span></div></div>';
function tick() { $$('[data-ck]').forEach(el => { try { el.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: el.dataset.ck, hour: '2-digit', minute: '2-digit' }); } catch (e) { } }); }
const back = (h, label) => '<div class="nav"><a class="btn ghost sm" href="' + h + '">← ' + (label || 'Back') + '</a></div>';

function vWelcome() {
  return view('<div class="hero"><div class="big">💌</div><h1 class="hand" style="font-size:42px">For ' + esc(C.her) + '</h1>' +
    '<p>Thirty-one envelopes, one for every day. A letter, a tiny task, and some help for your big exam, all from ' + esc(C.me) + ', many kilometres away.</p>' +
    (C.showTransparency ? '<p class="mut">One honest thing: I can see your quiz scores and your replies, so I can cheer for you at the right moments. That is the deal 😄</p>' : '') +
    '<button class="btn rose" data-act="begin">Open my first envelope 💌</button>' +
    '<p class="mut" style="margin-top:20px">Tip: in your browser menu choose "Add to Home screen", and this opens like an app.</p></div>');
}

function phaseLabel(t) { return t <= quizLast() ? '📚 Exam Quest' : t < C.englishStart ? '🌿 Rest and recharge' : '🗣️ Speak Easy'; }

function vHome() {
  const t = today(), idx = dayOf(t), cur = Math.min(Math.max(idx, 1), N);
  if (S.misc.lastVisit !== t) { S.misc.lastVisit = t; save(); track('visit', { day: idx }); }
  const dl = diffDays(t, C.exam.date);
  let head;
  if (idx < 1) head = 'The first envelope opens on ' + fd(C.start) + '.';
  else if (dl > 1) head = dl + ' days to CTET. You are more ready than you think.';
  else if (dl === 1) head = 'CTET is tomorrow. Rest, eat, trust yourself.';
  else if (dl === 0) head = 'Today is CTET day. Go and shine!';
  else head = Math.max(0, N - idx) + ' envelopes left. The last one is on ' + fd(dayDate(N)) + '.';
  const opened = Object.keys(S.opened).length;
  let grid = '';
  for (let i = 1; i <= N; i++) {
    const d = dayDate(i), av = isAvail(i), op = !!S.opened[i], k = kindOf(i);
    const cls = 'tile' + (!av ? ' locked' : op ? ' open' : ' ready') + (d === t ? ' today' : '') + (k ? ' sp' : '');
    const ic = k === 'cozy' ? '🔋' : k === 'exam' ? '📝' : k === 'anniv' ? '💍' : k === 'newyear' ? '🎆' : k === 'engage' ? '💞' : (op ? '✓' : !av ? '🔒' : '');
    grid += '<div class="' + cls + '" data-act="tile" data-i="' + i + '"><span class="ic">' + ic + '</span><span class="num">' + i + '</span><small>' + fd(d) + '</small></div>';
  }
  const quick = [];
  if (idx >= 1 && quizOpen()) quick.push('<a class="btn sm" href="#/vault">🧠 Quiz vault</a>');
  if (t >= C.englishStart) quick.push('<a class="btn sm" href="#/eng/' + Math.min(cur, N) + '">🗣️ Speak Studio</a>');
  if (t >= C.couponsFrom) quick.push('<a class="btn sm" href="#/coupons">🎟️ Coupons</a>');
  quick.push('<a class="btn sm ghost" href="#/goals">🏆 Goals</a>');
  return view(top() +
    '<div class="card glow"><div class="sub">' + phaseLabel(t) + '</div><h2>Hello, ' + esc(C.her) + ' 💗</h2><p>' + esc(head) + '</p>' +
    '<div class="row"><a class="btn rose" href="#/day/' + cur + '">' + (S.opened[cur] ? 'Today\'s envelope' : '💌 Open today\'s envelope') + '</a></div></div>' +
    '<div class="card"><div class="stat"><div><b>' + opened + '/' + N + '</b><small class="mut">opened</small></div><div><b>🔥 ' + streak() + '</b><small class="mut">day streak</small></div>' +
    '<div><b>' + ctetAvg() + '%</b><small class="mut">quiz average</small></div></div></div>' +
    '<div class="row" style="margin:8px 0">' + quick.join('') + '</div>' +
    '<div class="grid">' + grid + '</div>' +
    '<p class="mut" style="text-align:center;margin-top:18px">Made with love by ' + esc(C.me) + ' 💌</p>', tick);
}

/* ----- day: gate ----- */
function answersOf(i) { const p = C.passwords[i - 1] || {}; return String(p.a || '').split('|').map(s => s.trim()).filter(Boolean); }
function vGate(i) {
  const p = C.passwords[i - 1] || {}, ans = answersOf(i), tr = S.tries[i] || 0;
  let body;
  if (!ans.length) {
    body = '<p>Today\'s key is simply a little love. Press and hold the heart for two seconds.</p><div id="hh" class="heart-hold">❤️<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="6"/><circle cx="60" cy="60" r="54" fill="none" stroke="#f6c978" stroke-width="6" stroke-linecap="round" stroke-dasharray="339.3" stroke-dashoffset="339.3"/></svg></div>' +
      '<div style="text-align:center"><button class="btn ghost sm" data-act="openday" data-i="' + i + '">Holding is tricky? Tap here</button></div>';
  } else {
    body = '<p>' + esc(p.q) + '</p><input id="pw" type="text" autocomplete="off" autocapitalize="off" placeholder="Your answer" value="' + (tr >= 5 ? esc(ans[0]) : '') + '">' +
      '<div id="pwmsg" class="mut" style="margin:8px 0;min-height:22px">' + (tr >= 5 ? 'I will make it easy for you: here is the answer. Just tap Open 😘' : tr >= 3 && p.h ? 'Hint: ' + esc(p.h) : '') + '</div>' +
      '<button class="btn rose" data-act="pw" data-i="' + i + '">Open the envelope</button>';
  }
  const enter = () => { const inp = $('#pw'); if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const b = $('[data-act=pw]'); if (b) b.click(); } }); };
  return view(top() + back('#/') + '<div class="hero" style="padding-top:6px"><div class="big">✉️</div><div class="sub">Envelope ' + i + ' · ' + wd(dayDate(i)) + ' ' + fd(dayDate(i)) + '</div><h2>A key for today</h2></div><div class="card" id="gate">' + body + '</div>', () => { tick(); bindHold(i); enter(); });
}
function bindHold(i) {
  const el = $('#hh'); if (!el) return; const ring = $('#hh circle:last-child'), CIR = 339.3; let t0 = 0, raf = 0;
  const step = () => { const p = Math.min(1, (performance.now() - t0) / 1500); ring.style.strokeDashoffset = CIR * (1 - p); if (p >= 1) { buzz(); openDay(i); return; } raf = requestAnimationFrame(step); };
  el.addEventListener('pointerdown', e => { e.preventDefault(); t0 = performance.now(); raf = requestAnimationFrame(step); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => el.addEventListener(ev, () => { cancelAnimationFrame(raf); ring.style.strokeDashoffset = CIR; }));
}
function openDay(i) {
  if (!S.opened[i]) { S.opened[i] = Date.now(); save(); track('open', { day: i }); markActive(); rain(); }
  render();
}

/* ----- day: letter ----- */
function letterBody(i) {
  const L = C.letters[i - 1]; let b = L.b;
  if (b && typeof b === 'object') { const t = dayDate(i); b = t < C.exam.date ? (b.pre || b.on || b.post) : t === C.exam.date ? (b.on || b.pre || b.post) : (b.post || b.on || b.pre); }
  return b;
}
function vDay(i) {
  if (!(i >= 1 && i <= N)) return vHome();
  if (!isAvail(i)) { toast('This one opens on ' + fd(dayDate(i)) + ' 💌 Patience, love!'); location.hash = '#/'; return null; }
  if (!S.opened[i]) return vGate(i);
  const L = C.letters[i - 1], k = kindOf(i), d = dayDate(i), e = engIdx(i);
  let html = top() + back('#/') + '<div class="sub">Envelope ' + i + ' · ' + wd(d) + ' ' + fd(d) + '</div>' +
    '<div class="paper"><h2 class="hand">' + esc(L.t) + '</h2><div class="hand">' + para(letterBody(i)) + '</div></div>' +
    '<div class="card"><div class="sub">🌟 Tiny task</div><p>' + esc(L.task) + '</p></div>' +
    '<div class="card"><div class="sub">💡 Tip</div><p>' + esc(L.tip) + '</p></div>';
  if (k === 'cozy') html += spCozy();
  if (k === 'exam') html += spExam();
  if (k === 'anniv') html += spAnniv(d);
  if (k === 'newyear') html += spNewyear();
  if (k === 'engage') html += spEngage();
  if (i <= 7) {
    const b = S.quiz[i], open = quizOpen();
    html += '<div class="card"><div class="sub">🧠 ' + (i === 7 ? 'Heart cards (optional, no score)' : 'Day ' + i + ' quiz') + '</div>' +
      (b && i < 7 ? '<p>Best so far: <b>' + b.best + '%</b> (' + b.attempts + (b.attempts > 1 ? ' tries' : ' try') + ')</p>' : '') +
      (open ? '<a class="btn" href="#/quiz/c/' + i + '">' + (b ? 'Try again' : 'Start') + '</a>' : '<p class="mut">The quiz vault has closed. You did the work already. 🎓</p>') + '</div>';
  }
  if (e) html += '<div class="card"><div class="sub">🗣️ Speak Studio · day ' + e + ' of ' + TOTAL_ENG + '</div><p>' + (engDone(e) ? '✅ Done for today. You can still practise more.' : 'Word of the day, two sentences to say aloud, a one-minute talk and 3 grammar questions.') + '</p><a class="btn" href="#/eng/' + i + '">Open Speak Studio</a></div>';
  html += '<div class="nav">' + (i > 1 ? '<a class="btn ghost sm" href="#/day/' + (i - 1) + '">← Envelope ' + (i - 1) + '</a>' : '<span></span>') + (i < N && isAvail(i + 1) ? '<a class="btn ghost sm" href="#/day/' + (i + 1) + '">Envelope ' + (i + 1) + ' →</a>' : '') + '</div>';
  return view(html, tick);
}

/* ----- special days ----- */
function moodRow(ctx) {
  const cur = S.mood[ctx];
  return '<div class="mood">' + ['😣', '😔', '😐', '🙂', '😊'].map((m, n) => '<button class="' + (cur === n + 1 ? 'on' : '') + '" data-act="mood" data-ctx="' + ctx + '" data-v="' + (n + 1) + '">' + m + '</button>').join('') + '</div>';
}
function spCozy() {
  const cz = C.cozy, st = S.misc.cozy || {}, done = cz.tasks.filter((t, k) => st[k]).length, pct = Math.round(done / cz.tasks.length * 100);
  return '<div class="card glow"><div class="sub">🔋 Recharge meter · ' + pct + '%</div><div class="bar" style="margin:10px 0"><i style="width:' + pct + '%"></i></div>' +
    cz.tasks.map((t, k) => '<div class="chk ' + (st[k] ? 'on' : '') + '" data-act="cz" data-k="' + k + '"><span class="bx">' + (st[k] ? '✓' : '') + '</span><span>' + esc(t) + (st[k] ? '<br><small class="mut">' + esc(cz.lines[k] || '') + '</small>' : '') + '</span></div>').join('') +
    (done === cz.tasks.length ? '<p style="margin-top:12px"><b>' + esc(cz.done) + '</b></p>' : '') + '</div>' +
    '<div class="card"><div class="sub">How is your body feeling right now?</div>' + moodRow('cozy') + '<p class="mut">Tap one. I will see it and I will call you.</p></div>' +
    '<div class="card"><div class="sub">Need a hug?</div><button class="btn rose" data-act="hug">🤗 Send me a hug</button><span class="mut" style="margin-left:10px" id="hugs">' + (S.misc.hugs ? S.misc.hugs + ' sent' : '') + '</span></div>';
}
function spExam() {
  const st = S.misc.exam || {}, cl = C.examKit.checklist, note = C.examKit.note, mantra = C.examKit.mantra;
  return '<div class="card glow"><div class="sub">📝 Exam kit</div>' + cl.map((t, k) => '<div class="chk ' + (st[k] ? 'on' : '') + '" data-act="ex" data-k="' + k + '"><span class="bx">' + (st[k] ? '✓' : '') + '</span><span>' + esc(t) + '</span></div>').join('') + '<p class="mut">' + esc(note) + '</p></div>' +
    '<div class="card"><div class="sub">Your mantra</div><h2 class="hand" style="font-size:30px">“' + esc(mantra) + '”</h2><button class="btn sm" data-act="breath">🌬️ 3 slow breaths</button><div id="breath" class="mut" style="margin-top:8px"></div></div>' +
    '<div class="card"><div class="sub">When your paper is over: how did it feel?</div>' + moodRow('exam') + '<textarea id="exnote" placeholder="Tell me anything you want. Or nothing at all." style="margin-top:10px"></textarea><div style="margin-top:8px"><button class="btn sm" data-act="exnote">Send to ' + esc(C.me) + '</button></div></div>';
}
function spAnniv(d) {
  const mo = monthsBetween(C.marriage, d), dys = diffDays(C.marriage, d), R = C.anniv.reasons, st = S.misc.reasons || {};
  return '<div class="card glow"><div class="stat"><div><b>' + mo + '</b><small class="mut">months</small></div><div><b>' + dys + '</b><small class="mut">days married</small></div><div><b>∞</b><small class="mut">to go</small></div></div></div>' +
    '<div class="card"><div class="sub">' + R.length + ' reasons I love you (tap to reveal)</div>' + R.map((r, k) => '<div class="chk ' + (st[k] ? 'on' : '') + '" data-act="reason" data-k="' + k + '"><span class="bx">' + (k + 1) + '</span><span>' + (st[k] ? esc(r) : 'Reason ' + (k + 1) + '…') + '</span></div>').join('') + '</div>' +
    (C.photos && C.photos.length ? '<div class="card"><div class="sub">Us</div><div class="photos">' + C.photos.map(p => '<img loading="lazy" alt="" src="' + esc(p) + '">').join('') + '</div></div>' : '');
}
function spNewyear() {
  const r = S.misc.res || [];
  return '<div class="card glow"><div class="sub">🎆 Your three resolutions for 2027</div>' + C.newyear.prompts.map((p, k) => '<p style="margin:12px 0 4px">' + esc(p) + '</p><input type="text" class="res" data-k="' + k + '" value="' + esc(r[k] || '') + '" placeholder="Write it here">').join('') +
    '<div class="row" style="margin-top:12px"><button class="btn" data-act="res">Save and send to ' + esc(C.me) + '</button><button class="btn ghost" data-act="fire">🎆 Fireworks</button></div></div>';
}
function spEngage() {
  return '<div class="card glow"><div class="sub">💞 Finale: read my letter aloud, in English</div><p id="rd" class="hand" style="font-size:22px">' + esc(C.engage.reading) + '</p>' +
    '<div class="row"><button class="btn sm" data-act="rdsay">🔊 Hear it</button><button class="btn rose sm" data-act="rdrec">🎤 Read it to me</button></div><div id="rdout" style="margin-top:10px"></div></div>' + goalsHtml(true);
}

/* ----- quiz engine ----- */
let QZ = null;
const mixOpts = (arr, ans) => { const o = arr.map((t, k) => ({ t, ok: k === ans })); return arr.some(t => /all of the above/i.test(t)) ? o : shuffle(o); };
const buildC = day => (Q.days[day] || []).map((r, n) => ({ id: 'c' + day + '-' + n, sub: r[0], topic: r[1], q: r[2], opts: mixOpts(r[3], r[4]), exp: r[5] }));
const buildE = d => [d - 1, d + 19, d + 39].map(k => E.grammar[k]).filter(Boolean).map((r, n) => ({ id: 'e' + d + '-' + n, sub: 'G', topic: 'Grammar', q: r[0], opts: shuffle(r[1].map((t, k) => ({ t, ok: k === r[2] }))), exp: r[3] }));
function itemById(id) { const m = String(id).match(/^([ce])(\d+)-(\d+)$/); if (!m) return null; return (m[1] === 'c' ? buildC(+m[2]) : buildE(+m[2]))[+m[3]] || null; }
function weakIds() { return Object.keys(S.qlog).filter(id => id[0] === 'c' && S.qlog[id].ok === false); }
function ensureQuiz(kind, key) {
  const k = kind + '/' + key; if (QZ && (QZ.k === k || QZ.kind === 'm')) return QZ;
  let items = [], title = '', backTo = '#/';
  if (kind === 'c') { items = buildC(+key); title = +key === 7 ? 'Heart cards 💗' : 'Day ' + key + ' quiz'; backTo = '#/day/' + key; }
  else if (kind === 'e') { items = buildE(+key); title = 'Grammar · day ' + key; backTo = '#/eng/' + (+key + 10); }
  else if (kind === 'w') { items = shuffle(weakIds()).slice(0, 12).map(itemById).filter(Boolean); title = 'Weak-spot rescue'; backTo = '#/vault'; }
  QZ = { k, kind, key, items, i: 0, sel: null, res: [], t0: Date.now(), done: false, title, backTo }; return QZ;
}
const CHEER = ['Boom! Teacher in the making 🎓', 'Yesss! My clever wife 💖', 'Correct! Even the chalk is clapping ✨', 'Nailed it, Madam! 📚', 'Brilliant! Take a bow 🌹'];
const OOPS = ['Sneaky one! Read the trick below 🕵️', 'Not this time, but now you will never forget it 💡', 'Close! Even Einstein double-checked 😄', 'That is how we learn, Madam 🌱'];
function vQuiz(kind, key) {
  if (kind === 'c') { if (+key < 1 || +key > 7 || !isAvail(+key) || !quizOpen()) { toast('This quiz is not open right now.'); location.hash = '#/'; return null; } }
  if (kind === 'e') { const day = +key + 10; if (!isAvail(day)) { toast('Not open yet.'); location.hash = '#/'; return null; } }
  const z = ensureQuiz(kind, key);
  if (!z.items.length) { toast(kind === 'w' ? 'No weak spots yet. Do a quiz first!' : 'Nothing here.'); location.hash = '#/'; return null; }
  if (z.done) return vResult(z);
  const it = z.items[z.i], n = z.items.length, ans = z.sel != null;
  const opts = it.opts.map((o, k) => '<button class="opt ' + (ans ? (o.ok ? 'ok' : k === z.sel ? 'no' : 'dim') : '') + '" data-act="ans" data-k="' + k + '">' + esc(o.t) + '</button>').join('');
  let fb = '';
  if (ans) { const ok = it.opts[z.sel].ok; fb = '<div class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + esc(ok ? rnd(CHEER) : rnd(OOPS)) + '</b><br>' + esc(it.exp) + '</div><button class="btn rose" data-act="next">' + (z.i + 1 >= n ? 'See my result 🎉' : 'Next →') + '</button>'; }
  return view(top() + back(z.backTo, 'Leave') + '<div class="card"><div class="row" style="justify-content:space-between"><span class="sub">' + esc(z.title) + '</span><span class="pill">' + (z.i + 1) + ' / ' + n + '</span></div>' +
    '<div class="bar" style="margin:10px 0"><i style="width:' + Math.round(z.i / n * 100) + '%"></i></div>' +
    '<div class="sub" style="color:var(--mut)">' + esc((QSUB[it.sub] || 'Grammar') + ' · ' + it.topic) + '</div><h3 style="margin:8px 0 12px">' + esc(it.q) + '</h3>' + opts + fb + '</div>', tick);
}
function finishQuiz() {
  const z = QZ; z.done = true; const total = z.items.length, score = z.res.filter(r => r.ok).length, pct = Math.round(score / total * 100);
  z.score = score; z.pct = pct; z.by = {};
  z.res.forEach(r => { const b = z.by[r.sub] = z.by[r.sub] || [0, 0]; b[1]++; if (r.ok) b[0]++; S.qlog[r.id] = { ok: r.ok, w: ((S.qlog[r.id] && S.qlog[r.id].w) || 0) + (r.ok ? 0 : 1) }; });
  if (z.kind === 'c') { const p = S.quiz[z.key] || { best: 0, attempts: 0 }; S.quiz[z.key] = { best: Math.max(p.best, pct), attempts: p.attempts + 1, last: pct, at: Date.now() }; }
  if (z.kind === 'e') { const e = S.eng[z.key] = S.eng[z.key] || {}; e.gram = Math.max(e.gram || 0, pct); e.gramTries = (e.gramTries || 0) + 1; }
  save(); markActive();
  track('quiz', { kind: z.kind, key: z.key, score, total, pct, by: z.by, secs: Math.round((Date.now() - z.t0) / 1000), missed: z.res.filter(r => !r.ok).map(r => ({ id: r.id, topic: r.topic, q: r.q })) });
  if (pct >= 80) rain(['🎉', '⭐', '💖', '🎓']);
}
function vResult(z) {
  const n = z.items.length, missed = z.res.filter(r => !r.ok);
  const msg = z.key == 7 && z.kind === 'c' ? 'Every card was a little vote of confidence.' : z.pct >= 85 ? 'Outstanding! You could teach this one.' : z.pct >= 70 ? 'Strong work. A little more polish and it shines.' : z.pct >= 50 ? 'Good start. The missed ones below are today\'s gold.' : 'This is exactly why we practise. Read the answers once and try again. You will see the jump.';
  const by = Object.keys(z.by).map(s => { const b = z.by[s]; return '<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><span>' + esc(QSUB[s] || 'Grammar') + '</span><b>' + b[0] + '/' + b[1] + '</b></div><div class="bar"><i style="width:' + Math.round(b[0] / b[1] * 100) + '%"></i></div></div>'; }).join('');
  const ms = missed.length ? '<details class="card"><summary>Review ' + missed.length + ' to revise</summary>' + missed.map(r => '<div class="fb no"><b>' + esc(r.q) + '</b><br>Answer: ' + esc(r.right) + '<br><small class="mut">' + esc(r.exp) + '</small></div>').join('') + '</details>' : '<div class="card">Not a single miss. 🌟</div>';
  return view(top() + '<div class="hero" style="padding-top:8px"><div class="sub">' + esc(z.title) + '</div><div class="big">' + z.score + '<small style="font-size:28px">/' + n + '</small></div><h2>' + z.pct + '%</h2><p>' + esc(msg) + '</p></div>' +
    '<div class="card">' + by + '</div>' + ms +
    '<div class="row">' + (missed.length ? '<button class="btn rose" data-act="retrymissed">Retry the ' + missed.length + ' missed</button>' : '') + '<button class="btn" data-act="retryall">' + (z.kind === 'c' && z.key != 7 ? 'Try for a better score' : 'Again') + '</button><a class="btn ghost" href="' + z.backTo + '">Done</a></div>', tick);
}
function vVault() {
  if (!quizOpen() && today() > quizLast()) { toast('The vault is closed. The exam is near. Trust your work.'); location.hash = '#/'; return null; }
  let rows = '';
  for (let i = 1; i <= 6; i++) { const av = isAvail(i), b = S.quiz[i]; rows += '<div class="card row" style="justify-content:space-between"><div><b>Day ' + i + '</b><br><small class="mut">' + (av ? (b ? 'Best ' + b.best + '% · ' + b.attempts + ' tries' : 'Not tried yet') : 'Opens ' + fd(dayDate(i))) + '</small></div>' + (av ? '<a class="btn sm" href="#/quiz/c/' + i + '">' + (b ? 'Retry' : 'Start') + '</a>' : '<span>🔒</span>') + '</div>'; }
  const weak = weakIds().length;
  return view(top() + back('#/') + '<h2>🧠 Quiz vault</h2><p class="mut">Open until the day before CTET. Maths and science have extra weight, because that is where the marks are waiting. Retry any day to raise your best score.</p>' + rows +
    '<div class="card glow"><div class="sub">Weak-spot rescue</div><p>' + (weak ? weak + ' questions you missed are waiting to be won back.' : 'Nothing missed yet.') + '</p>' + (weak ? '<a class="btn rose" href="#/quiz/w/' + Date.now() + '">Practise my weak spots</a>' : '') + '</div>', tick);
}

/* ----- english studio ----- */
let TK = null;
function vEng(i) {
  if (!(i >= 1 && i <= N)) { location.hash = '#/'; return null; }
  const d = engIdx(i);
  if (!d || !isAvail(i)) { toast('Speak Studio opens on ' + fd(C.englishStart) + '.'); location.hash = '#/'; return null; }
  const w = E.words[d - 1], sh = E.shadow[d - 1], st = S.eng[d] || {};
  const noSR = !SRC;
  const shadow = sh.map((s, n) => '<div class="card"><div class="sub">Say it like me #' + (n + 1) + '</div><p style="font-size:19px">' + esc(s) + '</p>' +
    '<div class="row"><button class="btn sm" data-act="say" data-t="' + esc(s) + '">🔊 Listen</button><button class="btn sm ghost" data-act="say" data-slow="1" data-t="' + esc(s) + '">🐢 Slow</button>' +
    (noSR ? '' : '<button class="btn sm rose" data-act="shrec" data-n="' + n + '" data-d="' + d + '">🎤 Say it</button>') + '</div>' +
    (noSR ? '<input type="text" id="shin' + n + '" placeholder="Type what you said" style="margin-top:10px"><button class="btn sm" style="margin-top:8px" data-act="shtype" data-n="' + n + '" data-d="' + d + '">Check</button>' : '') +
    '<div id="sh' + n + '" style="margin-top:10px"></div></div>').join('');
  return view(top() + back('#/day/' + i, 'Today\'s envelope') + '<div class="sub">Speak Studio · day ' + d + ' of ' + TOTAL_ENG + '</div><h2>🗣️ Your English, your voice</h2>' +
    '<div class="card"><div class="row"><span class="pill">' + (engDone(d) ? '✅ day complete' : 'finish grammar + one speaking task') + '</span></div></div>' +
    '<div class="card glow"><div class="sub">Word of the day</div><h2>' + esc(w[0]) + ' <button class="btn sm ghost" data-act="say" data-t="' + esc(w[0]) + '">🔊</button></h2><p>' + esc(w[1]) + '</p><p class="hand" style="font-size:22px">“' + esc(w[2]) + '”</p><button class="btn sm" data-act="say" data-t="' + esc(w[2]) + '">🔊 Hear the sentence</button></div>' +
    shadow +
    '<div class="card"><div class="sub">One-minute talk</div><h3>' + esc(E.prompts[d - 1]) + '</h3>' +
    (noSR ? '<textarea id="tkin" placeholder="Type 6 to 8 sentences here"></textarea><div style="margin-top:8px"><button class="btn rose" data-act="tksend" data-d="' + d + '">Send</button></div>' :
      '<div style="text-align:center"><button class="mic" id="mic" data-act="tk" data-d="' + d + '">🎤</button><div id="tkt" class="mut" style="margin-top:8px">Tap and talk for up to 60 seconds. Tap again to stop.</div></div><div id="tktext" style="margin-top:10px"></div>') +
    '<div id="tkres"></div></div>' +
    '<div class="card"><div class="sub">Grammar (3 questions)</div><p>' + (st.gram != null ? 'Best: <b>' + st.gram + '%</b>' : 'Not done yet') + '</p><a class="btn" href="#/quiz/e/' + d + '">' + (st.gram != null ? 'Practise again' : 'Start') + '</a></div>' +
    (noSR ? '<p class="mut">Your browser cannot listen to your voice, so you can type instead. For voice practice, open this link in Chrome on Android.</p>' : ''), tick);
}
function shadowResult(n, d, heard) {
  const a = align(E.shadow[d - 1][n], heard); const e = S.eng[d] = S.eng[d] || {}; e.shadow = (e.shadow || 0) + 1; save(); markActive();
  track('shadow', { day: d, target: E.shadow[d - 1][n], heard, pct: a.pct });
  $('#sh' + n).innerHTML = '<div class="fb ' + (a.pct >= 70 ? 'ok' : 'no') + '"><b>' + a.pct + '% match</b><br>' + diffHtml(a) + '<br><small class="mut">' + (a.pct >= 85 ? 'Excellent! Clear and complete.' : 'Green words were clear. Listen again and try the red ones slowly.') + '</small></div>';
  if (a.pct >= 85) rain(['⭐', '💖'], 10);
}
function listenOnce(onDone, longMs) {
  if (!SRC) return false;
  const r = new SRC(); r.lang = 'en-IN'; r.interimResults = false; r.continuous = !!longMs; let txt = ''; let ended = false;
  r.onresult = ev => { for (let i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal) txt += ev.results[i][0].transcript + ' '; };
  r.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') toast('Please allow the microphone, then try again.'); };
  r.onend = () => { if (!ended) { ended = true; onDone(txt.trim()); } };
  try { r.start(); } catch (e) { return false; }
  if (longMs) setTimeout(() => { try { r.stop(); } catch (e) { } }, longMs);
  return r;
}
function startTalk(d, btn) {
  if (TK && TK.running) { TK.stop(); return; }
  let text = '', running = true, rec = null, timer = null;
  const t0 = Date.now(), out = $('#tktext'), lab = $('#tkt');
  const finish = () => {
    if (!running) return; running = false; clearInterval(timer);
    if (rec) { text = rec._live || text; rec.onend = null; try { rec.stop(); } catch (e) { } }
    TK = null; btn.classList.remove('rec');
    const secs = Math.max(1, Math.round((Date.now() - t0) / 1000)), m = metrics(text, secs);
    lab.textContent = 'Tap the microphone to try again.';
    if (!m.words) { $('#tkres').innerHTML = '<div class="fb no">I could not hear anything. Please check the microphone permission and try again.</div>'; return; }
    talkDone(d, text, m);
  };
  const begin = () => {
    rec = new SRC(); rec.lang = 'en-IN'; rec.continuous = true; rec.interimResults = true; rec._live = text;
    const base = text;
    rec.onresult = ev => {
      let fin = '', interim = '';
      for (let i = 0; i < ev.results.length; i++) { const t = ev.results[i][0].transcript; if (ev.results[i].isFinal) fin += t + ' '; else interim += t; }
      rec._live = (base + ' ' + fin + interim).trim(); out.innerHTML = '<div class="fb">' + esc(rec._live) + '</div>';
    };
    rec.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { toast('Please allow the microphone, then try again.'); finish(); } };
    rec.onend = () => { text = rec._live || text; if (running && Date.now() - t0 < 60000) { try { begin(); } catch (e) { finish(); } } else finish(); };
    rec.start();
  };
  timer = setInterval(() => { const s = 60 - Math.round((Date.now() - t0) / 1000); lab.textContent = s > 0 ? s + ' seconds left… keep talking!' : 'Time!'; if (s <= 0) finish(); }, 500);
  btn.classList.add('rec'); out.innerHTML = ''; $('#tkres').innerHTML = '';
  TK = { running: true, stop: finish };
  try { begin(); } catch (e) { toast('Voice is not available here.'); finish(); }
}
function talkDone(d, text, m) {
  const e = S.eng[d] = S.eng[d] || {}; e.talk = (e.talk || 0) + 1; save(); markActive();
  track('talk', { day: d, prompt: E.prompts[d - 1], text, metrics: m });
  $('#tkres').innerHTML = '<div class="fb ok"><b>' + m.words + ' words · ' + m.uniq + ' different words' + (m.wpm ? ' · ' + m.wpm + ' per minute' : '') + '</b><br>' + talkTips(m).map(esc).join('<br>') + '<br><small class="mut">Sent to ' + esc(C.me) + ' 💌 He will listen to this one with a smile.</small></div>';
  rain(['💬', '⭐'], 10);
}

/* ----- coupons ----- */
function vCoupons() {
  if (today() < C.couponsFrom) { toast('Coupons open on ' + fd(C.couponsFrom) + ' 🎟️'); location.hash = '#/'; return null; }
  return view(top() + back('#/') + '<h2>🎟️ Love coupons</h2><p class="mut">Tap Redeem and I will know. I promise to honour every one.</p>' +
    C.coupons.map(c => { const u = S.coupons[c.id]; return '<div class="card row" style="justify-content:space-between;opacity:' + (u ? .5 : 1) + '"><div style="flex:1"><b>' + esc(c.t) + '</b><br><small class="mut">' + esc(c.d) + '</small></div>' + (u ? '<span class="pill">Redeemed ✓</span>' : '<button class="btn sm rose" data-act="redeem" data-id="' + esc(c.id) + '">Redeem</button>') + '</div>'; }).join(''), tick);
}

/* ----- goals ----- */
function goalBlock(g, val, unit) {
  const got = g.tiers.filter(t => val >= t.min).pop(), rev = today() >= g.revealDate, next = g.tiers.find(t => val < t.min);
  let h = '<div class="card ' + (rev && got ? 'glow' : '') + '"><div class="sub">🏆 ' + esc(g.title) + '</div><p class="mut">' + esc(g.about) + '</p><div class="stat"><div><b>' + val + unit + '</b><small class="mut">your score now</small></div></div>';
  if (next) h += '<p class="mut" style="text-align:center">Next star at ' + next.min + unit + '</p>';
  h += g.tiers.map(t => '<div class="tier ' + (val >= t.min ? 'got' : '') + '"><span>' + (val >= t.min ? '⭐' : '☆') + '</span><div><b>' + esc(t.name) + '</b> · ' + t.min + unit + '<br><small>' + (rev ? esc(t.reward) : '🎁 A surprise, revealed on ' + fd(g.revealDate)) + '</small></div></div>').join('');
  if (rev) h += got ? '<p><b>You earned: ' + esc(got.name) + ' ⭐</b></p>' : '<p>' + esc(g.loseIfBelow ? 'No star this time. There is always the next goal, and I am proud of you either way.' : g.consolation) + '</p>';
  return h + '</div>';
}
function goalsHtml(onlyEng) {
  return (onlyEng ? '' : goalBlock(C.goals.ctet, ctetAvg(), '%')) + goalBlock(C.goals.eng, engDoneCount(), ' days');
}
function vGoals() { return view(top() + back('#/') + '<h2>🏆 Goals and surprises</h2>' + goalsHtml(false) + '<p class="mut">Rewards are for effort. Nothing is ever taken away from you.</p>', () => { tick(); const t = today(); if (t >= C.goals.ctet.revealDate && ctetAvg() >= C.goals.ctet.tiers[0].min && !S.misc.rv1) { S.misc.rv1 = 1; save(); rain(['🎉', '⭐', '💖']); track('goal_reveal', { goal: 'ctet', avg: ctetAvg() }); } }); }

/* ---------- router ---------- */
function render(keep) {
  const h = (location.hash || '#/').slice(2).split('/'), a = h[0] || '', b = h[1], c = h[2];
  let v;
  if (!S.welcomed) v = vWelcome();
  else if (a === 'day') v = vDay(+b);
  else if (a === 'quiz') v = vQuiz(b, c);
  else if (a === 'vault') v = vVault();
  else if (a === 'eng') v = vEng(+b);
  else if (a === 'coupons') v = vCoupons();
  else if (a === 'goals') v = vGoals();
  else v = vHome();
  if (!v) return;
  const kind = a === 'day' && S.opened[+b] ? kindOf(+b) : null;
  document.body.className = kind === 'cozy' ? 'cozy' : kind === 'exam' ? 'exam' : '';
  const y = window.scrollY; $('#app').innerHTML = v.html; window.scrollTo(0, keep ? y : 0);
  if (v.after) v.after();
}
window.addEventListener('hashchange', () => { if (location.hash.indexOf('#/quiz/') !== 0 && QZ && (QZ.done || QZ.kind === 'm')) QZ = null; render(); });

/* ---------- actions ---------- */
const A = {
  begin() { S.welcomed = Date.now(); save(); track('welcome', { ua: navigator.userAgent.slice(0, 120), sr: !!SRC }); location.hash = '#/'; render(); rain(); },
  tile(t) { const i = +t.dataset.i; if (!isAvail(i)) { toast('Opens on ' + fd(dayDate(i)) + ' 💌 Patience, love!'); buzz(); return; } location.hash = '#/day/' + i; },
  openday(t) { openDay(+t.dataset.i); },
  pw(t) {
    const i = +t.dataset.i, v = $('#pw').value, ans = answersOf(i), ok = ans.some(a => norm(a) === norm(v));
    if (!norm(v)) { toast('Type your answer first 💗'); return; }
    if (ok) { track('password', { day: i, ok: true, attempt: (S.tries[i] || 0) + 1, typed: v.slice(0, 60) }); openDay(i); return; }
    S.tries[i] = (S.tries[i] || 0) + 1; save(); track('password', { day: i, ok: false, attempt: S.tries[i], typed: v.slice(0, 60) });
    const g = $('#gate'); g.classList.remove('shake'); void g.offsetWidth; g.classList.add('shake'); buzz();
    const p = C.passwords[i - 1] || {}, tr = S.tries[i];
    if (tr >= 5) { $('#pw').value = ans[0]; $('#pwmsg').textContent = 'I will make it easy for you: here is the answer. Just tap Open 😘'; }
    else $('#pwmsg').textContent = tr >= 3 && p.h ? 'Hint: ' + p.h : 'Not quite, love. Try again 💗';
  },
  ans(t) { const z = QZ; if (!z || z.sel != null) return; const k = +t.dataset.k, it = z.items[z.i]; z.sel = k; z.res.push({ id: it.id, sub: it.sub, topic: it.topic, q: it.q, ok: it.opts[k].ok, right: (it.opts.find(o => o.ok) || {}).t, exp: it.exp }); if (it.opts[k].ok) buzz(); render(true); },
  next() { const z = QZ; z.sel = null; z.i++; if (z.i >= z.items.length) finishQuiz(); render(); },
  retryall() { const k = QZ.kind, key = QZ.key; QZ = null; if (k === 'w') location.hash = '#/quiz/w/' + Date.now(); else { render(); } },
  retrymissed() { const ids = QZ.res.filter(r => !r.ok).map(r => r.id), items = ids.map(itemById).filter(Boolean); const back = QZ.backTo; QZ = { k: 'm/' + Date.now(), kind: 'm', key: 'm', items: shuffle(items), i: 0, sel: null, res: [], t0: Date.now(), done: false, title: 'Retry the missed', backTo: back }; render(); },
  say(t) { speak(t.dataset.t, t.dataset.slow ? 0.65 : 0.92); },
  shrec(t) { const n = +t.dataset.n, d = +t.dataset.d; t.classList.add('rec'); t.textContent = '🎤 Listening…'; const r = listenOnce(h => { t.classList.remove('rec'); t.textContent = '🎤 Say it'; if (!h) { toast('I did not catch that. Try again, a little louder.'); return; } shadowResult(n, d, h); }); if (!r) { t.classList.remove('rec'); t.textContent = '🎤 Say it'; toast('Voice is not available. Type it instead.'); } },
  shtype(t) { const n = +t.dataset.n, d = +t.dataset.d, v = $('#shin' + n).value; if (!v.trim()) return; shadowResult(n, d, v); },
  tk(t) { startTalk(+t.dataset.d, t); },
  tksend(t) { const d = +t.dataset.d, v = $('#tkin').value.trim(); if (!v) return; const m = metrics(v, 0); talkDone(d, v, m); },
  redeem(t) { const id = t.dataset.id; S.coupons[id] = Date.now(); save(); const c = C.coupons.find(x => x.id === id); track('coupon', { id, title: c && c.t }); rain(['🎟️', '💖']); toast('Redeemed! I will make it happen 💌'); render(true); },
  cz(t) { const k = +t.dataset.k, st = S.misc.cozy = S.misc.cozy || {}; st[k] = !st[k]; save(); track('cozy', { k, on: !!st[k] }); if (st[k]) buzz(); const all = C.cozy.tasks.every((x, n) => st[n]); render(true); if (all) rain(['💖', '🔋', '✨']); },
  ex(t) { const k = +t.dataset.k, st = S.misc.exam = S.misc.exam || {}; st[k] = !st[k]; save(); render(true); },
  breath() { const el = $('#breath'); let n = 0; const seq = ['Breathe in… 1 2 3 4', 'Breathe out… 1 2 3 4 5 6', 'Breathe in… 1 2 3 4', 'Breathe out… 1 2 3 4 5 6', 'Breathe in… 1 2 3 4', 'Breathe out… 1 2 3 4 5 6', 'Well done. You are calm and ready 💙']; el.textContent = seq[0]; const t = setInterval(() => { n++; if (n >= seq.length) { clearInterval(t); return; } el.textContent = seq[n]; }, 3500); },
  mood(t) { const ctx = t.dataset.ctx, v = +t.dataset.v; S.mood[ctx] = v; save(); track('mood', { ctx, v }); toast(v <= 2 ? 'I am here. Call me anytime 💗' : 'Thank you for telling me 💌'); render(true); },
  hug() { S.misc.hugs = (S.misc.hugs || 0) + 1; save(); track('hug', { n: S.misc.hugs }); buzz(); rain(['🤗', '💖'], 14); const h = $('#hugs'); if (h) h.textContent = S.misc.hugs + ' sent'; toast('Received! A hug is on its way back 🤗'); },
  exnote() { const v = ($('#exnote').value || '').trim(); track('exam_note', { text: v, mood: S.mood.exam || null }); toast('Sent 💌'); },
  reason(t) { const k = +t.dataset.k, st = S.misc.reasons = S.misc.reasons || {}; st[k] = 1; save(); track('reason', { k }); buzz(); render(true); },
  res() { const v = $$('.res').map(i => i.value.trim()); S.misc.res = v; save(); track('resolutions', { list: v }); toast('Saved and sent 💌'); rain(['🎆', '✨', '🥂'], 24); },
  fire() { rain(['🎆', '🎇', '✨', '🥂', '🎉'], 44); },
  rdsay() { speak(C.engage.reading, 0.85); },
  rdrec(t) { t.classList.add('rec'); const r = listenOnce(h => { t.classList.remove('rec'); if (!h) { toast('I did not catch that. Try again.'); return; } const a = align(C.engage.reading, h); track('finale_read', { pct: a.pct, heard: h }); markActive(); $('#rdout').innerHTML = '<div class="fb ' + (a.pct >= 70 ? 'ok' : 'no') + '"><b>' + a.pct + '% match</b><br>' + diffHtml(a) + '<br><small class="mut">Sent to ' + esc(C.me) + '. I will play it on repeat. 💞</small></div>'; if (a.pct >= 70) rain(['💞', '🎉', '⭐']); }, 70000); if (!r) { t.classList.remove('rec'); toast('Voice is not available here. Read it aloud to me on a call!'); } }
};
document.addEventListener('click', e => { const t = e.target.closest('[data-act]'); if (!t) return; const f = A[t.dataset.act]; if (f) { e.preventDefault(); f(t, e); } });

/* ---------- start ---------- */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !PREVIEW) { try { navigator.serviceWorker.register('sw.js'); } catch (e) { } }
setInterval(tick, 15000);
window.__lh = { quiz: () => QZ, render, today, S: () => S, isAvail, ctetAvg, engDoneCount, kindOf, answersOf, norm }; // for tests
render();
})();
