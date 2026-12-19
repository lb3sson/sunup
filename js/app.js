/* Sunup: daily learning app. Vanilla JS, no build step. */
(function () {
  'use strict';

  // ---------- Basics ----------
  const COURSES = { es: window.COURSE_ES, fin: window.COURSE_FIN, ai: window.COURSE_AI };
  const SECS = ['es', 'fin', 'ai'];
  const G = window.GAMES_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const app = $('#app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
  const z = n => String(n).padStart(2, '0');
  const dstr = (d = new Date()) => d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
  const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parseD(s); d.setDate(d.getDate() + n); return dstr(d); };
  const daysBetween = (a, b) => Math.round((Date.UTC(...ymd(b)) - Date.UTC(...ymd(a))) / 864e5);
  function ymd(s) { const [y, m, d] = s.split('-').map(Number); return [y, m - 1, d]; }
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let a = seed || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(arr, r = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const clean = s => String(s).toLowerCase().replace(/[¿?¡!.,;:"'()«»]/g, '').replace(/\s+/g, ' ').trim();

  // ---------- State ----------
  const KEY = 'sunup.v1';
  const DEFAULT = {
    xp: 0, gems: 50, hearts: 5, heartsAt: Date.now(), streak: 0, best: 0, last: null, freezes: 1,
    done: {}, mistakes: [], history: {}, daily: null, games: { best: {} }, newsDays: {}, badges: {},
    perfects: 0, lessonsDone: 0,
    settings: { name: '', sound: true, haptics: true, goal: 50, unlockAll: false }
  };
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function merge(a, b) { for (const k in b) { if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) merge(a[k], b[k]); else a[k] = b[k]; } return a; }
  function load() { try { return merge(clone(DEFAULT), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return clone(DEFAULT); } }
  let S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  function today() {
    const t = dstr();
    if (!S.daily || S.daily.date !== t) { S.daily = { date: t, xp: 0, secs: {}, news: false, drills: {}, games: {} }; save(); }
    return S.daily;
  }

  // Hearts
  const MAX_H = 5, H_MS = 20 * 60 * 1000;
  function regen() {
    if (S.hearts >= MAX_H) { S.heartsAt = Date.now(); return; }
    const n = Math.floor((Date.now() - S.heartsAt) / H_MS);
    if (n > 0) { S.hearts = Math.min(MAX_H, S.hearts + n); S.heartsAt += n * H_MS; if (S.hearts >= MAX_H) S.heartsAt = Date.now(); save(); }
  }

  // Streaks & XP
  function curStreak() {
    if (!S.last) return 0;
    const g = daysBetween(S.last, dstr());
    if (g <= 1) return S.streak;
    if (g === 2 && S.freezes > 0) return S.streak;
    return 0;
  }
  function addXP(n) {
    const t = dstr(), d = today();
    let extended = false;
    if (S.last !== t) {
      const g = S.last ? daysBetween(S.last, t) : 99;
      if (g === 1) S.streak++;
      else if (g === 2 && S.freezes > 0) { S.freezes--; S.streak++; toast('🧊 Streak freeze used. Streak saved!'); }
      else S.streak = 1;
      S.last = t; extended = true;
      S.best = Math.max(S.best, S.streak);
      if (S.streak % 7 === 0) S.freezes = Math.min(3, S.freezes + 1);
    }
    S.xp += n; d.xp += n; S.history[t] = (S.history[t] || 0) + n;
    save();
    return extended;
  }
  const level = xp => Math.floor(Math.sqrt(xp / 25)) + 1;
  const levelXP = l => 25 * (l - 1) * (l - 1);

  // ---------- Courses ----------
  const flatCache = {};
  function flat(sec) {
    if (flatCache[sec]) return flatCache[sec];
    const out = [];
    COURSES[sec].units.forEach((u, ui) => u.lessons.forEach((l, li) => out.push({ sec, ui, li, idx: out.length, key: `${sec}:${ui}:${li}`, lesson: l, unit: u })));
    return (flatCache[sec] = out);
  }
  const nextLesson = sec => flat(sec).find(x => !S.done[x.key]) || null;
  function unlocked(sec, idx) {
    if (S.settings.unlockAll) return true;
    const f = flat(sec);
    return idx === 0 || !!S.done[f[idx].key] || !!S.done[f[idx - 1].key];
  }
  function progress(sec) { const f = flat(sec); const d = f.filter(x => S.done[x.key]).length; return { d, n: f.length, pct: Math.round(d / f.length * 100) }; }
  function unitDone(sec, ui) { return COURSES[sec].units[ui].lessons.every((_, li) => S.done[`${sec}:${ui}:${li}`]); }

  function normQ(q) {
    if (!Array.isArray(q)) {
      const opts = (q.options || []).map(String);
      if (q.type === 'tf') return { type: 'tf', prompt: q.prompt, answer: Number(q.answer) === 0, explain: q.explain || '', untrusted: true };
      return { type: 'mc', prompt: q.prompt, options: opts, answer: Number(q.answer) || 0, explain: q.explain || '', code: q.code || '', untrusted: true };
    }
    const [t, a, b, c, d, e] = q;
    switch (t) {
      case 'mc': return { type: 'mc', prompt: a, options: b, answer: c, explain: d || '', code: e || '' };
      case 'tf': return { type: 'tf', prompt: a, answer: b, explain: c || '' };
      case 'type': return { type: 'type', prompt: a, accepted: b, explain: c || '' };
      case 'build': return { type: 'build', prompt: a, sentence: b, distractors: (c || '').split(/\s+/).filter(Boolean), explain: d || '' };
      case 'match': return { type: 'match', prompt: a, pairs: b };
    }
    return null;
  }
  function lessonPayload(item) {
    return { title: item.lesson.t, sec: item.sec, key: item.key, mode: 'lesson', teach: item.lesson.teach.map(t => ({ h: t[0], b: t[1] })), questions: item.lesson.q.map((q, qi) => ({ ...normQ(q), ref: `${item.key}#${qi}` })) };
  }
  function resolveRef(ref) {
    const [key, qi] = ref.split('#'); const [sec, ui, li] = key.split(':');
    const l = COURSES[sec] && COURSES[sec].units[+ui] && COURSES[sec].units[+ui].lessons[+li];
    if (!l || !l.q[+qi]) return null;
    return { ...normQ(l.q[+qi]), ref, sec };
  }

  // ---------- News (generated daily) ----------
  let NEWS = null, newsP = null;
  try { NEWS = JSON.parse(localStorage.getItem('sunup.news')); } catch (e) { }
  function loadNews() {
    if (newsP) return newsP;
    newsP = fetch('news/today.json', { cache: 'no-cache' })
      .then(r => r.ok ? r.json() : null)
      .then(j => { if (j && j.date) { NEWS = j; try { localStorage.setItem('sunup.news', JSON.stringify(j)); } catch (e) { } } return NEWS; })
      .catch(() => NEWS);
    return newsP;
  }
  const newsFresh = () => NEWS && NEWS.date === dstr();

  // ---------- Feedback: sound, haptics, confetti, toast ----------
  let AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, t0, dur, type, g) {
    const a = ac(); if (!a) return;
    const o = a.createOscillator(), v = a.createGain(), t = a.currentTime + t0;
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g || .15, t + .015); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + dur + .03);
  }
  const SFX = {
    tap: () => tone(1100, 0, .04, 'triangle', .05),
    good: () => { tone(784, 0, .12, 'triangle', .16); tone(1175, .09, .24, 'triangle', .16); },
    bad: () => { tone(196, 0, .18, 'sawtooth', .07); tone(147, .12, .26, 'sawtooth', .06); },
    done: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .1, .32, 'triangle', .14)),
    combo: () => { tone(988, 0, .08, 'square', .05); tone(1319, .07, .14, 'square', .05); },
    flip: () => tone(520, 0, .05, 'sine', .08),
    win: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .08, .25, 'triangle', .13))
  };
  function sfx(n) { if (S.settings.sound && SFX[n]) try { SFX[n](); } catch (e) { } }
  function buzz() { if (!S.settings.haptics) return; if (navigator.vibrate) navigator.vibrate(12); else { const l = $('#haptic'); if (l) l.click(); } }
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }
  function confetti(n) {
    const c = $('#confetti'), x = c.getContext('2d'), dpr = window.devicePixelRatio || 1;
    const W = c.width = innerWidth * dpr, H = c.height = innerHeight * dpr;
    const cols = ['#FF8A2B', '#C6F24E', '#8B6CFF', '#FFC93C', '#FF5A5F', '#58CC02', '#3D1F2B'];
    const ps = Array.from({ length: n || 140 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .4, y: H * .4, vx: (Math.random() - .5) * 30 * dpr, vy: (-Math.random() * 26 - 10) * dpr, r: (4 + Math.random() * 5) * dpr, c: cols[Math.random() * cols.length | 0], a: Math.random() * 6, va: (Math.random() - .5) * .5 }));
    let f = 0;
    (function step() {
      x.clearRect(0, 0, W, H);
      ps.forEach(p => { p.vy += .8 * dpr; p.vx *= .985; p.x += p.vx * .5; p.y += p.vy * .5; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); });
      if (++f < 140) requestAnimationFrame(step); else x.clearRect(0, 0, W, H);
    })();
  }

  // ---------- Mascot ----------
  function mascot(mood, size, color) {
    color = color || '#FF8A2B'; size = size || 120;
    const ink = '#2A1A20';
    let eyes = `<ellipse cx="45" cy="57" rx="10" ry="12" fill="#fff"/><ellipse cx="75" cy="57" rx="10" ry="12" fill="#fff"/><circle cx="47" cy="59" r="5.5" fill="${ink}"/><circle cx="77" cy="59" r="5.5" fill="${ink}"/><circle cx="49.5" cy="56" r="2" fill="#fff"/><circle cx="79.5" cy="56" r="2" fill="#fff"/>`;
    let mouth = `<path d="M50 75q10 11 20 0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    if (mood === 'party') mouth = `<path d="M46 72q14 20 28 0z" fill="${ink}"/><path d="M53 80q7 5 14 0q-2 5-7 5t-7-5z" fill="#FF6B81"/>`;
    if (mood === 'wow') mouth = `<ellipse cx="60" cy="79" rx="7" ry="8" fill="${ink}"/>`;
    if (mood === 'sad') { mouth = `<path d="M51 82q9-8 18 0" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; eyes = eyes.replace(/cy="59"/g, 'cy="62"'); }
    if (mood === 'sleepy') eyes = `<path d="M37 58q8 6 16 0M67 58q8 6 16 0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const arms = mood === 'party'
      ? `<path d="M20 66q-12-10-8-24" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M100 66q12-10 8-24" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"/>`
      : `<path d="M19 72q-10 4-9 14" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M101 72q10 4 9 14" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 124" aria-hidden="true">
      <ellipse cx="60" cy="117" rx="32" ry="5" fill="rgba(61,31,43,.13)"/>
      ${arms}
      <path d="M60 16c27 0 44 22 44 50 0 30-19 45-44 45S16 96 16 66C16 38 33 16 60 16z" fill="${color}"/>
      <path d="M38 28c-8 8-13 20-13 34" stroke="#fff" stroke-opacity=".35" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M60 17c-1-9 4-15 13-15-1 7-6 12-13 15z" fill="#7BC74D"/><path d="M60 17c-3-6-9-8-14-6 3 4 8 6 14 6z" fill="#5BA834"/>
      ${eyes}
      <ellipse cx="34" cy="73" rx="6.5" ry="4" fill="#FF4F7B" opacity=".35"/><ellipse cx="86" cy="73" rx="6.5" ry="4" fill="#FF4F7B" opacity=".35"/>
      ${mouth}
    </svg>`;
  }

  // ---------- Icons ----------
  const IC = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/></svg>',
    games: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="12" rx="5"/><path d="M7 11v4M5 13h4M15.5 12h.01M18 14h.01"/></svg>',
    news: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h13v16H6a2 2 0 0 1-2-2z"/><path d="M17 8h3v10a2 2 0 0 1-2 2"/><path d="M8 8h5M8 12h5M8 16h3"/></svg>',
    me: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>'
  };

  // ---------- Router ----------
  let route = { name: 'home' }, A = {}, timers = [];
  function stopTimers() { timers.forEach(clearInterval); timers = []; }
  function enter() { app.classList.add('enter'); clearTimeout(enter.t); enter.t = setTimeout(() => app.classList.remove('enter'), 300); }
  function go(name, params) { enter(); stopTimers(); closeSheet(); route = Object.assign({ name }, params || {}); window.scrollTo(0, 0); render(); }
  app.addEventListener('click', e => {
    const el = e.target.closest('[data-a]'); if (!el) return;
    const fn = A[el.dataset.a]; if (fn) { ac(); fn(el.dataset.v, el, e); }
  });
  function setAccent(sec) {
    const c = sec && COURSES[sec];
    const r = document.documentElement.style;
    r.setProperty('--accent', c ? c.color : '#FF8A2B');
    r.setProperty('--accent-d', c ? c.dark : '#D9661A');
    r.setProperty('--accent-soft', c ? c.soft : '#FFE6D8');
  }
  function showNav(on, active) {
    const n = $('#nav');
    n.classList.toggle('hide', !on);
    app.classList.toggle('full', !on);
    if (!on) return;
    const items = [['home', 'Home'], ['learn', 'Learn'], ['games', 'Games'], ['news', 'News'], ['me', 'Me']];
    n.innerHTML = items.map(([k, l]) => `<button class="${active === k ? 'on' : ''}" data-nav="${k}" aria-label="${l}">${IC[k]}<span>${l}</span></button>`).join('');
  }
  $('#nav').addEventListener('click', e => {
    const b = e.target.closest('[data-nav]'); if (!b) return;
    sfx('tap'); buzz();
    const k = b.dataset.nav;
    if (k === 'learn') go('path', { sec: route.sec || lastSec() }); else go(k);
  });
  function lastSec() { return S.lastSec || 'es'; }

  function render() {
    regen(); today();
    const r = route;
    A = {};
    const screens = { home: Home, path: Path, games: Games, news: News, me: Me, palabra: Palabra, clusters: Clusters, rush: Rush };
    (screens[r.name] || Home)(r);
  }

  // ---------- Sheet ----------
  let SA = {};
  function sheet(html, handlers) {
    SA = handlers || {};
    const root = $('#sheet-root');
    root.innerHTML = `<div class="overlay"><div class="sheet">${html}</div></div>`;
    root.firstChild.addEventListener('click', e => {
      if (e.target.classList.contains('overlay')) return closeSheet();
      const el = e.target.closest('[data-s]'); if (el && SA[el.dataset.s]) { sfx('tap'); SA[el.dataset.s](el.dataset.v, el); }
    });
  }
  function closeSheet() { $('#sheet-root').innerHTML = ''; }

  // ---------- Shared bits ----------
  function pills() {
    const st = curStreak();
    return `<div class="pills">
      <span class="pill ${st ? '' : 'dim'}"><span class="ico">🔥</span>${st}</span>
      <span class="pill"><span class="ico">💎</span>${S.gems}</span>
      <span class="pill"><span class="ico">❤️</span>${S.hearts}</span></div>`;
  }
  function ring(pct, size, stroke, color, track) {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.min(1, pct));
    return `<svg width="${size}" height="${size}" style="transform:rotate(-90deg)"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${track}" stroke-width="${stroke}" fill="none"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${color}" stroke-width="${stroke}" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset .8s"/></svg>`;
  }
  const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
  const standalone = () => window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

  // ---------- HOME ----------
  function Home() {
    setAccent(null); showNav(true, 'home');
    const d = today(), goal = S.settings.goal;
    const doneCount = SECS.filter(s => d.secs[s]).length + (d.news ? 1 : 0);
    const left = 4 - doneCount;
    const st = curStreak();
    let bubble = left === 4 ? (st ? `Day ${st + 1} awaits! Three quick lessons and the news ☀️` : `Morning! Let's start a streak today ☀️`)
      : left > 0 ? `${left} to go. Keep that flame alive 🔥` : `Legend. Everything done today 🎉`;
    const mood = left === 0 ? 'party' : new Date().getHours() < 9 && left === 4 ? 'sleepy' : 'happy';
    const next = suggest();
    const name = S.settings.name ? ', ' + esc(S.settings.name) : '';
    app.innerHTML = `<div class="screen">
      <div class="topbar"><div class="hello"><small>${greeting()}${name}</small><b>Let's learn</b></div>${pills()}</div>
      <div class="hero"><div class="bubble">${bubble}</div>${mascot(mood, 128)}</div>
      <div class="card dark today">
        <div class="goal">${ring(d.xp / goal, 74, 10, '#C6F24E', '#55303F')}
          <div><div class="muted" style="font-size:13px;font-weight:800">TODAY'S XP</div><div class="goal-num">${d.xp}<small> / ${goal}</small></div></div></div>
        <div class="checks">
          ${SECS.map(s => `<button class="check ${d.secs[s] ? 'done' : ''}" data-a="sec" data-v="${s}"><span class="ic">${COURSES[s].icon}</span>${COURSES[s].name}<br><span class="tick"></span></button>`).join('')}
          <button class="check ${d.news ? 'done' : ''}" data-a="news"><span class="ic">🗞️</span>News<br><span class="tick"></span></button>
        </div>
        <button class="btn btn-lime block" data-a="next">${next.label}</button>
      </div>
      ${standalone() ? '' : `<div class="install" style="margin-bottom:14px"><b>📲 Add Sunup to your Home Screen:</b> in Safari tap <b>Share</b> → <b>Add to Home Screen</b>. It opens full-screen and works offline.</div>`}
      <div class="label">Your courses</div>
      ${SECS.map(secCard).join('')}
      <div class="label">Daily games</div>
      <div class="games">
        ${gameTile('palabra', '🔤', 'Palabra', d.games.palabra && d.games.palabra.done ? (d.games.palabra.won ? 'Solved' : 'Tomorrow') : '5-letter word')}
        ${gameTile('clusters', '🧩', 'Clusters', d.games.clusters && d.games.clusters.done ? (d.games.clusters.won ? 'Solved' : 'Tomorrow') : 'Find 4 groups')}
        ${gameTile('rush', '⏱️', 'Rush', d.games.rush != null ? 'Score ' + d.games.rush : '60 seconds')}
      </div>
      <div class="label">Today's briefing <a data-a="news">Open →</a></div>
      <div id="news-teaser" class="card"><div class="muted">Loading the briefing…</div></div>
    </div>`;
    A.sec = s => go('path', { sec: s });
    A.news = () => go('news');
    A.next = () => next.go();
    A.game = g => go(g);
    loadNews().then(fillTeaser);
  }
  function fillTeaser() {
    const el = $('#news-teaser'); if (!el) return;
    if (!NEWS || !NEWS.stories || !NEWS.stories.length) { el.innerHTML = `<div class="muted">The daily briefing appears here once the morning news job has run.</div>`; return; }
    const s = NEWS.stories[0];
    el.innerHTML = `<button class="news-teaser" data-a="news"><div class="kicker">${NEWS.starter ? 'Starter pack' : newsFresh() ? 'Today' : 'Latest · ' + esc(NEWS.date)} · ${NEWS.stories.length} stories</div><div class="hl">${esc(NEWS.headline_of_day || s.headline)}</div><div class="muted" style="font-size:14px">${esc(s.headline)}</div></button>`;
  }
  function secCard(s) {
    const c = COURSES[s], p = progress(s), n = nextLesson(s), d = today();
    const sub = n ? `Unit ${n.ui + 1} · ${n.lesson.t}` : 'Course complete! Practice anytime';
    return `<button class="sec-card" data-a="sec" data-v="${s}">
      <div class="sec-ico" style="background:${c.soft}">${c.icon}</div>
      <div class="sec-body"><div class="h3">${c.name} ${d.secs[s] ? '<span class="tag-done">DONE TODAY</span>' : ''}</div><div class="sub">${esc(sub)}</div>
        <div class="bar"><i style="width:${p.pct}%;background:${c.color}"></i></div></div>
      <div class="go" style="background:${c.color};box-shadow:0 4px 0 ${c.dark}">▶</div></button>`;
  }
  function gameTile(id, ic, name, sub) {
    const done = (today().games[id] != null && (id === 'rush' || today().games[id].done));
    return `<button class="game-tile" data-a="game" data-v="${id}">${done ? '<span class="done-dot">✓</span>' : ''}<span class="gi">${ic}</span><b>${name}</b><small>${esc(sub)}</small></button>`;
  }
  function suggest() {
    const d = today();
    for (const s of SECS) {
      if (d.secs[s]) continue;
      const n = nextLesson(s);
      if (n) return { label: `Continue ${COURSES[s].name}: ${n.lesson.t}`, go: () => startLesson(lessonPayload(n)) };
    }
    if (!d.news && NEWS && NEWS.quiz && NEWS.quiz.length) return { label: 'Quiz me on the news', go: newsQuiz };
    if (S.mistakes.length) return { label: `Review ${Math.min(10, S.mistakes.length)} mistakes`, go: practice };
    const s = SECS.find(x => nextLesson(x));
    if (s) { const n = nextLesson(s); return { label: `Bonus lesson: ${n.lesson.t}`, go: () => startLesson(lessonPayload(n)) }; }
    return { label: 'Play a daily game', go: () => go('games') };
  }

  // ---------- PATH ----------
  function Path(r) {
    const sec = r.sec || 'es'; S.lastSec = sec; save();
    const c = COURSES[sec], f = flat(sec), p = progress(sec);
    setAccent(sec); showNav(true, 'learn');
    const cur = nextLesson(sec);
    const offs = [0, 56, 84, 56, 0, -56, -84, -56];
    let html = `<div class="screen">
      <div class="chips" style="margin-top:2px">${SECS.map(s => `<button class="chip ${s === sec ? 'on' : ''}" data-a="sw" data-v="${s}">${COURSES[s].icon} ${COURSES[s].name}</button>`).join('')}</div>
      <div class="path-head" style="background:${c.color};box-shadow:0 6px 0 ${c.dark}">
        <div class="h2">${c.name}</div><div style="font-weight:800;opacity:.92">${p.d} of ${p.n} lessons · ${p.pct}%</div>
        <div class="stats"><span>🔥 ${curStreak()} day streak</span><span>❤️ ${S.hearts}</span>${S.mistakes.some(m => m.startsWith(sec)) ? `<span data-a="practice" style="cursor:pointer">🔁 Review mistakes</span>` : ''}</div>
        <div class="big-ico">${c.icon}</div></div>`;
    const drill = NEWS && NEWS.drills && NEWS.drills[sec];
    if (drill && drill.questions && drill.questions.length) {
      const done = today().drills && today().drills[sec + NEWS.date];
      html += `<button class="drill" data-a="drill"><div class="ic">⚡</div><div style="flex:1"><div style="font-size:12px;font-weight:900;color:#C6F24E;letter-spacing:.6px">${NEWS.starter ? 'STARTER DRILL' : 'FRESH DAILY DRILL' + (newsFresh() ? '' : ' · ' + esc(NEWS.date))}</div><div style="font-weight:900;font-size:16px">${esc(drill.title)}</div></div><div>${done ? '✅' : '▶'}</div></button>`;
    }
    c.units.forEach((u, ui) => {
      html += `<div class="unit-banner" style="background:${c.color};box-shadow:0 5px 0 ${c.dark}"><div><small>Unit ${ui + 1}</small><b>${esc(u.t)}</b><div class="ub-d">${esc(u.d)}</div></div><div style="font-size:26px">${unitDone(sec, ui) ? '🏆' : ''}</div></div><div class="nodes">`;
      u.lessons.forEach((l, li) => {
        const it = f.find(x => x.ui === ui && x.li === li);
        const done = !!S.done[it.key], open = unlocked(sec, it.idx), isCur = cur && cur.key === it.key;
        const off = offs[it.idx % offs.length];
        const cls = done ? 'done' : !open ? 'locked' : isCur ? 'current' : '';
        const ico = !open ? '🔒' : done ? '✓' : li === u.lessons.length - 1 ? '🏆' : '★';
        html += `<div class="node-wrap" style="transform:translateX(${off}px)">${isCur ? '<div class="start-tag">START</div>' : ''}
          <button class="node ${cls}" data-a="node" data-v="${it.idx}" style="background:${c.color};box-shadow:0 7px 0 ${c.dark}">${ico}</button>
          <div class="node-label">${esc(l.t)}</div></div>`;
      });
      html += `</div>`;
    });
    html += `<div class="empty">${mascot('happy', 90, c.color)}<div style="margin-top:8px">More units unlock as you go. You've got this!</div></div></div>`;
    app.innerHTML = html;
    if (route.scrollCur !== false) setTimeout(() => { const n = $('.node.current'); if (n && n.getBoundingClientRect().top > innerHeight * .7) n.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 120);
    A.sw = s => { sfx('tap'); go('path', { sec: s }); };
    A.practice = () => practice(sec);
    A.drill = () => {
      startLesson({ title: drill.title, sec, mode: 'drill', drillKey: sec + NEWS.date, teach: (drill.teach || []).map(t => ({ h: t.title, b: md(t.body) })), questions: drill.questions.map(normQ) });
    };
    A.node = v => {
      const it = f[+v]; sfx('tap'); buzz();
      if (!unlocked(sec, it.idx)) { toast('🔒 Finish the lesson before to unlock this one'); return; }
      const done = !!S.done[it.key];
      sheet(`<div class="q-kicker" style="color:${c.color}">Unit ${it.ui + 1} · Lesson ${it.li + 1}</div>
        <div class="h2">${esc(it.lesson.t)}</div>
        <p>${it.lesson.teach.length} quick explainers · ${it.lesson.q.length} questions${done ? ` · best accuracy ${S.done[it.key].acc}%` : ''}</p>
        <button class="btn btn-accent block" data-s="start">${done ? 'PRACTISE AGAIN · +5 XP' : 'START · +' + (10 + it.lesson.q.length) + ' XP'}</button>`,
        { start: () => { closeSheet(); startLesson(lessonPayload(it)); } });
    };
  }

  // ---------- LESSON ENGINE ----------
  let L = null;
  function startLesson(opts) {
    regen();
    if (opts.mode !== 'practice' && S.hearts <= 0) return outOfHearts(opts);
    const steps = [];
    (opts.teach || []).forEach(t => steps.push({ kind: 'teach', t }));
    opts.questions.filter(Boolean).forEach((q, i) => steps.push({ kind: 'q', q, id: i }));
    L = Object.assign({}, opts, { steps, i: 0, total: steps.length, doneCount: 0, correct: 0, combo: 0, maxCombo: 0, start: Date.now(), missed: new Set(), nq: opts.questions.length });
    stopTimers(); closeSheet(); setAccent(opts.sec); showNav(false); window.scrollTo(0, 0);
    A = {};
    renderStep();
  }
  function lessonTop() {
    const pct = Math.round(L.doneCount / L.total * 100);
    return `<div class="lesson-top"><button class="x" data-a="quit" aria-label="Quit">✕</button><div class="progress"><i style="width:${pct}%"></i></div>
      <span class="hearts">${L.mode === 'practice' ? '♾️' : '❤️ ' + S.hearts}</span></div>${L.combo >= 3 ? `<div class="combo">🔥 ${L.combo} in a row</div>` : ''}`;
  }
  function foot(label, cls, disabled) { return `<div class="spacer-foot"></div><div class="lesson-foot"><div class="inner"><button class="btn ${cls || 'btn-accent'} block" data-a="check" ${disabled ? 'disabled' : ''}>${label}</button></div></div>`; }
  function setCheck(on) { const b = $('[data-a="check"]'); if (b) b.disabled = !on; }
  function txt(q, s) { return q.untrusted ? esc(s) : esc(s); }

  function renderStep() {
    const st = L.steps[L.i];
    enter();
    if (!st) return finishLesson();
    A = { quit: quitLesson };
    if (st.kind === 'teach') {
      app.innerHTML = `<div class="screen">${lessonTop()}
        <div class="teach-mascot">${mascot('wow', 86, COURSES[L.sec] ? COURSES[L.sec].color : '#FF8A2B')}</div>
        <div class="teach"><span class="t-kicker">Learn</span><h3>${esc(st.t.h)}</h3><div>${st.t.b}</div></div>
        ${foot('GOT IT')}</div>`;
      A.check = () => { sfx('tap'); buzz(); L.doneCount++; L.i++; renderStep(); };
      return;
    }
    const q = st.q;
    const kick = { mc: 'Choose the answer', tf: 'True or false?', type: 'Type the answer', build: 'Build the sentence', match: 'Tap the matching pairs' }[q.type];
    let body = '';
    if (q.type === 'mc') {
      const order = shuffle(q.options.map((o, i) => i));
      st.order = order;
      body = `${q.code ? `<div class="code">${esc(q.code)}</div>` : ''}<div class="opts">${order.map(i => `<button class="opt" data-a="pick" data-v="${i}">${esc(q.options[i])}</button>`).join('')}</div>`;
    } else if (q.type === 'tf') {
      body = `<div class="tf"><button class="opt" data-a="pick" data-v="1">✅ True</button><button class="opt" data-a="pick" data-v="0">❌ False</button></div>`;
    } else if (q.type === 'type') {
      body = `<input class="type-in" id="typein" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Type here…">`;
    } else if (q.type === 'build') {
      const words = q.sentence.replace(/[.,!?¿¡]/g, '').split(/\s+/).filter(Boolean);
      st.tiles = shuffle(words.concat(q.distractors)).map((w, i) => ({ w, i, used: false }));
      st.ans = [];
      body = `<div class="build-answer" id="ans"></div><div class="bank" id="bank">${st.tiles.map(t => `<button class="tile" data-a="tile" data-v="${t.i}">${esc(t.w)}</button>`).join('')}</div>`;
    } else if (q.type === 'match') {
      const L1 = shuffle(q.pairs.map((p, i) => i)), R1 = shuffle(q.pairs.map((p, i) => i));
      st.sel = null; st.left = q.pairs.length; st.err = 0;
      body = `<div class="match">${L1.map((li, k) => `<button class="opt" data-a="ml" data-v="${li}">${esc(q.pairs[li][0])}</button><button class="opt" data-a="mr" data-v="${R1[k]}">${esc(q.pairs[R1[k]][1])}</button>`).join('')}</div>`;
    }
    app.innerHTML = `<div class="screen">${lessonTop()}<div class="q-kicker">${kick}</div><div class="q-prompt">${esc(q.prompt || '')}</div>${body}${q.type === 'match' ? '' : foot('CHECK', '', true)}</div>`;

    let choice = null;
    A.pick = (v, el) => { sfx('tap'); buzz(); $$('.opt').forEach(o => o.classList.remove('sel')); el.classList.add('sel'); choice = +v; setCheck(true); };
    if (q.type === 'type') {
      const inp = $('#typein');
      inp.addEventListener('input', () => setCheck(inp.value.trim().length > 0));
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && inp.value.trim()) A.check(); });
      setTimeout(() => inp.focus(), 250);
    }
    if (q.type === 'build') {
      A.tile = v => {
        const t = st.tiles[+v]; if (!t || t.used) return;
        sfx('tap'); buzz(); t.used = true; st.ans.push(t.i); drawBuild(st);
      };
      A.untile = v => { st.ans = st.ans.filter(i => i !== +v); st.tiles[+v].used = false; sfx('tap'); drawBuild(st); };
    }
    if (q.type === 'match') {
      A.ml = (v, el) => { sfx('tap'); $$('[data-a="ml"]').forEach(o => o.classList.remove('sel')); el.classList.add('sel'); st.sel = +v; };
      A.mr = (v, el) => {
        if (st.sel == null) { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 400); return; }
        const lEl = $(`[data-a="ml"][data-v="${st.sel}"]`);
        if (+v === st.sel) {
          sfx('good'); buzz(); lEl.classList.add('right'); el.classList.add('right');
          setTimeout(() => { lEl.classList.add('gone'); el.classList.add('gone'); }, 250);
          st.sel = null; st.left--;
          if (st.left === 0) setTimeout(() => answer(true, null, st), 450);
        } else {
          sfx('bad'); buzz(); st.err++;
          [lEl, el].forEach(x => { x.classList.add('wrong', 'shake'); setTimeout(() => x.classList.remove('wrong', 'shake'), 450); });
        }
      };
    }
    A.check = () => {
      if (q.type === 'mc') { if (choice == null) return; const ok = choice === q.answer; markOpts(ok, choice, q.answer); answer(ok, q.options[q.answer], st); }
      else if (q.type === 'tf') { if (choice == null) return; const ok = (choice === 1) === q.answer; markOpts(ok, choice, q.answer ? 1 : 0); answer(ok, q.answer ? 'True' : 'False', st); }
      else if (q.type === 'type') {
        const v = $('#typein').value; const c = clean(v);
        const exact = q.accepted.some(a => clean(a) === c);
        const loose = !exact && q.accepted.some(a => strip(clean(a)) === strip(c));
        $('#typein').blur();
        answer(exact || loose, q.accepted[0], st, loose ? `Watch the accents: <b>${esc(q.accepted[0])}</b>` : null);
      } else if (q.type === 'build') {
        const said = st.ans.map(i => st.tiles[i].w).join(' ');
        const ok = strip(clean(said)) === strip(clean(q.sentence));
        answer(ok, q.sentence, st);
      }
    };
  }
  function markOpts(ok, chosen, right) {
    $$('[data-a="pick"]').forEach(o => { o.disabled = true; if (+o.dataset.v === right) o.classList.add('right'); else if (+o.dataset.v === chosen && !ok) o.classList.add('wrong', 'shake'); });
  }
  function drawBuild(st) {
    $('#ans').innerHTML = st.ans.map(i => `<button class="tile" data-a="untile" data-v="${i}">${esc(st.tiles[i].w)}</button>`).join('');
    st.tiles.forEach(t => { const b = $(`#bank [data-v="${t.i}"]`); if (b) b.classList.toggle('used', t.used); });
    setCheck(st.ans.length > 0);
  }
  function answer(ok, correct, st, note) {
    const q = st.q;
    if (q.type === 'match' && st.err > 0) ok = true; // match questions never cost hearts
    if (ok) {
      L.correct++; L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo); L.doneCount++;
      if (L.combo >= 3 && L.combo % 3 === 0) sfx('combo'); else sfx('good');
      if (L.mode === 'practice' && q.ref) S.mistakes = S.mistakes.filter(m => m !== q.ref);
    } else {
      sfx('bad'); L.combo = 0; L.missed.add(st.id);
      if (L.mode !== 'practice') S.hearts = Math.max(0, S.hearts - 1);
      if (q.ref && !S.mistakes.includes(q.ref)) { S.mistakes.push(q.ref); if (S.mistakes.length > 200) S.mistakes.shift(); }
      L.steps.push({ kind: 'q', q, id: st.id, retry: true });
    }
    buzz(); save();
    const praise = ['Nice!', 'Brilliant!', 'Spot on!', 'Excellent!', 'You nailed it!', '¡Perfecto!', 'Sharp!'];
    const title = ok ? (L.combo >= 3 ? `🔥 ${L.combo} in a row!` : praise[Math.floor(Math.random() * praise.length)]) : 'Not quite';
    let bodyHtml = '';
    if (note) bodyHtml += `<div>${note}</div>`;
    if (!ok && correct != null) bodyHtml += `<div>Correct answer: <b>${esc(correct)}</b></div>`;
    if (q.explain) bodyHtml += `<div style="margin-top:4px">${esc(q.explain)}</div>`;
    const fb = document.createElement('div');
    fb.className = 'feedback ' + (ok ? 'good' : 'bad');
    fb.innerHTML = `<div class="inner"><div class="fb-title">${ok ? '✅' : '❌'} ${title}</div><div class="fb-body">${bodyHtml}</div><button class="btn ${ok ? 'btn-green' : 'btn-red'} block" id="fb-go">CONTINUE</button></div>`;
    const f = $('.lesson-foot'); if (f) f.remove();
    app.appendChild(fb);
    $('.progress > i') && ($('.progress > i').style.width = Math.round(L.doneCount / L.total * 100) + '%');
    $('#fb-go').onclick = () => {
      sfx('tap');
      if (L.mode !== 'practice' && S.hearts <= 0) return outOfHearts(null, true);
      L.i++; renderStep();
    };
  }
  function quitLesson() {
    sheet(`<div style="text-align:center">${mascot('sad', 90)}</div><div class="h2" style="text-align:center">Wait, don't go!</div><p style="text-align:center">You'll lose your progress in this lesson.</p>
      <button class="btn btn-accent block" data-s="stay">KEEP LEARNING</button><button class="btn btn-ghost block" data-s="leave">End lesson</button>`,
      { stay: closeSheet, leave: () => { closeSheet(); exitLesson(); } });
  }
  function exitLesson() { const sec = L && L.sec; const mode = L && L.mode; L = null; if (mode === 'news') go('news'); else if (sec && mode !== 'practice-any') go('path', { sec }); else go('home'); }
  function outOfHearts(opts, mid) {
    sheet(`<div style="text-align:center">${mascot('sad', 90, '#FF5A5F')}</div><div class="h2" style="text-align:center">Out of hearts</div>
      <p style="text-align:center">Hearts refill 1 every 20 minutes. Refill now, or review mistakes to earn one back.</p>
      <button class="btn btn-accent block" data-s="refill" ${S.gems < 30 ? 'disabled' : ''}>REFILL ❤️ × 5 · 30 💎</button>
      <button class="btn btn-white block" data-s="prac">PRACTISE TO EARN HEARTS</button>
      <button class="btn btn-ghost block" data-s="leave">${mid ? 'End lesson' : 'Not now'}</button>`, {
      refill: () => { S.gems -= 30; S.hearts = MAX_H; save(); closeSheet(); toast('❤️ Hearts refilled!'); if (mid) { L.i++; renderStep(); } else if (opts) startLesson(opts); },
      prac: () => { closeSheet(); L = null; practice(); },
      leave: () => { closeSheet(); if (mid) exitLesson(); }
    });
  }

  function practice(sec) {
    let refs = S.mistakes.filter(m => !sec || m.startsWith(sec + ':'));
    let qs = shuffle(refs).slice(0, 10).map(resolveRef).filter(Boolean);
    if (qs.length < 5) {
      const pool = [];
      SECS.filter(s => !sec || s === sec).forEach(s => flat(s).forEach(it => { if (S.done[it.key]) it.lesson.q.forEach((q, qi) => pool.push(`${it.key}#${qi}`)); }));
      qs = qs.concat(shuffle(pool).slice(0, 8 - qs.length).map(resolveRef).filter(Boolean));
    }
    if (!qs.length) { toast('Finish a lesson first, then practice here'); return; }
    startLesson({ title: 'Practice', sec: sec || (qs[0] && qs[0].sec), mode: 'practice', teach: [], questions: qs });
  }
  function newsQuiz() {
    if (!NEWS || !NEWS.quiz || !NEWS.quiz.length) { toast('No news quiz yet today'); return; }
    startLesson({ title: 'News quiz', sec: null, mode: 'news', teach: [], questions: NEWS.quiz.map(normQ) });
  }

  function finishLesson() {
    const d = today(), Ls = L;
    const nq = Ls.nq, wrong = Ls.missed.size, acc = nq ? Math.round((nq - wrong) / nq * 100) : 100;
    const perfect = wrong === 0 && nq > 0;
    const replay = Ls.key && S.done[Ls.key];
    let xp = Ls.mode === 'lesson' ? (replay ? 5 : 10 + nq) : Ls.mode === 'practice' ? 5 + Ls.correct : 15;
    xp += Math.floor(Ls.maxCombo / 3) * 2 + (perfect ? 5 : 0);
    let gems = 5 + (perfect ? 5 : 0);
    const secsBefore = SECS.filter(s => d.secs[s]).length;
    if (Ls.mode === 'lesson') {
      if (!replay) S.lessonsDone++;
      S.done[Ls.key] = { at: Date.now(), acc: Math.max(acc, replay ? S.done[Ls.key].acc : 0) };
      d.secs[Ls.sec] = true;
    }
    if (Ls.mode === 'drill') { d.drills = d.drills || {}; d.drills[Ls.drillKey] = true; d.secs[Ls.sec] = true; }
    if (Ls.mode === 'news') { d.news = true; S.newsDays[d.date] = acc; }
    if (Ls.mode === 'practice') S.hearts = Math.min(MAX_H, S.hearts + 1);
    if (perfect) S.perfects++;
    if (secsBefore < 3 && SECS.every(s => d.secs[s])) S.badges.triple = S.badges.triple || d.date;
    S.gems += gems;
    const goalBefore = d.xp >= S.settings.goal;
    const extended = addXP(xp);
    const goalHit = !goalBefore && d.xp >= S.settings.goal;
    const secs = Math.round((Date.now() - Ls.start) / 1000);
    L = null; showNav(false);
    sfx('done'); confetti(perfect ? 200 : 110); buzz();
    const c = Ls.sec && COURSES[Ls.sec];
    app.innerHTML = `<div class="screen result">
      ${mascot('party', 150, c ? c.color : '#FF8A2B')}
      <div class="big">${perfect ? 'Perfect lesson!' : Ls.mode === 'news' ? 'Briefing complete!' : 'Lesson complete!'}</div>
      <div class="muted">${esc(Ls.title)}</div>
      <div class="stats3">
        <div class="stat" style="background:var(--gold)"><small>Total XP</small><b id="xpc">0</b></div>
        <div class="stat" style="background:var(--green)"><small>${perfect ? 'Amazing' : 'Accuracy'}</small><b>${acc}%</b></div>
        <div class="stat" style="background:#5AB4FF"><small>Time</small><b>${Math.floor(secs / 60)}:${z(secs % 60)}</b></div>
      </div>
      <div class="card" style="text-align:left"><div class="row between"><span>💎 Gems earned</span><b>+${gems}</b></div>
        ${Ls.maxCombo >= 3 ? `<div class="row between" style="margin-top:8px"><span>🔥 Best combo</span><b>${Ls.maxCombo}</b></div>` : ''}
        ${goalHit ? `<div class="row between" style="margin-top:8px"><span>🎯 Daily goal</span><b>Smashed!</b></div>` : ''}
        ${Ls.mode === 'practice' ? `<div class="row between" style="margin-top:8px"><span>❤️ Heart earned</span><b>+1</b></div>` : ''}</div>
      <div class="spacer-foot"></div>
      <div class="lesson-foot"><div class="inner"><button class="btn btn-accent block" data-a="cont">CONTINUE</button></div></div></div>`;
    let n = 0; const tgt = xp; const el = $('#xpc');
    const t = setInterval(() => { n = Math.min(tgt, n + Math.ceil(tgt / 20)); el.textContent = n; if (n >= tgt) clearInterval(t); }, 40); timers.push(t);
    checkBadges();
    A = {
      cont: () => {
        sfx('tap');
        if (extended) return streakScreen(Ls);
        afterLesson(Ls);
      }
    };
  }
  function afterLesson(Ls) {
    if (Ls.mode === 'news') go('news');
    else if (Ls.sec && Ls.mode !== 'practice') go('path', { sec: Ls.sec });
    else go('home');
  }
  function streakScreen(Ls) {
    const st = S.streak; const t = dstr();
    const days = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));
    sfx('win'); confetti(80);
    app.innerHTML = `<div class="screen result">
      <div style="font-size:92px;margin-top:30px;animation:pop .5s cubic-bezier(.2,1.6,.4,1) both">🔥</div>
      <div class="streak-big">${st}</div>
      <div class="h2">day streak!</div>
      <div class="muted" style="margin-top:6px">${st === 1 ? 'Day one. Come back tomorrow to build it up.' : st % 7 === 0 ? 'A full week! You earned a streak freeze 🧊' : "You're on fire. Same time tomorrow?"}</div>
      <div class="week">${days.map(d => `<div>${'SMTWTFS'[parseD(d).getDay()]}<i class="${S.history[d] ? 'on' : ''}">${S.history[d] ? '✓' : ''}</i></div>`).join('')}</div>
      <div class="lesson-foot"><div class="inner"><button class="btn btn-accent block" data-a="cont" style="--accent:#FF8A2B;--accent-d:#D9661A">CONTINUE</button></div></div></div>`;
    A = { cont: () => afterLesson(Ls) };
  }

  // ---------- Badges ----------
  const BADGES = [
    ['first', '🐣', 'First lesson', () => S.lessonsDone >= 1],
    ['perfect', '💯', 'Perfect lesson', () => S.perfects >= 1],
    ['s3', '🔥', '3-day streak', () => S.best >= 3],
    ['s7', '⚡', '7-day streak', () => S.best >= 7],
    ['s30', '🏆', '30-day streak', () => S.best >= 30],
    ['triple', '🎯', 'All 3 in a day', () => !!S.badges.triple],
    ['unit', '🎓', 'Finish a unit', () => SECS.some(s => COURSES[s].units.some((u, ui) => unitDone(s, ui)))],
    ['xp1k', '💎', '1,000 XP', () => S.xp >= 1000],
    ['news5', '📰', '5 briefings', () => Object.keys(S.newsDays).length >= 5],
    ['palabra', '🔤', 'Palabra solved', () => !!S.badges.palabra],
    ['clusters', '🧩', 'Clusters solved', () => !!S.badges.clusters],
    ['rush', '⏱️', 'Rush 20+', () => (S.games.best.rush || 0) >= 20]
  ];
  function checkBadges() {
    BADGES.forEach(([id, ic, name, fn]) => {
      const k = 'got_' + id;
      if (!S.badges[k] && fn()) { S.badges[k] = dstr(); setTimeout(() => toast(`${ic} Badge unlocked: ${name}`), 900); }
    });
    save();
  }

  // ---------- NEWS ----------
  function News() {
    setAccent(null); showNav(true, 'news');
    app.innerHTML = `<div class="screen"><div class="topbar"><div class="hello"><small>Markets · Macro · AI</small><b>Daily briefing</b></div>${pills()}</div><div class="card"><div class="muted">Loading…</div></div></div>`;
    loadNews().then(() => { if (route.name === 'news') drawNews(); });
  }
  const CAT = { markets: ['Markets', '#E6F6D9', '#3E8E1F'], macro: ['Macro', '#FFF1CC', '#9A6B00'], geopolitics: ['Geopolitics', '#FFE3E3', '#C2272D'], deals: ['Deals', '#E3F0FF', '#1D5FB8'], ai: ['AI', '#ECE6FF', '#5B3FD1'], ai_safety: ['AI safety', '#F3E6FF', '#8A2FC4'], ai_research: ['AI research', '#E6F4FF', '#1D6FA8'] };
  function drawNews() {
    const N = NEWS, d = today();
    if (!N || !N.stories) {
      app.innerHTML = `<div class="screen"><div class="topbar"><div class="hello"><small>Markets · Macro · AI</small><b>Daily briefing</b></div>${pills()}</div>
        <div class="card empty">${mascot('sleepy', 100)}<div class="h3" style="margin-top:8px">No briefing yet</div><div style="margin-top:6px">The news job writes a fresh briefing every morning. Check back soon.</div></div></div>`;
      return;
    }
    const filt = route.cat || 'all';
    const cats = ['all'].concat(Array.from(new Set(N.stories.map(s => s.category))));
    const stories = N.stories.filter(s => filt === 'all' || s.category === filt);
    app.innerHTML = `<div class="screen">
      <div class="topbar"><div class="hello"><small>${N.starter ? 'Starter pack' : (newsFresh() ? 'Today' : 'Latest') + ' · ' + esc(parseD(N.date).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }))}</small><b>Daily briefing</b></div>${pills()}</div>
      <div class="card dark">
        <div class="h3" style="margin-bottom:4px">${esc(N.headline_of_day || '')}</div>
        ${N.market_board && N.market_board.length ? `<div class="muted" style="font-size:13px;margin:8px 0">MARKET BOARD${N.board_note ? ' · ' + esc(N.board_note) : ''}</div><div class="board">${N.market_board.map(m => `<div class="lv"><small>${esc(m.name)}</small><b>${esc(m.level)}</b><span class="chg ${/^[-−]/.test(m.change) ? 'down' : /^\+/.test(m.change) ? 'up' : ''}">${esc(m.change || '')}</span></div>`).join('')}</div>` : ''}
        <button class="btn btn-lime block" data-a="quiz" style="margin-top:14px">${d.news ? '✅ Quiz done · play again' : `QUIZ ME · ${(N.quiz || []).length} QUESTIONS · +15 XP`}</button>
      </div>
      <div class="chips">${cats.map(c => `<button class="chip ${c === filt ? 'on' : ''}" data-a="cat" data-v="${c}">${c === 'all' ? 'All' : esc((CAT[c] || [c])[0])}</button>`).join('')}</div>
      ${stories.map(s => { const cc = CAT[s.category] || [s.category, '#EFE8DC', '#55303F']; return `<div class="card story">
        <span class="cat" style="background:${cc[1]};color:${cc[2]}">${esc(cc[0])}</span>
        <h4>${esc(s.headline)}</h4><p>${esc(s.summary)}</p>
        ${s.why_it_matters ? `<div class="why"><b>Why it matters:</b> ${esc(s.why_it_matters)}</div>` : ''}
        ${s.learn ? `<div class="why" style="background:var(--accent-soft)"><b>Concept:</b> ${esc(s.learn)}</div>` : ''}
        ${s.url && /^https:\/\//.test(s.url) ? `<div class="src"><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.source || 'Source')} ↗</a></div>` : s.source ? `<div class="src muted">${esc(s.source)}</div>` : ''}
      </div>`; }).join('')}
      <div class="muted" style="font-size:12px;text-align:center;margin:10px 0">${N.starter ? 'Evergreen explainers until the first live briefing arrives. ' : ''}Written by Claude from the day's reporting. Check the linked sources before relying on any figure.</div>
    </div>`;
    A.quiz = newsQuiz;
    A.cat = c => { route.cat = c; drawNews(); };
  }

  // ---------- GAMES ----------
  function Games() {
    setAccent(null); showNav(true, 'games');
    const d = today(), b = S.games.best;
    const card = (id, ic, bg, name, desc, status) => `<button class="card game-card" style="width:100%;text-align:left" data-a="g" data-v="${id}"><div class="gi" style="background:${bg}">${ic}</div><div style="flex:1"><div class="h3">${name}</div><div class="muted" style="font-size:14px">${desc}</div><div style="font-size:13px;font-weight:900;margin-top:4px">${status}</div></div><div class="go" style="background:var(--maroon)">▶</div></button>`;
    const p = d.games.palabra, c = d.games.clusters;
    app.innerHTML = `<div class="screen"><div class="topbar"><div class="hello"><small>A new set every day</small><b>Daily games</b></div>${pills()}</div>
      <div class="hero" style="height:120px;margin-bottom:10px">${mascot('party', 110, '#8B6CFF')}</div>
      ${card('palabra', '🔤', '#FFE6D8', 'Palabra', 'Guess the Spanish word in 6 tries.', p && p.done ? (p.won ? `✅ Solved in ${p.guesses.length}` : '❌ Try again tomorrow') : 'New word today')}
      ${card('clusters', '🧩', '#E6F6D9', 'Clusters', 'Sort 16 finance, AI and Spanish terms into 4 groups.', c && c.done ? (c.won ? `✅ Solved with ${c.mistakes} mistakes` : '❌ Try again tomorrow') : newsFresh() && NEWS.clusters ? 'Fresh puzzle from today\'s news' : 'New puzzle today')}
      ${card('rush', '⏱️', '#ECE6FF', 'Rush', '60 seconds of rapid-fire terms. Beat your best!', `Best: ${b.rush || 0}${d.games.rush != null ? ' · Today: ' + d.games.rush : ''}`)}
    </div>`;
    A.g = g => { sfx('tap'); go(g); };
  }
  function gameHead(title, sub) { return `<button class="back" data-a="back">‹ Games</button><div class="row between" style="margin-bottom:4px"><div class="h2">${title}</div>${pills()}</div><div class="muted" style="margin-bottom:6px">${sub}</div>`; }
  function winGame(id, xp, gems) { S.gems += gems; S.badges[id] = S.badges[id] || dstr(); const ext = addXP(xp); checkBadges(); return ext; }

  // Palabra
  function Palabra() {
    showNav(false);
    const d = today();
    const pick = G.palabra[hash('palabra' + d.date) % G.palabra.length];
    const word = pick[0];
    d.games.palabra = d.games.palabra || { guesses: [], done: false, won: false };
    const st = d.games.palabra; let cur = '';
    function score(g) {
      const res = Array(5).fill('x'), w = word.split(''), gl = g.split('');
      gl.forEach((c, i) => { if (c === w[i]) { res[i] = 'g'; w[i] = null; gl[i] = null; } });
      gl.forEach((c, i) => { if (c && w.includes(c)) { res[i] = 'y'; w[w.indexOf(c)] = null; } });
      return res;
    }
    function draw(flipRow) {
      const keys = {};
      const pr = { x: 1, y: 2, g: 3 };
      st.guesses.forEach(g => score(g).forEach((r, i) => { const k = g[i]; if (!keys[k] || pr[r] > pr[keys[k]]) keys[k] = r; }));
      let rows = '';
      for (let r = 0; r < 6; r++) {
        const g = st.guesses[r]; const sc = g ? score(g) : null;
        const letters = g || (r === st.guesses.length ? cur : '');
        rows += `<div class="wrow">${Array.from({ length: 5 }, (_, i) => `<div class="wcell ${sc ? sc[i] : letters[i] ? 'filled' : ''} ${flipRow === r ? 'flip' : ''}" style="${flipRow === r ? `animation-delay:${i * .12}s` : ''}">${letters[i] || ''}</div>`).join('')}</div>`;
      }
      const kb = ['QWERTYUIOP', 'ASDFGHJKLÑ', '⏎ZXCVBNM⌫'].map(row => `<div class="krow">${row.split('').map(k => `<button class="key ${k === '⏎' || k === '⌫' ? 'wide' : ''} ${keys[k] || ''}" data-a="k" data-v="${k}">${k === '⏎' ? 'ENTER' : k}</button>`).join('')}</div>`).join('');
      app.innerHTML = `<div class="screen">${gameHead('Palabra', 'Guess today\'s 5-letter Spanish word. 🟩 right spot · 🟨 wrong spot.')}
        <div class="wgrid">${rows}</div>
        ${st.done ? `<div class="card" style="text-align:center"><div class="h3">${st.won ? '¡Muy bien! 🎉' : 'Next time!'}</div><div style="margin:6px 0">The word was <b>${word}</b>: ${esc(pick[1])}</div><button class="btn btn-dark btn-sm" data-a="share">Copy result</button></div>` : `<div class="kb">${kb}</div>`}
      </div>`;
    }
    draw();
    A.back = () => go('games');
    A.share = () => { const t = `Sunup Palabra ${d.date} ${st.won ? st.guesses.length : 'X'}/6\n` + st.guesses.map(g => score(g).map(r => r === 'g' ? '🟩' : r === 'y' ? '🟨' : '⬜').join('')).join('\n'); navigator.clipboard && navigator.clipboard.writeText(t).then(() => toast('Copied!')); };
    A.k = k => {
      if (st.done) return;
      sfx('tap'); buzz();
      if (k === '⌫') cur = cur.slice(0, -1);
      else if (k === '⏎') {
        if (cur.length < 5) { toast('Not enough letters'); $$('.wrow')[st.guesses.length].classList.add('shake'); return; }
        st.guesses.push(cur); const row = st.guesses.length - 1; cur = '';
        if (st.guesses[row] === word) { st.done = true; st.won = true; }
        else if (st.guesses.length >= 6) st.done = true;
        save(); draw(row);
        for (let i = 0; i < 5; i++) setTimeout(() => sfx('flip'), i * 120);
        if (st.done) setTimeout(() => { if (st.won) { sfx('win'); confetti(150); winGame('palabra', 10, 5); toast('+10 XP · +5 💎'); } else sfx('bad'); draw(); }, 800);
        return;
      } else if (cur.length < 5) cur += k;
      draw();
    };
  }

  // Clusters
  function Clusters() {
    showNav(false);
    const d = today();
    const fresh = newsFresh() && NEWS.clusters && NEWS.clusters.groups && NEWS.clusters.groups.length === 4 && NEWS.clusters.groups.every(g => g.items && g.items.length === 4);
    const groups = fresh ? NEWS.clusters.groups.map(g => [g.name, g.items.map(String)]) : G.clusters[hash('cl' + d.date) % G.clusters.length];
    d.games.clusters = d.games.clusters || { found: [], mistakes: 0, done: false, won: false };
    const st = d.games.clusters; let sel = [];
    const colors = ['#FFD866', '#A8E27F', '#A9CBFF', '#D9B3FF'];
    const all = shuffle(groups.flatMap((g, gi) => g[1].map(w => ({ w, gi }))), rng(hash('order' + d.date)));
    function draw() {
      const left = all.filter(t => !st.found.includes(t.gi));
      const shown = st.done && !st.won ? groups.map((g, i) => i) : st.found;
      app.innerHTML = `<div class="screen">${gameHead('Clusters', 'Find four groups of four. Select 4 tiles and submit.')}
        ${shown.map(gi => `<div class="cgroup" style="background:${colors[gi]}"><b>${esc(groups[gi][0])}</b><span>${groups[gi][1].map(esc).join(' · ')}</span></div>`).join('')}
        ${st.done ? '' : `<div class="cgrid">${left.map(t => `<button class="ctile ${sel.includes(t.w) ? 'sel' : ''}" data-a="t" data-v="${esc(t.w)}">${esc(t.w)}</button>`).join('')}</div>
        <div class="dots">Mistakes left: ${[0, 1, 2, 3].map(i => `<i class="${i < 4 - st.mistakes ? '' : 'off'}"></i>`).join('')}</div>
        <div class="row" style="gap:8px"><button class="btn btn-white btn-sm" style="flex:1" data-a="shuf">Shuffle</button><button class="btn btn-white btn-sm" style="flex:1" data-a="clr">Deselect</button><button class="btn btn-dark btn-sm" style="flex:1.3" data-a="sub" ${sel.length === 4 ? '' : 'disabled'}>Submit</button></div>`}
        ${st.done ? `<div class="card" style="text-align:center;margin-top:10px"><div class="h3">${st.won ? (st.mistakes === 0 ? 'Flawless! 🧠' : 'Solved! 🎉') : 'So close!'}</div><div class="muted">New puzzle tomorrow.</div></div>` : ''}
      </div>`;
    }
    draw();
    A.back = () => go('games');
    A.t = w => { sfx('tap'); buzz(); if (sel.includes(w)) sel = sel.filter(x => x !== w); else if (sel.length < 4) sel.push(w); draw(); };
    A.clr = () => { sel = []; draw(); };
    A.shuf = () => { const left = all.filter(t => !st.found.includes(t.gi)); const s = shuffle(left); all.splice(0, all.length, ...all.filter(t => st.found.includes(t.gi)), ...s); draw(); };
    A.sub = () => {
      const gis = sel.map(w => all.find(t => t.w === w).gi);
      const counts = {}; gis.forEach(g => counts[g] = (counts[g] || 0) + 1);
      const maxC = Math.max(...Object.values(counts));
      if (maxC === 4) {
        st.found.push(gis[0]); sel = []; sfx('good'); buzz();
        if (st.found.length === 4) { st.done = true; st.won = true; sfx('win'); confetti(160); winGame('clusters', 10 + (4 - st.mistakes) * 2, 5); toast(`+${10 + (4 - st.mistakes) * 2} XP · +5 💎`); }
      } else {
        st.mistakes++; sfx('bad'); buzz();
        toast(maxC === 3 ? 'One away…' : 'Not a group');
        $$('.ctile.sel').forEach(e => e.classList.add('shake'));
        if (st.mistakes >= 4) { st.done = true; st.won = false; }
      }
      save(); setTimeout(draw, maxC === 4 ? 0 : 380);
    };
  }

  // Rush
  function rushPool() {
    const pool = [];
    SECS.forEach(s => COURSES[s].units.forEach(u => u.lessons.forEach(l => l.q.forEach(q => { if (q[0] === 'match') q[2].forEach(p => pool.push({ a: p[0], b: p[1], g: s + q[1] })); }))));
    G.palabra.forEach(p => pool.push({ a: p[0].charAt(0) + p[0].slice(1).toLowerCase(), b: p[1], g: 'palabra' }));
    return pool;
  }
  function Rush() {
    showNav(false);
    const pool = rushPool();
    let score = 0, combo = 0, time = 60, q = null, running = false;
    A.back = () => { stopTimers(); go('games'); };
    function nextQ() {
      const item = pool[Math.floor(Math.random() * pool.length)];
      const same = pool.filter(p => p.g === item.g && p.b !== item.b);
      const other = (same.length ? same : pool.filter(p => p.b !== item.b))[Math.floor(Math.random() * (same.length || pool.length - 1))];
      q = { item, opts: shuffle([item.b, other.b]) };
    }
    function draw() {
      app.innerHTML = `<div class="screen">${gameHead('Rush', 'Pick the match. Combos of 5+ score double. Wrong answers cost 3 seconds.')}
        ${running ? `<div class="row between"><b style="font-size:22px">⭐ ${score}</b>${combo >= 3 ? `<span class="pill" style="background:var(--orange);color:#fff">🔥 ×${combo >= 5 ? 2 : 1} · ${combo}</span>` : ''}<b style="font-size:22px">⏱️ ${time}s</b></div>
          <div class="timer"><i style="width:${time / 60 * 100}%"></i></div>
          <div class="rush-q">${esc(q.item.a)}</div>
          <div class="opts">${q.opts.map((o, i) => `<button class="opt" style="text-align:center" data-a="ans" data-v="${i}">${esc(o)}</button>`).join('')}</div>`
          : `<div class="card" style="text-align:center">${mascot(time === 0 ? 'party' : 'happy', 110, '#8B6CFF')}
          <div class="h2" style="margin-top:6px">${time === 0 ? `Score: ${score}` : 'Ready?'}</div>
          <div class="muted" style="margin:6px 0 14px">${time === 0 ? `Best: ${S.games.best.rush || 0}` : 'Terms from Spanish, finance and AI. Go fast!'}</div>
          <button class="btn btn-accent block" data-a="start" style="--accent:#8B6CFF;--accent-d:#5B3FD1">${time === 0 ? 'PLAY AGAIN' : 'START'}</button></div>`}
      </div>`;
    }
    A.start = () => {
      score = 0; combo = 0; time = 60; running = true; nextQ(); draw(); sfx('tap');
      const t = setInterval(() => {
        time = Math.max(0, time - 1);
        const tb = $('.timer i'); if (tb) tb.style.width = (time / 60 * 100) + '%';
        const tl = $$('.row.between b')[1]; if (tl) tl.textContent = `⏱️ ${time}s`;
        if (time <= 0) {
          clearInterval(t); running = false;
          const d = today(); const prevBest = S.games.best.rush || 0;
          d.games.rush = Math.max(d.games.rush || 0, score);
          if (score > prevBest) { S.games.best.rush = score; }
          const xp = Math.min(20, Math.ceil(score / 2));
          if (xp > 0) addXP(xp);
          S.gems += score >= 10 ? 5 : 0; save(); checkBadges();
          sfx('win'); if (score > prevBest && score > 0) { confetti(140); toast('🏅 New best score!'); }
          draw();
        }
      }, 1000);
      timers.push(t);
    };
    A.ans = v => {
      if (!running) return;
      const ok = q.opts[+v] === q.item.b;
      if (ok) { combo++; score += combo >= 5 ? 2 : 1; sfx(combo >= 5 ? 'combo' : 'good'); }
      else { combo = 0; time = Math.max(0, time - 3); sfx('bad'); }
      buzz(); nextQ(); draw();
    };
    draw();
  }

  // ---------- PROFILE ----------
  function Me() {
    setAccent(null); showNav(true, 'me');
    const lv = level(S.xp), base = levelXP(lv), nxt = levelXP(lv + 1);
    const t = dstr();
    const start = addDays(t, -7 * 12 + 1 - parseD(addDays(t, -7 * 12 + 1)).getDay());
    const cells = []; for (let dd = start; daysBetween(dd, t) >= 0; dd = addDays(dd, 1)) cells.push(dd);
    const heat = cells.map(dd => { const x = S.history[dd] || 0; return `<i class="${x >= 50 ? 'l3' : x >= 20 ? 'l2' : x > 0 ? 'l1' : ''} ${dd === t ? 'today' : ''}" title="${dd}: ${x} XP"></i>`; }).join('');
    const set = S.settings;
    app.innerHTML = `<div class="screen">
      <div class="topbar"><div class="hello"><small>Your profile</small><b>${esc(set.name || 'Learner')}</b></div>${pills()}</div>
      <div class="card"><div class="lvl"><div class="lvl-badge"><small>LEVEL</small><b>${lv}</b></div>
        <div style="flex:1"><div class="row between"><b>${S.xp.toLocaleString()} XP</b><span class="muted" style="font-size:13px">${nxt - S.xp} to level ${lv + 1}</span></div>
        <div class="bar"><i style="width:${Math.round((S.xp - base) / (nxt - base) * 100)}%;background:var(--lime-d)"></i></div></div></div></div>
      <div class="grid2">
        <div class="mini"><b>🔥 ${curStreak()}</b><small>Current streak</small></div>
        <div class="mini"><b>🏅 ${S.best}</b><small>Best streak</small></div>
        <div class="mini"><b>📚 ${S.lessonsDone}</b><small>Lessons done</small></div>
        <div class="mini"><b>🧊 ${S.freezes}</b><small>Streak freezes</small></div>
      </div>
      <div class="label">Last 12 weeks</div>
      <div class="card"><div class="heat" style="grid-template-columns:repeat(${Math.ceil(cells.length / 7)},minmax(0,1fr))">${heat}</div></div>
      <div class="label">Courses</div>
      <div class="card">${SECS.map(s => { const p = progress(s), c = COURSES[s]; return `<div class="row" style="margin-bottom:10px"><span style="font-size:24px">${c.icon}</span><div style="flex:1"><div class="row between"><b>${c.name}</b><span class="muted" style="font-size:13px">${p.d}/${p.n}</span></div><div class="bar"><i style="width:${p.pct}%;background:${c.color}"></i></div></div></div>`; }).join('')}
        <button class="btn btn-white btn-sm block" data-a="prac" style="margin-top:6px">🔁 Review mistakes (${S.mistakes.length})</button></div>
      <div class="label">Badges</div>
      <div class="card"><div class="badges">${BADGES.map(([id, ic, name]) => `<div class="badge ${S.badges['got_' + id] ? 'got' : ''}"><i>${ic}</i>${name}</div>`).join('')}</div></div>
      <div class="label">Settings</div>
      <div class="card">
        <div class="setting"><span>Your name</span><input id="nm" value="${esc(set.name)}" placeholder="Add name" style="border:0;text-align:right;font-weight:800;background:none;outline:none;width:50%"></div>
        <div class="setting"><span>Daily XP goal</span><div class="seg">${[30, 50, 100].map(g => `<button class="${set.goal === g ? 'on' : ''}" data-a="goal" data-v="${g}">${g}</button>`).join('')}</div></div>
        <div class="setting"><span>Sound effects</span><button class="toggle ${set.sound ? 'on' : ''}" data-a="tog" data-v="sound" aria-label="Sound"></button></div>
        <div class="setting"><span>Haptics</span><button class="toggle ${set.haptics ? 'on' : ''}" data-a="tog" data-v="haptics" aria-label="Haptics"></button></div>
        <div class="setting"><span>Unlock all lessons</span><button class="toggle ${set.unlockAll ? 'on' : ''}" data-a="tog" data-v="unlockAll" aria-label="Unlock all"></button></div>
        <div class="setting"><span>Backup / move device</span><button class="btn btn-white btn-sm" data-a="backup">Open</button></div>
      </div>
      <div class="install"><b>Tip:</b> Add Sunup to your Home Screen (Share → Add to Home Screen) for a full-screen app that works offline.</div>
      <div style="text-align:center;margin-top:16px"><button class="btn btn-ghost" data-a="reset">Reset all progress</button></div>
    </div>`;
    $('#nm').addEventListener('change', e => { S.settings.name = e.target.value.trim().slice(0, 24); save(); });
    A.goal = g => { S.settings.goal = +g; save(); sfx('tap'); Me(); };
    A.tog = k => { S.settings[k] = !S.settings[k]; save(); sfx('tap'); buzz(); Me(); };
    A.prac = () => practice();
    A.backup = () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      sheet(`<div class="h2">Backup</div><p>Copy this code to keep your progress, or paste a code from another device to restore.</p>
        <textarea class="backup" id="bk">${code}</textarea>
        <button class="btn btn-dark block" data-s="copy" style="margin-top:10px">Copy code</button><button class="btn btn-white block" data-s="restore">Restore from pasted code</button>`, {
        copy: () => { navigator.clipboard && navigator.clipboard.writeText(code).then(() => toast('Copied!')); },
        restore: () => { try { const v = JSON.parse(decodeURIComponent(escape(atob($('#bk').value.trim())))); S = merge(clone(DEFAULT), v); save(); closeSheet(); toast('Progress restored ✅'); go('home'); } catch (e) { toast('That code didn\'t work'); } }
      });
    };
    A.reset = () => sheet(`<div class="h2">Reset everything?</div><p>This deletes your XP, streak and progress on this device.</p><button class="btn btn-red block" data-s="y">Yes, reset</button><button class="btn btn-ghost block" data-s="n">Cancel</button>`,
      { y: () => { S = clone(DEFAULT); S.heartsAt = Date.now(); save(); closeSheet(); go('home'); }, n: closeSheet });
  }

  // ---------- Boot ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !L && ['home', 'news'].includes(route.name)) { newsP = null; render(); } });
  window.__sunup = { get state() { return S; }, go };
  const h = location.hash.replace('#', '');
  if (h === 'news' || h === 'games' || h === 'me') route = { name: h };
  else if (COURSES[h]) route = { name: 'path', sec: h };
  render();
})();
