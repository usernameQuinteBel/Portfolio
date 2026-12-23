/* Paardensprong — schaken in het portfolio-scherm.
   Regels: chess.js. Bots: Stockfish (stockfish.js, in een Web Worker). Online: Firebase Realtime Database (window.BW_FIREBASE).
   Eigen naam, stukken, kleuren en teksten. Gebruik: const s = Schaak.mount(el, {join}); s.destroy(); */
if (/testspeler/.test(location.hash)) window.SCHAAK_MEMORY_AUTH = true; /* aparte testspeler per tabblad */
window.Schaak = (() => {
  const CHESS_URL = 'https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js';
  const SF_URL = 'https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js';
  const FB_URL = 'https://www.gstatic.com/firebasejs/10.12.2/';
  let Chess = null;
  const loadChess = () => Chess ? Promise.resolve(Chess) : import(CHESS_URL).then(m => (Chess = m.Chess));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------------- stukken (eigen ontwerp) ---------------- */
  const SHAPES = {
    p: '<path d="M22.5 9.5a4.2 4.2 0 0 0-3.3 6.8 6.3 6.3 0 0 0-2.9 5.2 6.2 6.2 0 0 0 2.6 5.1c-3.6 1.6-6.4 5.6-6.4 10.4h20c0-4.8-2.8-8.8-6.4-10.4a6.2 6.2 0 0 0 2.6-5.1 6.3 6.3 0 0 0-2.9-5.2 4.2 4.2 0 0 0-3.3-6.8z"/>',
    r: '<path d="M12 37h21v-3.5H12zM14.5 33.5l1.4-14h13.2l1.4 14zM13 19.5h19V11h-4.2v3.2h-3.4V11h-3.8v3.2h-3.4V11H13z"/><path class="d" d="M15.5 19.5h14M15 33h15" fill="none"/>',
    n: '<path d="M14 37h19c0-6-1-11.5-3.4-15.5 2.4-1.4 4-4.3 3.4-8.3-.9-4.4-5.3-7-9.6-6.9L22 3.8 20.2 7c-3.4 1.6-6.6 5.4-8.2 10.4-.6 2 .7 3.4 2.3 2.9l3.4-1.2c.9 2.3 3.3 2.8 5 1.6C19.5 24.5 14 29.5 14 37z"/><circle class="e" cx="19.6" cy="12.6" r="1.4"/><path class="d" d="M26.5 9.5c2.6 1.4 4.2 4.4 3.6 7.6" fill="none"/>',
    b: '<path d="M14.5 37h16c-.8-2.6-2.6-3.8-2.6-3.8 3.4-2.2 5.3-5.5 5.3-9.4 0-4.6-4.6-9.2-10.7-13.4-6.1 4.2-10.7 8.8-10.7 13.4 0 3.9 1.9 7.2 5.3 9.4 0 0-1.8 1.2-2.6 3.8z"/><circle cx="22.5" cy="8" r="2.8"/><path class="d" d="M25.6 16.5l-4.6 5.6M17.5 30.5h10" fill="none"/>',
    q: '<path d="M11.5 37h22l-1.6-5.6H13.1zM13.1 31.4h18.8l2.6-15-5.6 7.2-2-10.6-4.4 9.6-4.4-9.6-2 10.6-5.6-7.2z"/><circle cx="10.4" cy="14.6" r="2.4"/><circle cx="17.1" cy="11.4" r="2.4"/><circle cx="22.5" cy="10" r="2.4"/><circle cx="27.9" cy="11.4" r="2.4"/><circle cx="34.6" cy="14.6" r="2.4"/><path class="d" d="M14 34h17" fill="none"/>',
    k: '<path d="M21 3.5h3v3.2h3.2v3h-3.2v4h-3v-4h-3.2v-3H21z"/><path d="M12 32.5c-2.6-6.6-.2-12.6 5.5-14.4 2.4-.8 4 .2 5 1.8 1-1.6 2.6-2.6 5-1.8 5.7 1.8 8.1 7.8 5.5 14.4z"/><path d="M11 37h23l-1-4.5H12z"/><path class="d" d="M22.5 19.9v12.6M14 29.5c5-2 12-2 17 0" fill="none"/>'
  };
  const SETS = {
    klassiek: { w: ['#FBFAF6', '#1B1B1F', '#1B1B1F', '#1B1B1F'], b: ['#2B2C33', '#0B0B0D', '#E8E8EC', '#E8E8EC'] },
    modern: { w: ['#F3F1EA', 'none', '#B9B4A6', '#2B2C33'], b: ['#33354A', 'none', '#8D92B8', '#F3F1EA'] }
  };
  const PCACHE = {};
  const pieceURL = (t, c, set) => { const k = t + c + set; if (PCACHE[k]) return PCACHE[k]; const [fill, stroke, det, eye] = SETS[set][c];
    const sw = set === 'modern' ? 0 : 1.5;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${set === 'modern' ? .22 : 0}"/><stop offset="1" stop-color="#000" stop-opacity="${set === 'modern' ? .12 : 0}"/></linearGradient></defs><g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" style="filter:var(--chess-filter-piece)">${SHAPES[t].replace(/class="d"/g, `stroke="${det}" stroke-width="1.4"`).replace(/class="e"/g, `fill="${eye}" stroke="none"`)}</g><g fill="url(#g)" stroke="none">${SHAPES[t].replace(/<path class="d"[^>]*\/>/g, '').replace(/<circle class="e"[^>]*\/>/g, '')}</g></svg>`;
    return (PCACHE[k] = 'data:image/svg+xml,' + encodeURIComponent(svg)); };
  const PIECE_NL = { p: 'pion', n: 'paard', b: 'loper', r: 'toren', q: 'dame', k: 'koning' };
  const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

  /* ---------------- instellingen ---------------- */
  const THEMES = { indigo: ['#DDE1F0', '#7883B5', 'Indigo'], hout: ['#EED8B6', '#B48A62', 'Hout'], mos: ['#E6EBD8', '#8FA56B', 'Mos'], ijs: ['#DCEBF5', '#6F9CC0', 'IJs'], grijs: ['#E2E3E6', '#8E9198', 'Grijs'] };
  const ST = Object.assign({ theme: 'indigo', set: 'klassiek', sound: true, anim: true, coords: true, legal: true, name: '' }, ls.get('ps-inst', {}));
  const saveST = () => ls.set('ps-inst', ST);

  /* ---------------- geluid ---------------- */
  let AC = null;
  const beep = (type) => { if (!ST.sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime;
    const tone = (f, d, v, at = 0, wave = 'sine') => { const o = AC.createOscillator(), g = AC.createGain(); o.type = wave; o.frequency.value = f; g.gain.setValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + at + d); o.connect(g); g.connect(AC.destination); o.start(t + at); o.stop(t + at + d + .02); };
    const knock = (v, f) => { const b = AC.createBuffer(1, AC.sampleRate * .06, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4); const s = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); fl.type = 'lowpass'; fl.frequency.value = f; g.gain.value = v; s.buffer = b; s.connect(fl); fl.connect(g); g.connect(AC.destination); s.start(t); };
    if (type === 'move') knock(.5, 1800); else if (type === 'capture') { knock(.7, 900); tone(160, .08, .05); } else if (type === 'check') { knock(.5, 1800); tone(880, .12, .05, .02, 'triangle'); }
    else if (type === 'end') { tone(523, .25, .05); tone(659, .25, .05, .12); tone(784, .4, .05, .24); } else if (type === 'start') { tone(660, .12, .04); tone(880, .16, .04, .1); } else if (type === 'low') tone(1200, .05, .03, 0, 'square'); } catch (e) {} };

  /* ---------------- engine (Stockfish in een worker, met eenvoudige reserve-engine) ---------------- */
  const Engine = (() => {
    let w = null, ready = null, fallback = false, listener = null, queue = Promise.resolve();
    const start = () => { if (ready) return ready; ready = new Promise(res => { try {
        const src = `importScripts(${JSON.stringify(SF_URL)});`; w = new Worker(URL.createObjectURL(new Blob([src], { type: 'application/javascript' })));
        let ok = false; w.onmessage = e => { const l = String(e.data); if (l === 'uciok') { ok = true; w.postMessage('isready'); } else if (l === 'readyok' && ok && !ready.done) { ready.done = true; res(true); } if (listener) listener(l); };
        w.onerror = () => { fallback = true; res(false); }; w.postMessage('uci'); setTimeout(() => { if (!ready.done) { fallback = true; res(false); } }, 15000);
      } catch (e) { fallback = true; res(false); } }); return ready; };
    const run = (fen, opts) => queue = queue.then(async () => { await start(); if (fallback) return { best: simple(fen, opts.depth || 2), cp: 0 };
      return new Promise(res => { let cp = 0; listener = l => { const m = l.match(/score (cp|mate) (-?\d+)/); if (m) cp = m[1] === 'mate' ? (+m[2] > 0 ? 10000 : -10000) : +m[2];
          if (l.startsWith('bestmove')) { listener = null; res({ best: l.split(' ')[1], cp }); } };
        w.postMessage('setoption name Skill Level value ' + (opts.skill ?? 20)); w.postMessage('position fen ' + fen); w.postMessage(opts.movetime ? 'go movetime ' + opts.movetime : 'go depth ' + (opts.depth || 10)); }); });
    // reserve: kleine alfa-bèta op materiaal, voor als Stockfish niet laadt
    const simple = (fen, depth) => { const g = new Chess(fen); const ev = () => { let s = 0; for (const row of g.board()) for (const p of row) if (p) s += (p.color === 'w' ? 1 : -1) * VAL[p.type] * 100; return g.turn() === 'w' ? s : -s; };
      const nm = (d, a, b) => { if (g.isCheckmate()) return -99999; if (g.isDraw()) return 0; if (!d) return ev(); let best = -1e9; for (const m of g.moves({ verbose: true })) { g.move(m); const v = -nm(d - 1, -b, -a); g.undo(); if (v > best) best = v; if (v > a) a = v; if (a >= b) break; } return best; };
      let best = null, bv = -1e9; const ms = g.moves({ verbose: true }).sort(() => Math.random() - .5); for (const m of ms) { g.move(m); const v = -nm(Math.min(depth, 2), -1e9, 1e9); g.undo(); if (v > bv) { bv = v; best = m; } } return best ? best.from + best.to + (best.promotion || '') : null; };
    return { start, best: (fen, o) => run(fen, o), stop: () => { try { w && w.terminate(); } catch (e) {} w = null; ready = null; } };
  })();
  const BOTS = [
    { id: 'pim', name: 'Pim', lvl: 'Beginner', elo: '± 400', skill: 0, depth: 1, rnd: .45, col: '#F2B84B', hair: '#6B3E1E' },
    { id: 'noor', name: 'Noor', lvl: 'Makkelijk', elo: '± 800', skill: 3, depth: 3, rnd: .15, col: '#6FCF97', hair: '#2E2420' },
    { id: 'jasper', name: 'Jasper', lvl: 'Gemiddeld', elo: '± 1300', skill: 8, depth: 6, rnd: 0, col: '#56CCF2', hair: '#B5651D' },
    { id: 'elif', name: 'Elif', lvl: 'Moeilijk', elo: '± 1800', skill: 15, depth: 11, rnd: 0, col: '#BB6BD9', hair: '#1A1A1A' },
    { id: 'orion', name: 'Orion', lvl: 'Expert', elo: '2300+', skill: 20, movetime: 1500, rnd: 0, col: '#EB5757', hair: '#D9D9D9' }
  ];
  const avatar = (col, hair, initial) => `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="${col}"/>${hair ? `<circle cx="20" cy="22" r="10.5" fill="#F4D3B5"/><path d="M9.5 20c0-7 4.7-11 10.5-11s10.5 4 10.5 11c-2-3.5-5-5.6-10.5-5.6S11.5 16.5 9.5 20z" fill="${hair}"/><circle cx="16.3" cy="22.4" r="1.3" fill="#2B2B2B"/><circle cx="23.7" cy="22.4" r="1.3" fill="#2B2B2B"/><path d="M16.8 27c2 1.6 4.4 1.6 6.4 0" fill="none" stroke="#9B4A3A" stroke-width="1.4" stroke-linecap="round"/><path d="M8 40c1.5-6 6.3-9 12-9s10.5 3 12 9z" fill="rgba(255,255,255,.35)"/>` : `<text x="20" y="26" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" font-family="Inter,sans-serif">${esc((initial || '?')[0].toUpperCase())}</text>`}</svg>`;

  /* ---------------- tijd ---------------- */
  const TCS = [['geen', 'Zonder klok', null], ['1', '1 min', [60, 0]], ['3', '3 min', [180, 0]], ['5', '5 min', [300, 0]], ['10', '10 min', [600, 0]], ['15+10', '15 + 10', [900, 10]], ['eigen', 'Eigen', 'custom']];
  const fmt = ms => { if (ms == null) return '—'; ms = Math.max(0, ms); const s = ms / 1000; if (s < 20) return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}.${Math.floor((ms % 1000) / 100)}`; const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = Math.floor(s % 60); return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${m}:${String(r).padStart(2, '0')}`; };
  const tcLabel = tc => !tc ? 'Zonder klok' : `${tc[0] % 60 ? (tc[0] / 60).toFixed(1).replace('.', ',') : tc[0] / 60} min${tc[1] ? ' + ' + tc[1] + ' s' : ''}`;

  /* ---------------- Firebase (online) ---------------- */
  const Net = (() => {
    let p = null;
    const init = () => { if (p) return p; const cfg = window.BW_FIREBASE; if (!cfg || !cfg.apiKey) return (p = Promise.reject(new Error('geen config')));
      p = Promise.all([import(FB_URL + 'firebase-app.js'), import(FB_URL + 'firebase-auth.js'), import(FB_URL + 'firebase-database.js')]).then(async ([A, AU, D]) => {
        const app = A.getApps().find(x => x.name === 'paardensprong') || A.initializeApp(cfg, 'paardensprong');
        let auth; try { auth = window.SCHAAK_MEMORY_AUTH ? AU.initializeAuth(app, { persistence: AU.inMemoryPersistence }) : AU.getAuth(app); } catch (e) { auth = AU.getAuth(app); }
        if (!auth.currentUser) { await new Promise(r => { const un = AU.onAuthStateChanged(auth, u => { un(); r(u); }); }); }
        if (!auth.currentUser) await AU.signInAnonymously(auth);
        const db = D.getDatabase(app); let off = 0; D.onValue(D.ref(db, '.info/serverTimeOffset'), s => { off = s.val() || 0; });
        return { D, db, uid: auth.currentUser.uid, now: () => Date.now() + off, ref: path => D.ref(db, path) };
      }); return p; };
    return { init };
  })();

  /* ---------------- Lobby: wie is online, uitdagingen ----------------
     Gebruikt chess/queue/lobby/<uid> (aanwezigheid) en chess/queue/inv|ans/<uid> (uitdagingen, antwoorden). */
  const Lobby = (() => {
    let N = null, started = null, players = [], meRef = null, busy = false; const L = new Set(), H = [];
    const nameOf = () => (ST.name || '').trim() || ('Gast ' + (N ? N.uid.slice(0, 4).toUpperCase() : ''));
    const emit = () => L.forEach(f => { try { f(players); } catch (e) {} });
    const push = () => { if (!meRef) return; N.D.set(meRef, { name: nameOf(), r: ls.get('ps-r', 1200), busy, t: N.D.serverTimestamp() }).catch(() => {}); };
    const start = () => { if (started) return started; started = Net.init().then(n => { N = n; meRef = N.ref('chess/queue/lobby/' + N.uid); push(); N.D.onDisconnect(meRef).remove();
        N.D.onValue(N.ref('chess/players/' + N.uid + '/rating'), s => { if (s.val()) { ls.set('ps-r', Math.round(s.val())); push(); } });
        N.D.onValue(N.ref('chess/queue/lobby'), s => { const v = s.val() || {}; players = Object.entries(v).filter(([u]) => u !== N.uid).map(([uid, x]) => ({ uid, name: x.name || 'Gast', r: x.r || 1200, busy: !!x.busy })).sort((a, b) => a.busy - b.busy || a.name.localeCompare(b.name)); emit(); });
        N.D.onValue(N.ref('chess/queue/inv/' + N.uid), s => { const v = s.val(); if (!v || !v.gid || (v.t && N.now() - v.t > 120000)) return; const h = H[H.length - 1]; if (h) h(v); });
        return N; }).catch(e => { started = null; throw e; }); return started; };
    const challenge = async (to, tc, myCol) => { const n = await start(); const r = n.D.push(n.ref('chess/games')); const gid = r.key;
      await n.D.set(r, { status: 'waiting', invite: true, tc: tc || null, created: n.D.serverTimestamp(), [myCol]: { uid: n.uid, name: nameOf(), on: true }, host: n.uid, to: to.uid });
      await n.D.set(n.ref('chess/queue/inv/' + to.uid), { gid, from: n.uid, name: nameOf(), r: ls.get('ps-r', 1200), tc: tc || null, col: myCol === 'w' ? 'b' : 'w', t: n.D.serverTimestamp() });
      return gid; };
    const answer = async (inv, ok) => { const n = await start(); await n.D.remove(n.ref('chess/queue/inv/' + n.uid)).catch(() => {}); if (!ok) await n.D.set(n.ref('chess/queue/ans/' + inv.from), { gid: inv.gid, ok: false, name: nameOf(), t: n.D.serverTimestamp() }).catch(() => {}); };
    const cancel = async (gid, to) => { const n = await start(); n.D.runTransaction(n.ref('chess/games/' + gid), g => (g && g.status === 'waiting') ? null : g).catch(() => {}); if (to) n.D.get(n.ref('chess/queue/inv/' + to)).then(s => { const v = s.val(); if (v && v.gid === gid) n.D.remove(n.ref('chess/queue/inv/' + to)); }).catch(() => {}); };
    return { start, challenge, answer, cancel, nameOf: () => nameOf(), setBusy: b => { busy = b; push(); }, rename: () => push(), on: f => { L.add(f); f(players); return () => L.delete(f); },
      handle: f => { H.push(f); return () => { const i = H.lastIndexOf(f); if (i >= 0) H.splice(i, 1); }; }, net: () => N };
  })();

  /* ---------------- CSS ---------------- */
  /* stijl staat in css/chess.css (gelinkt in de pagina) */
  const ensureCSS = () => {};
  const ICON = {
    bot: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 17h5"/></svg>',
    friend: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M10 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 20c.8-3.2 3.6-5 7-5s6.2 1.8 7 5M17 8h4M19 6v4"/></svg>',
    online: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
    local: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M8 9l-2 2 2 2M16 9l2 2-2 2"/></svg>',
    knight: `<svg width="26" height="26" viewBox="0 0 45 45"><g fill="#fff">${SHAPES.n.replace(/<circle[^>]*\/>/, '').replace(/<path class="d"[^>]*\/>/, '')}</g></svg>`
  };

  /* ================= mount ================= */
  function mount(root, opts = {}) {
    ensureCSS();
    root.innerHTML = '<div class="ps" role="application" aria-label="Paardensprong schaken"></div>';
    const R = root.querySelector('.ps');
    let alive = true, timer = 0, G = null, unsub = [], netState = null, queueState = null;
    const applyST = () => { R.style.setProperty('--l', THEMES[ST.theme][0]); R.style.setProperty('--d', THEMES[ST.theme][1]); R.classList.toggle('noanim', !ST.anim); };
    applyST();
    const toast = (t, ms = 2600) => { const e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); e.textContent = t; R.appendChild(e); setTimeout(() => e.remove(), ms); };
    const clearSubs = () => { unsub.forEach(f => { try { f(); } catch (e) {} }); unsub = []; };
    const myName = () => (ST.name || '').trim() || 'Gast';

    /* ---------- startscherm ---------- */
    const recent = () => ls.get('ps-recent', []);
    const addRecent = r => { const a = recent(); a.unshift(r); ls.set('ps-recent', a.slice(0, 25)); };
    function home() {
      stopGame(); clearSubs(); Lobby.setBusy(false);
      const act = ls.get('ps-actief', null);
      const rc = recent();
      R.innerHTML = `<div class="home"><div>
        <div class="brand"><span class="lg">${ICON.knight}</span><div><h1>Paardensprong</h1><small>Daag iemand uit die nu ook online is</small></div></div>
        ${act ? `<div class="resume"><span>Je hebt nog een lopende partij.</span><button class="btn sm pri" data-resume>Hervatten</button><button class="btn sm ghost" data-forget>Vergeten</button></div>` : ''}
        <div class="box lobby"><h3>Nu online <span class="cnt" data-cnt></span></h3><div class="plist" data-pl><div class="wait"><span class="spin"></span><span>Verbinden…</span></div></div></div>
        <p class="lead small">Niemand online? <button class="lnk" data-m="friend">Maak een uitnodigingslink</button> en stuur die naar een vriend.</p>
      </div>
      <div class="side">
        <div class="box"><h3>Profiel</h3><input class="tx" data-name maxlength="20" placeholder="Jouw naam" value="${esc(ST.name)}" aria-label="Jouw naam"><div class="row" style="margin-top:var(--chess-size-6)"><span>Rating</span><b data-rating>${ls.get('ps-r', 1200)}</b></div><p class="empty" data-prof>Anderen zien deze naam in de lijst. Je profiel wordt bewaard in deze browser.</p></div>
        <div class="box"><h3>Recente partijen</h3>${rc.length ? `<div class="recent">${rc.map((r, i) => `<button data-r="${i}"><span class="res ${r.out}">${r.out === 'w' ? 'W' : r.out === 'l' ? 'V' : '½'}</span><span>${esc(r.white)} – ${esc(r.black)}</span><em>${esc(r.when)}</em></button>`).join('')}</div>` : '<p class="empty">Nog geen partijen gespeeld.</p>'}</div>
        <div class="box"><h3>Instellingen</h3>
          <div class="row"><span>Bord</span><div class="sws">${Object.entries(THEMES).map(([k, [a, b, n]]) => `<button class="sw${ST.theme === k ? ' on' : ''}" data-theme="${k}" style="--a:${a};--b:${b}" aria-label="Bordkleur ${n}" aria-pressed="${ST.theme === k}"></button>`).join('')}</div></div>
          <div class="row"><span>Stukken</span><div class="seg">${['klassiek', 'modern'].map(s => `<button class="chip${ST.set === s ? ' on' : ''}" data-set="${s}" aria-pressed="${ST.set === s}">${s[0].toUpperCase() + s.slice(1)}</button>`).join('')}</div></div>
          ${[['sound', 'Geluid'], ['anim', 'Animaties'], ['coords', 'Coördinaten'], ['legal', 'Mogelijke zetten tonen']].map(([k, l]) => `<div class="row"><span id="lb-${k}">${l}</span><button class="tg" role="switch" aria-labelledby="lb-${k}" aria-checked="${!!ST[k]}" data-tg="${k}"></button></div>`).join('')}
        </div>
      </div></div>`;
      R.querySelectorAll('[data-m]').forEach(b => b.onclick = () => setup(b.dataset.m));
      R.querySelectorAll('[data-theme]').forEach(b => b.onclick = () => { ST.theme = b.dataset.theme; saveST(); applyST(); home(); R.querySelector(`[data-theme="${ST.theme}"]`).focus(); });
      R.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { ST.set = b.dataset.set; saveST(); home(); });
      R.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => { const k = b.dataset.tg; ST[k] = !ST[k]; saveST(); applyST(); b.setAttribute('aria-checked', ST[k]); });
      let nt = 0; const nm = R.querySelector('[data-name]'); nm.oninput = () => { ST.name = nm.value.slice(0, 20); saveST(); clearTimeout(nt); nt = setTimeout(() => Lobby.rename(), 500); };
      R.querySelectorAll('[data-r]').forEach(b => b.onclick = () => review(rc[+b.dataset.r]));
      const rs = R.querySelector('[data-resume]'); if (rs) { rs.onclick = () => onlineGame(act.id); R.querySelector('[data-forget]').onclick = () => { ls.set('ps-actief', null); home(); }; }
      const pl = R.querySelector('[data-pl]'), cnt = R.querySelector('[data-cnt]');
      const drawList = ps => { if (!pl.isConnected) return; cnt.textContent = ps.length ? ps.length : '';
        pl.innerHTML = ps.length ? ps.map((x, i) => `<div class="pr"><span class="av">${avatar('#8C95FF', null, x.name)}</span><span class="nm"><b>${esc(x.name)}</b><small>${x.busy ? 'Speelt een partij' : 'Beschikbaar'} · ${x.r}</small></span><button class="btn sm ${x.busy ? 'ghost' : 'pri'}" data-ch="${i}"${x.busy ? ' disabled' : ''}>Daag uit</button></div>`).join('')
          : `<div class="nobody"><b>Er is nu niemand anders online</b><span>Zodra iemand je portfolio op een computer opent, verschijnt die hier.</span></div>`;
        pl.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => challengeDlg(ps[+b.dataset.ch])); };
      Lobby.start().then(() => { unsub.push(Lobby.on(drawList)); }).catch(() => { pl.innerHTML = '<p class="err">Online spelen is nu niet beschikbaar. Probeer het later opnieuw.</p>'; });
      Net.init().then(N => { const off = N.D.onValue(N.ref('chess/players/' + N.uid), s => { const v = s.val(); const el = R.querySelector('[data-rating]'); if (el && v && v.rating) el.textContent = Math.round(v.rating) + (v.played ? ` · ${v.played} partijen` : ''); }); unsub.push(off); }).catch(() => {});
    }

    /* ---------- iemand uitdagen ---------- */
    function challengeDlg(to) {
      const { d, close } = modal(`<h2>Daag ${esc(to.name)} uit</h2><p class="sub">${esc(to.name)} krijgt meteen een melding en kan aanvaarden of weigeren.</p>
        <div class="fld"><span class="lb">Jouw kleur</span>${colorPicker('r')}</div>
        <div class="fld"><span class="lb">Tijd</span>${tcPicker('5')}</div>
        <div data-out></div>
        <div class="acts"><button class="btn ghost" data-x>Annuleren</button><button class="btn pri" data-go>Stuur uitdaging</button></div>`);
      const getTc = bindTc(d), getCol = bindCol(d); let gid = null, offs = [];
      const stop = () => { offs.forEach(f => f()); offs = []; };
      d.querySelector('[data-x]').onclick = () => { stop(); if (gid) Lobby.cancel(gid, to.uid); close(); };
      d.querySelector('[data-go]').onclick = async () => { const go = d.querySelector('[data-go]'); go.disabled = true;
        try { gid = await Lobby.challenge(to, getTc(), getCol()); const N = Lobby.net();
          d.querySelector('[data-out]').innerHTML = `<div class="wait"><span class="spin"></span><span>Wachten op ${esc(to.name)}…</span></div>`; go.hidden = true;
          offs.push(N.D.onValue(N.ref('chess/games/' + gid + '/status'), s => { if (s.val() === 'active') { stop(); close(); onlineGame(gid); } }));
          offs.push(N.D.onValue(N.ref('chess/queue/ans/' + N.uid), s => { const v = s.val(); if (v && v.gid === gid && v.ok === false) { stop(); N.D.remove(N.ref('chess/queue/ans/' + N.uid)); Lobby.cancel(gid); gid = null; d.querySelector('[data-out]').innerHTML = `<p class="err">${esc(to.name)} heeft de uitdaging geweigerd.</p>`; go.hidden = false; go.disabled = false; go.textContent = 'Opnieuw uitdagen'; } }));
        } catch (e) { go.disabled = false; d.querySelector('[data-out]').innerHTML = '<p class="err">Uitdagen lukt nu niet. Probeer het later opnieuw.</p>'; } };
    }
    /* ---------- inkomende uitdaging (terwijl de app open is) ---------- */
    function incoming(inv) {
      const tl = inv.tc ? tcLabel(inv.tc) : 'Zonder klok';
      const { d, close } = modal(`<h2>${esc(inv.name)} daagt je uit</h2><p class="sub">${esc(tl)} · jij speelt met ${inv.col === 'w' ? 'wit' : 'zwart'} · rating ${inv.r || 1200}</p>
        <div class="acts"><button class="btn ghost" data-no>Weiger</button><button class="btn pri" data-yes autofocus>Aanvaard</button></div>`);
      d.querySelector('[data-no]').onclick = () => { Lobby.answer(inv, false); close(); };
      d.querySelector('[data-yes]').onclick = () => { Lobby.answer(inv, true); close(); onlineGame(inv.gid); };
    }

    /* ---------- dialogen om een partij te starten ---------- */
    const tcPicker = (sel = '5') => `<div class="seg" role="radiogroup" aria-label="Tijd">${TCS.map(([k, l]) => `<button class="chip${k === sel ? ' on' : ''}" role="radio" aria-checked="${k === sel}" data-tc="${k}">${l}</button>`).join('')}</div><div class="cust" hidden><input class="tx" type="number" min="1" max="180" value="7" aria-label="Minuten"><input class="tx" type="number" min="0" max="60" value="5" aria-label="Seconden per zet"><span class="empty" style="align-self:center">min · seconden per zet</span></div>`;
    const bindTc = (dlg) => { let k = dlg.querySelector('[data-tc].on').dataset.tc; const cust = dlg.querySelector('.cust');
      dlg.querySelectorAll('[data-tc]').forEach(b => b.onclick = () => { k = b.dataset.tc; dlg.querySelectorAll('[data-tc]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); cust.hidden = k !== 'eigen'; });
      return () => { if (k === 'eigen') { const [m, s] = cust.querySelectorAll('input'); const mm = Math.max(.5, Math.min(180, +m.value || 5)), ss = Math.max(0, Math.min(60, +s.value || 0)); return [Math.round(mm * 60), Math.round(ss)]; } const t = TCS.find(x => x[0] === k); return t[2]; }; };
    const colorPicker = (sel = 'w') => `<div class="seg" role="radiogroup" aria-label="Kleur">${[['w', 'Wit'], ['r', 'Willekeurig'], ['b', 'Zwart']].map(([k, l]) => `<button class="chip${k === sel ? ' on' : ''}" role="radio" aria-checked="${k === sel}" data-col="${k}">${l}</button>`).join('')}</div>`;
    const bindCol = dlg => { let c = dlg.querySelector('[data-col].on').dataset.col; dlg.querySelectorAll('[data-col]').forEach(b => b.onclick = () => { c = b.dataset.col; dlg.querySelectorAll('[data-col]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); }); return () => c === 'r' ? (Math.random() < .5 ? 'w' : 'b') : c; };
    function modal(html) { const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="dlg" role="dialog" aria-modal="true">${html}</div>`; R.appendChild(m);
      const close = () => { m.remove(); }; m.addEventListener('pointerdown', e => { if (e.target === m) close(); }); m.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
      setTimeout(() => { const f = m.querySelector('[autofocus]') || m.querySelector('button.pri') || m.querySelector('button,input'); f && f.focus(); }, 30); return { m, d: m.querySelector('.dlg'), close }; }
    function setup(mode) {
      if (false) {
        let bot = ls.get('ps-bot', 'jasper');
        const { d, close } = modal(`<h2>Speel tegen een bot</h2><p class="sub">Botpartijen tellen niet mee voor je online rating.</p>
          <div class="fld"><span class="lb">Tegenstander</span><div class="bots" role="radiogroup">${BOTS.map(b => `<button class="bot${b.id === bot ? ' on' : ''}" role="radio" aria-checked="${b.id === bot}" data-bot="${b.id}">${avatar(b.col, b.hair)}<b>${b.name}</b><span>${b.lvl}<br>${b.elo}</span></button>`).join('')}</div></div>
          <div class="fld"><span class="lb">Jouw kleur</span>${colorPicker('w')}</div>
          <div class="fld"><span class="lb">Tijd</span>${tcPicker('geen')}</div>
          <div class="fld"><span class="lb">Hulp</span>${[['hints', 'Hints toestaan'], ['undo', 'Zet terugnemen toestaan']].map(([k, l]) => `<div class="row"><span id="h-${k}">${l}</span><button class="tg" role="switch" aria-labelledby="h-${k}" aria-checked="true" data-help="${k}"></button></div>`).join('')}</div>
          <div class="acts"><button class="btn ghost" data-x>Annuleren</button><button class="btn pri" data-go>Start partij</button></div>`);
        d.querySelectorAll('[data-bot]').forEach(b => b.onclick = () => { bot = b.dataset.bot; ls.set('ps-bot', bot); d.querySelectorAll('[data-bot]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); });
        d.querySelectorAll('[data-help]').forEach(b => b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'));
        const getTc = bindTc(d), getCol = bindCol(d);
        d.querySelector('[data-x]').onclick = close;
        d.querySelector('[data-go]').onclick = () => { const help = {}; d.querySelectorAll('[data-help]').forEach(b => help[b.dataset.help] = b.getAttribute('aria-checked') === 'true'); const b = BOTS.find(x => x.id === bot), me = getCol(), tc = getTc(); close();
          localGame({ mode: 'bot', bot: b, me, tc, help, white: me === 'w' ? myName() : b.name, black: me === 'b' ? myName() : b.name }); };
      } else if (mode === 'local') {
        const { d, close } = modal(`<h2>Op hetzelfde apparaat</h2><p class="sub">Twee spelers, één scherm. Werkt zonder internet.</p>
          <div class="fld"><label for="ln-w">Naam wit</label><input class="tx" id="ln-w" maxlength="20" value="${esc(ST.name || 'Speler 1')}"></div>
          <div class="fld"><label for="ln-b">Naam zwart</label><input class="tx" id="ln-b" maxlength="20" value="Speler 2"></div>
          <div class="fld"><span class="lb">Tijd</span>${tcPicker('geen')}</div>
          <div class="fld"><div class="row"><span id="h-flip">Bord draaien na elke zet</span><button class="tg" role="switch" aria-labelledby="h-flip" aria-checked="false" data-flip></button></div></div>
          <div class="acts"><button class="btn ghost" data-x>Annuleren</button><button class="btn pri" data-go>Start partij</button></div>`);
        const fl = d.querySelector('[data-flip]'); fl.onclick = () => fl.setAttribute('aria-checked', fl.getAttribute('aria-checked') !== 'true');
        const getTc = bindTc(d); d.querySelector('[data-x]').onclick = close;
        d.querySelector('[data-go]').onclick = () => { const w = d.querySelector('#ln-w').value.trim() || 'Wit', b = d.querySelector('#ln-b').value.trim() || 'Zwart', tc = getTc(), flip = fl.getAttribute('aria-checked') === 'true'; close(); localGame({ mode: 'local', tc, white: w, black: b, autoflip: flip }); };
      } else if (mode === 'friend') {
        const { d, close } = modal(`<h2>Speel met een vriend</h2><p class="sub">Je krijgt een link die één tegenstander kan gebruiken. Geen account nodig.</p>
          <div class="fld"><label for="fn">Jouw naam</label><input class="tx" id="fn" maxlength="20" value="${esc(ST.name)}" placeholder="Gast"></div>
          <div class="fld"><span class="lb">Jouw kleur</span>${colorPicker('r')}</div>
          <div class="fld"><span class="lb">Tijd</span>${tcPicker('10')}</div>
          <div data-out></div>
          <div class="acts"><button class="btn ghost" data-x>Annuleren</button><button class="btn pri" data-go>Maak uitnodiging</button></div>`);
        const getTc = bindTc(d), getCol = bindCol(d); let gid = null, off = null;
        const cancel = () => { if (off) off(); if (gid) Net.init().then(N => N.D.runTransaction(N.ref('chess/games/' + gid), g => (g && g.status === 'waiting') ? null : g)).catch(() => {}); close(); };
        d.querySelector('[data-x]').onclick = cancel;
        d.querySelector('[data-go]').onclick = async () => { const go = d.querySelector('[data-go]'); go.disabled = true; ST.name = d.querySelector('#fn').value.trim().slice(0, 20); saveST();
          try { const N = await Net.init(); const col = getCol(), tc = getTc(); const r = N.D.push(N.ref('chess/games')); gid = r.key;
            const seat = { uid: N.uid, name: myName(), on: true };
            await N.D.set(r, { status: 'waiting', invite: true, tc: tc || null, created: N.D.serverTimestamp(), [col]: seat, host: N.uid });
            const url = location.origin + location.pathname + '#schaak=' + gid;
            d.querySelector('[data-out]').innerHTML = `<div class="fld"><span class="lb">Uitnodigingslink</span><div class="link"><input class="tx" readonly value="${esc(url)}" aria-label="Uitnodigingslink"><button class="btn" data-copy>Kopieer</button></div></div><div class="wait"><span class="spin"></span><span>Wachten tot je vriend de link opent…</span></div>`;
            d.querySelector('[data-copy]').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(url).then(() => toast('Link gekopieerd'), () => d.querySelector('.link input').select()); };
            go.hidden = true;
            off = N.D.onValue(N.ref('chess/games/' + gid + '/status'), s => { if (s.val() === 'active') { off(); off = null; close(); onlineGame(gid); } });
          } catch (e) { go.disabled = false; d.querySelector('[data-out]').innerHTML = '<p class="err">Online spelen is nu niet beschikbaar. Probeer het later opnieuw.</p>'; } };
      } else if (false) {
        const { d, close } = modal(`<h2>Speel online</h2><p class="sub">We zoeken iemand met dezelfde tijdinstelling, bij voorkeur met een vergelijkbare rating. Er worden geen bots ingezet.</p>
          <div class="fld"><label for="on">Jouw naam</label><input class="tx" id="on" maxlength="20" value="${esc(ST.name)}" placeholder="Gast"></div>
          <div class="fld"><span class="lb">Tijd</span>${tcPicker('5')}</div>
          <div data-out></div>
          <div class="acts"><button class="btn ghost" data-x>Annuleren</button><button class="btn pri" data-go>Zoek tegenstander</button></div>`);
        const getTc = bindTc(d); let stop = null;
        d.querySelector('[data-x]').onclick = () => { if (stop) stop(); close(); };
        d.querySelector('[data-go]').onclick = async () => { const go = d.querySelector('[data-go]'); go.disabled = true; ST.name = d.querySelector('#on').value.trim().slice(0, 20); saveST();
          const out = d.querySelector('[data-out]'); out.innerHTML = '<div class="wait"><span class="spin"></span><span data-w>Zoeken naar een tegenstander…</span></div>';
          const t0 = Date.now(); const iv = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000), w = out.querySelector('[data-w]'); if (w) w.textContent = s < 25 ? `Zoeken naar een tegenstander… ${s}s` : `Nog niemand gevonden (${s}s). Er speelt nu misschien niemand met deze tijd; blijf wachten of nodig een vriend uit.`; }, 1000);
          try { stop = await findMatch(getTc(), gid => { clearInterval(iv); close(); onlineGame(gid); }); const s0 = stop; stop = () => { clearInterval(iv); s0(); }; }
          catch (e) { clearInterval(iv); go.disabled = false; out.innerHTML = '<p class="err">Online spelen is nu niet beschikbaar. Probeer het later opnieuw.</p>'; } };
      }
    }

    /* ---------- wachtrij ---------- */
    async function findMatch(tc, onGame) {
      const N = await Net.init(), key = tc ? `${tc[0]}_${tc[1]}` : 'geen', qref = N.ref('chess/queue/' + key), me = N.ref('chess/queue/' + key + '/' + N.uid);
      const pr = (await N.D.get(N.ref('chess/players/' + N.uid))).val(), myRating = pr && pr.rating || 1200;
      let done = false, offMine = null;
      const stop = () => { done = true; if (offMine) offMine(); N.D.remove(me).catch(() => {}); };
      const snap = (await N.D.get(qref)).val() || {}; const now = N.now();
      const cands = Object.entries(snap).filter(([u, v]) => u !== N.uid && v && !v.match && now - (v.t || 0) < 90000).sort((a, b) => Math.abs((a[1].r || 1200) - myRating) - Math.abs((b[1].r || 1200) - myRating));
      for (const [u, v] of cands) {
        if (done) return stop;
        const g = N.D.push(N.ref('chess/games')), iw = Math.random() < .5, mine = { uid: N.uid, name: myName(), on: true, r: myRating }, theirs = { uid: u, name: v.name || 'Gast', on: false, r: v.r || 1200 };
        const res = await N.D.runTransaction(N.ref('chess/queue/' + key + '/' + u), cur => { if (cur === null) return null; if (cur.match) return; cur.match = g.key; return cur; });
        if (res.committed && res.snapshot.val() && res.snapshot.val().match === g.key) {
          const ts = N.now(); await N.D.set(g, { status: 'active', rated: true, tc: tc || null, created: N.D.serverTimestamp(), w: iw ? mine : theirs, b: iw ? theirs : mine, startAt: ts, lastAt: ts, wt: tc ? tc[0] * 1000 : null, bt: tc ? tc[0] * 1000 : null });
          onGame(g.key); return () => {}; }
      }
      await N.D.set(me, { name: myName(), r: myRating, t: N.D.serverTimestamp() }); N.D.onDisconnect(me).remove();
      offMine = N.D.onValue(me, s => { const v = s.val(); if (v && v.match && !done) { done = true; offMine(); N.D.remove(me).catch(() => {}); setTimeout(() => onGame(v.match), 400); } });
      return stop;
    }

    /* ---------- partijscherm (gedeeld door alle modi) ---------- */
    function stopGame() { clearInterval(timer); timer = 0; if (G && G.cleanup) G.cleanup(); G = null; }
    const resultText = res => { if (!res) return ''; const who = res.winner === 'w' ? 'Wit wint' : res.winner === 'b' ? 'Zwart wint' : 'Remise'; return who; };
    const REASON = { mat: 'door schaakmat', pat: 'pat: geen geldige zet, maar geen schaak', materiaal: 'onvoldoende materiaal om mat te zetten', herhaling3: 'driemaal dezelfde stelling (geclaimd)', herhaling5: 'vijfmaal dezelfde stelling', vijftig: 'vijftig zetten zonder slag of pionzet (geclaimd)', zeventig: 'vijfenzeventig zetten zonder slag of pionzet', opgave: 'door opgave', tijd: 'door tijdsoverschrijding', tijdremise: 'tijd op, maar de tegenstander kan geen mat meer zetten', akkoord: 'remise in onderling akkoord', weg: 'tegenstander heeft de partij verlaten' };
    const posKey = fen => fen.split(' ').slice(0, 4).join(' ');
    const canMate = (ch, color) => { // heeft 'color' nog materiaal waarmee mat in principe mogelijk is?
      const ps = []; for (const row of ch.board()) for (const p of row) if (p && p.color === color && p.type !== 'k') ps.push(p.type);
      if (!ps.length) return false; if (ps.some(t => t === 'p' || t === 'r' || t === 'q')) return true; return ps.length >= 2; };
    // automatische einden en claimbare remises op basis van de stand
    function judge(ch, keys) {
      if (ch.isCheckmate()) return { winner: ch.turn() === 'w' ? 'b' : 'w', reason: 'mat' };
      if (ch.isStalemate()) return { winner: null, reason: 'pat' };
      if (ch.isInsufficientMaterial()) return { winner: null, reason: 'materiaal' };
      const k = posKey(ch.fen()), n = keys.filter(x => x === k).length; if (n >= 5) return { winner: null, reason: 'herhaling5' };
      if (+ch.fen().split(' ')[4] >= 150) return { winner: null, reason: 'zeventig' };
      return null;
    }
    const claimable = (ch, keys) => { const k = posKey(ch.fen()); if (keys.filter(x => x === k).length >= 3) return 'herhaling3'; if (ch.isDrawByFiftyMoves()) return 'vijftig'; return null; };

    // G: { mode, ch, uci:[], keys:[], white, black, me (kleur of null), tc, clock:{w,b}, turnStart, result, flip, view, ... }
    const MKC = { o: { ar: 'rgba(255,170,0,.82)', sq: 'rgba(235,97,80,.8)' }, g: { ar: 'rgba(159,207,63,.85)', sq: 'rgba(159,207,63,.75)' }, b: { ar: 'rgba(72,193,249,.85)', sq: 'rgba(72,193,249,.7)' }, r: { ar: 'rgba(248,85,63,.85)', sq: 'rgba(248,85,63,.8)' } };
    let MK = { sq: {}, ar: {}, len: '', keep: false };
    function gameUI() {
      MK = { sq: {}, ar: {}, len: '', keep: false };
      R.innerHTML = `<div class="game"><div class="bcol"><div class="pbar" data-bar="top"></div><div class="bwrap"><div class="board" role="grid" aria-label="Schaakbord"></div><svg class="arrow" viewBox="0 0 8 8" preserveAspectRatio="none"></svg><svg class="annot" viewBox="0 0 8 8" preserveAspectRatio="none" aria-hidden="true"></svg></div><div class="pbar" data-bar="bot"></div></div>
        <div class="panel"><div class="phead"></div><div class="status" role="status" aria-live="polite"></div><div data-banner></div><div class="moves" aria-label="Zetten"></div>
        <div class="nav"><button class="btn" data-nav="first" aria-label="Naar de beginstelling">⏮</button><button class="btn" data-nav="prev" aria-label="Vorige zet">◀</button><button class="btn" data-nav="next" aria-label="Volgende zet">▶</button><button class="btn" data-nav="last" aria-label="Naar de laatste zet">⏭</button></div>
        <div class="acts2" data-acts></div></div></div><div class="sr-only" aria-live="assertive" data-say></div>`;
      const board = R.querySelector('.board'), wrap = R.querySelector('.bwrap'), col = R.querySelector('.bcol');
      const size = () => { const r = col.getBoundingClientRect(), k = r.width / col.offsetWidth || 1, h = col.offsetHeight - 2 * 42 - 2 * 8 - 4, w = col.offsetWidth; const s = Math.max(160, Math.floor(Math.min(h, w) / 8) * 8); wrap.style.width = wrap.style.height = s + 'px'; col.style.setProperty('--bs', s + 'px'); };
      const ro = new ResizeObserver(() => { size(); }); ro.observe(col); size();
      G.cleanup = () => { ro.disconnect(); };
      // bordinteractie: klikken, slepen en toetsenbord
      let sel = null, drag = null;
      const sqName = (f, r) => 'abcdefgh'[f] + (r + 1);
      const viewCh = () => { if (G.view == null || G.view === G.uci.length) return G.ch; const c = new Chess(G.startFen); for (let i = 0; i < G.view; i++) c.move(uciObj(G.uci[i])); return c; };
      const canMove = () => !G.result && G.view == null && (G.me == null ? true : G.ch.turn() === G.me) && !G.busy && !G.waiting && !G.spectate;
      const legalFrom = sq => G.ch.moves({ square: sq, verbose: true });
      G.render = () => {
        const ch = viewCh(), flip = G.flip, last = G.view == null ? G.uci[G.uci.length - 1] : G.uci[G.view - 1];
        const lf = last && last.slice(0, 2), lt = last && last.slice(2, 4), inChk = ch.inCheck() ? ch.turn() : null;
        const targets = sel && ST.legal ? legalFrom(sel) : [];
        let h = '';
        for (let ri = 0; ri < 8; ri++) for (let fi = 0; fi < 8; fi++) {
          const f = flip ? 7 - fi : fi, r = flip ? ri : 7 - ri, n = sqName(f, r), p = ch.get(n), dk = (f + r) % 2 === 0;
          const t = targets.find(m => m.to === n), isK = p && p.type === 'k' && p.color === inChk;
          const cls = ['sq', dk ? 'dk' : '', n === lf || n === lt ? 'last' : '', n === sel ? 'sel' : '', isK ? 'chk' : '', G.hint && (n === G.hint.slice(0, 2) || n === G.hint.slice(2, 4)) ? 'hint' : ''].filter(Boolean).join(' ');
          const label = `${n}${p ? ', ' + (p.color === 'w' ? 'witte ' : 'zwarte ') + PIECE_NL[p.type] : ', leeg'}${t ? ', mogelijke zet' : ''}`;
          h += `<button class="${cls}" data-sq="${n}" role="gridcell" aria-label="${label}" tabindex="${n === (G.focus || 'e2') ? 0 : -1}">${MK.sq[n] ? `<span class="mk" style="background:${MKC[MK.sq[n]].sq}"></span>` : ''}${p ? `<span class="pc" data-pc="${n}" style="background-image:url('${pieceURL(p.type, p.color, ST.set)}')"></span>` : ''}${t ? `<span class="mv${t.captured || t.flags.includes('e') ? ' cap' : ''}"></span>` : ''}${ST.coords && ri === 7 ? `<span class="co f">${n[0]}</span>` : ''}${ST.coords && fi === 0 ? `<span class="co r">${n[1]}</span>` : ''}</button>`;
        }
        board.innerHTML = h;
        if (MK.len !== G.uci.length + ':' + G.view) { MK.len = G.uci.length + ':' + G.view; if (MK.keep) MK.keep = false; else { MK.sq = {}; MK.ar = {}; } }
        drawAnnot();
        // pijl voor hints
        const svg = R.querySelector('.arrow'); svg.innerHTML = '';
        if (G.hint) { const c = s => { const f = s.charCodeAt(0) - 97, r = +s[1] - 1; return [(flip ? 7 - f : f) + .5, (flip ? r : 7 - r) + .5]; }; const [x1, y1] = c(G.hint.slice(0, 2)), [x2, y2] = c(G.hint.slice(2, 4)), a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1) - .3, ex = x1 + Math.cos(a) * L, ey = y1 + Math.sin(a) * L;
          svg.innerHTML = `<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="rgba(91,214,154,.85)" stroke-width=".16" stroke-linecap="round"/><polygon points="${x2},${y2} ${ex + Math.cos(a + 1.9) * .32},${ey + Math.sin(a + 1.9) * .32} ${ex + Math.cos(a - 1.9) * .32},${ey + Math.sin(a - 1.9) * .32}" fill="rgba(91,214,154,.9)"/>`; }
        renderSide();
      };
      /* eigen pijlen en markeringen (rechtsklik), zoals op chess.com */
      const pos = s => { const f = s.charCodeAt(0) - 97, r = +s[1] - 1; return [(G.flip ? 7 - f : f) + .5, (G.flip ? r : 7 - r) + .5]; };
      const arrowSVG = (from, to, color) => { const [x1, y1] = pos(from), [x2, y2] = pos(to); const dx = x2 - x1, dy = y2 - y1; const knight = (Math.abs(dx) === 1 && Math.abs(dy) === 2) || (Math.abs(dx) === 2 && Math.abs(dy) === 1);
        const pts = knight ? (Math.abs(dy) > Math.abs(dx) ? [[x1, y1], [x1, y2], [x2, y2]] : [[x1, y1], [x2, y1], [x2, y2]]) : [[x1, y1], [x2, y2]];
        const [ax, ay] = pts[pts.length - 2], a = Math.atan2(y2 - ay, x2 - ax), hl = .42, hw = .26, bx = x2 - Math.cos(a) * hl, by = y2 - Math.sin(a) * hl;
        const st = pts.map((p, i) => i === 0 ? [p[0] + Math.cos(Math.atan2(pts[1][1] - p[1], pts[1][0] - p[0])) * .28, p[1] + Math.sin(Math.atan2(pts[1][1] - p[1], pts[1][0] - p[0])) * .28] : i === pts.length - 1 ? [bx, by] : p);
        return `<polyline points="${st.map(p => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width=".2" stroke-linejoin="miter"/><polygon points="${x2},${y2} ${bx + Math.cos(a + Math.PI / 2) * hw},${by + Math.sin(a + Math.PI / 2) * hw} ${bx - Math.cos(a + Math.PI / 2) * hw},${by - Math.sin(a + Math.PI / 2) * hw}" fill="${color}"/>`; };
      const drawAnnot = () => { const sv = R.querySelector('.annot'); if (!sv) return; sv.innerHTML = Object.entries(MK.ar).map(([k, c]) => arrowSVG(k.slice(0, 2), k.slice(2, 4), MKC[c].ar)).join('') + (rdrag && rdrag.to && rdrag.to !== rdrag.from ? arrowSVG(rdrag.from, rdrag.to, MKC[rdrag.c].ar) : ''); };
      let rdrag = null;
      const sqAt = (x, y) => { const r = board.getBoundingClientRect(); if (x < r.left || y < r.top || x >= r.right || y >= r.bottom) return null; const fi = Math.floor((x - r.left) / r.width * 8), ri = Math.floor((y - r.top) / r.height * 8); const f = G.flip ? 7 - fi : fi, rr = G.flip ? ri : 7 - ri; return sqName(f, rr); };
      const mkColor = e => e.shiftKey ? 'g' : e.altKey ? 'b' : (e.ctrlKey || e.metaKey) ? 'r' : 'o';
      wrap.addEventListener('contextmenu', e => e.preventDefault());
      board.addEventListener('pointerdown', e => { if (e.button === 2) { const n = sqAt(e.clientX, e.clientY); if (!n) return; e.preventDefault(); rdrag = { from: n, to: n, c: mkColor(e) }; board.setPointerCapture(e.pointerId); }
        else if (e.button === 0 && (Object.keys(MK.sq).length || Object.keys(MK.ar).length)) { MK.sq = {}; MK.ar = {}; G.render(); } }, true);
      board.addEventListener('pointermove', e => { if (!rdrag) return; const n = sqAt(e.clientX, e.clientY); if (n && n !== rdrag.to) { rdrag.to = n; drawAnnot(); } });
      board.addEventListener('pointerup', e => { if (!rdrag || e.button !== 2) return; const d = rdrag; rdrag = null; const n = sqAt(e.clientX, e.clientY) || d.to;
        if (n === d.from) { if (MK.sq[n] === d.c) delete MK.sq[n]; else MK.sq[n] = d.c; } else { const k = d.from + n; if (MK.ar[k] === d.c) delete MK.ar[k]; else MK.ar[k] = d.c; }
        MK.keep = true; MK.len = ''; G.render(); });
      const animate = (from, to) => { if (!ST.anim) return; const a = board.querySelector(`[data-sq="${from}"]`), b = board.querySelector(`[data-sq="${to}"] .pc`); if (!a || !b) return; const ra = a.getBoundingClientRect(), rb = b.parentElement.getBoundingClientRect(), k = rb.width / b.parentElement.offsetWidth || 1;
        b.style.transform = `translate(${(ra.left - rb.left) / k}px,${(ra.top - rb.top) / k}px)`; b.getBoundingClientRect(); b.classList.add('anim'); b.style.transform = ''; setTimeout(() => b.classList.remove('anim'), 220); };
      G.animate = animate;
      const tryMove = (from, to) => {
        const ms = legalFrom(from).filter(m => m.to === to); if (!ms.length) return false;
        if (ms.some(m => m.promotion)) { promo(from, to); return true; }
        G.play(from + to); return true; };
      const promo = (from, to) => { const c = G.ch.turn(), sq = board.querySelector(`[data-sq="${to}"]`), r = sq.getBoundingClientRect(), br = wrap.getBoundingClientRect(), k = br.width / wrap.offsetWidth || 1, w = sq.offsetWidth;
        const box = document.createElement('div'); box.className = 'promo'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Kies een stuk voor de promotie');
        const top = (r.top - br.top) / k, fromTop = top < wrap.offsetHeight / 2;
        box.style.left = (r.left - br.left) / k + 'px'; box.style.width = w + 'px'; box.style[fromTop ? 'top' : 'bottom'] = (fromTop ? top : wrap.offsetHeight - top - w) + 'px'; if (!fromTop) box.style.flexDirection = 'column-reverse';
        box.innerHTML = ['q', 'r', 'b', 'n'].map(t => `<button style="height:${w}px;background-image:url('${pieceURL(t, c, ST.set)}')" data-p="${t}" aria-label="${PIECE_NL[t]}"></button>`).join('');
        wrap.appendChild(box); box.querySelector('button').focus();
        const done = t => { box.remove(); document.removeEventListener('pointerdown', out, true); if (t) G.play(from + to + t); else { sel = null; G.render(); } };
        const out = e => { if (!box.contains(e.target)) done(null); }; setTimeout(() => document.addEventListener('pointerdown', out, true), 0);
        box.addEventListener('click', e => { const b = e.target.closest('button'); if (b) done(b.dataset.p); }); box.addEventListener('keydown', e => { if (e.key === 'Escape') done(null); }); };
      const clickSq = n => {
        if (!canMove()) { if (G.view != null) { G.view = null; G.render(); } return; }
        const p = G.ch.get(n);
        if (sel && sel !== n && tryMove(sel, n)) { sel = null; return; }
        if (p && p.color === G.ch.turn()) { sel = sel === n ? null : n; G.hint = null; } else sel = null;
        G.focus = n; G.render(); const el = board.querySelector(`[data-sq="${n}"]`); el && el.focus({ preventScroll: true }); };
      board.addEventListener('pointerdown', e => {
        const sq = e.target.closest('.sq'); if (!sq || e.button !== 0) return; const n = sq.dataset.sq, pc = sq.querySelector('.pc'), p = G.ch.get(n);
        if (!pc || !canMove() || !p || p.color !== G.ch.turn()) { clickSq(n); return; }
        if (sel !== n) { sel = n; G.hint = null; G.render(); }
        const pc2 = board.querySelector(`[data-pc="${n}"]`), br = board.getBoundingClientRect(), k = br.width / board.offsetWidth || 1, r0 = pc2.getBoundingClientRect();
        drag = { n, el: pc2, sx: e.clientX, sy: e.clientY, moved: false, cx: r0.left + r0.width / 2, cy: r0.top + r0.height / 2, k };
        board.setPointerCapture(e.pointerId); e.preventDefault(); });
      board.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy; if (!drag.moved && Math.hypot(dx, dy) < 4) return; drag.moved = true; drag.el.classList.add('drag');
        drag.el.style.transform = `translate(${(e.clientX - drag.cx) / drag.k}px,${(e.clientY - drag.cy) / drag.k}px)`; });
      board.addEventListener('pointerup', e => { if (!drag) return; const d = drag; drag = null;
        if (!d.moved) return;
        d.el.style.visibility = 'hidden'; const under = document.elementFromPoint(e.clientX, e.clientY); d.el.style.visibility = ''; const tq = under && under.closest('.sq');
        const prevAnim = ST.anim; if (tq && tq.dataset.sq !== d.n) { ST.anim = false; const ok = tryMove(d.n, tq.dataset.sq); ST.anim = prevAnim; if (ok) { sel = null; return; } }
        d.el.classList.remove('drag'); d.el.style.transform = ''; });
      board.addEventListener('keydown', e => {
        const sq = e.target.closest('.sq'); if (!sq) return; let n = sq.dataset.sq, f = n.charCodeAt(0) - 97, r = +n[1] - 1; const dir = G.flip ? -1 : 1;
        if (e.key === 'ArrowUp') r += dir; else if (e.key === 'ArrowDown') r -= dir; else if (e.key === 'ArrowLeft') f -= dir; else if (e.key === 'ArrowRight') f += dir;
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clickSq(n); return; } else if (e.key === 'Escape') { sel = null; G.render(); return; } else return;
        e.preventDefault(); f = Math.max(0, Math.min(7, f)); r = Math.max(0, Math.min(7, r)); G.focus = sqName(f, r); board.querySelectorAll('.sq').forEach(b => b.tabIndex = -1); const nb = board.querySelector(`[data-sq="${G.focus}"]`); nb.tabIndex = 0; nb.focus({ preventScroll: true }); });
      // navigatie door de partij
      R.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => nav(b.dataset.nav));
      R.addEventListener('keydown', e => { if (e.target.closest('input,.board')) return; if (e.key === 'ArrowLeft') { nav('prev'); e.preventDefault(); } else if (e.key === 'ArrowRight') { nav('next'); e.preventDefault(); } });
      R.querySelector('.moves').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i + 1; G.view = i === G.uci.length ? null : i; sel = null; G.render(); });
      G.clearSel = () => { sel = null; };
    }
    const nav = k => { if (!G) return; const n = G.uci.length; let v = G.view == null ? n : G.view; v = k === 'first' ? 0 : k === 'prev' ? Math.max(0, v - 1) : k === 'next' ? Math.min(n, v + 1) : n; G.view = v === n ? null : v; G.clearSel && G.clearSel(); G.render(); };
    const uciObj = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    const captured = (ch) => { const start = { p: 8, n: 2, b: 2, r: 2, q: 1 }, have = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } }; for (const row of ch.board()) for (const p of row) if (p && p.type !== 'k') have[p.color][p.type]++;
      const lost = c => Object.keys(start).flatMap(t => Array(Math.max(0, start[t] - have[c][t])).fill(t)); const mat = c => Object.keys(start).reduce((a, t) => a + have[c][t] * VAL[t], 0); return { w: lost('b'), b: lost('w'), diff: mat('w') - mat('b') }; };
    function renderSide() {
      const ch = G.ch, cap = captured(G.view == null ? ch : (() => { const c = new Chess(G.startFen); for (let i = 0; i < G.view; i++) c.move(uciObj(G.uci[i])); return c; })());
      const bar = (c) => { const p = c === 'w' ? G.white : G.black, on = G.online ? G.presence && G.presence[c] : null;
        const clk = G.tc ? G.clockOf(c) : null, active = !G.result && G.tc && ch.turn() === c && G.started;
        return `<span class="av">${p.avatar || avatar(c === 'w' ? '#E9EAF0' : '#3A3E52', null, p.name)}</span><span class="nm"><b>${esc(p.name)}${p.rating ? ` <small style="color:var(--mu);font-weight:500">(${Math.round(p.rating)})</small>` : ''}${G.online ? `<i class="dot${on ? '' : ' off'}" title="${on ? 'online' : 'offline'}"></i>` : ''}</b><span class="cap">${cap[c].map(t => `<i style="background-image:url('${pieceURL(t, c === 'w' ? 'b' : 'w', ST.set)}')"></i>`).join('')}${(c === 'w' ? cap.diff : -cap.diff) > 0 ? `<em>+${c === 'w' ? cap.diff : -cap.diff}</em>` : ''}</span></span><span class="clk${active ? ' on' : ''}${clk != null && clk < 20000 ? ' low' : ''}${G.tc ? '' : ' none'}" data-clk="${c}" aria-label="Klok ${c === 'w' ? 'wit' : 'zwart'}">${fmt(clk)}</span>`; };
      const topC = G.flip ? 'w' : 'b'; R.querySelector('[data-bar="top"]').innerHTML = bar(topC); R.querySelector('[data-bar="bot"]').innerHTML = bar(topC === 'w' ? 'b' : 'w');
      const sans = G.sans; let mv = ''; for (let i = 0; i < sans.length; i += 2) mv += `<div class="mr"><span class="n">${i / 2 + 1}.</span>${[i, i + 1].map(j => sans[j] ? `<button data-i="${j}" class="${(G.view == null ? sans.length - 1 : G.view - 1) === j ? 'cur' : ''}">${esc(sans[j])}</button>` : '<span></span>').join('')}</div>`;
      const ml = R.querySelector('.moves'); ml.innerHTML = mv || '<p class="empty mvempty">Nog geen zetten. Tip: met rechtsklik teken je pijlen en markeer je velden.</p>'; const cur = ml.querySelector('.cur'); if (cur && G.view == null) ml.scrollTop = ml.scrollHeight;
      const turn = ch.turn(), st = R.querySelector('.status');
      st.innerHTML = G.result ? `<b>${resultText(G.result)}</b><span style="color:var(--mu)">· ${REASON[G.result.reason] || ''}</span>` : G.waiting ? '<span class="spin"></span>Wachten op je tegenstander…' : `<span class="tdot" style="background:${turn === 'w' ? 'var(--chess-color-turn-white)' : 'var(--chess-color-turn-black)'}"></span>${G.me ? (turn === G.me ? 'Jij bent aan zet' : (G.mode === 'bot' && G.busy ? `${esc(G.bot.name)} denkt na…` : 'Tegenstander is aan zet')) : (turn === 'w' ? `${esc(G.white.name)} (wit) is aan zet` : `${esc(G.black.name)} (zwart) is aan zet`)}${ch.inCheck() ? ' · <b style="color:var(--bad)">schaak</b>' : ''}${G.view != null ? ' · <span style="color:var(--ac)">je bekijkt een eerdere zet</span>' : ''}`;
      R.querySelector('.phead').innerHTML = `<div><b>${G.mode === 'bot' ? `Tegen ${esc(G.bot.name)} (${G.bot.lvl})` : G.mode === 'local' ? 'Op hetzelfde apparaat' : G.mode === 'review' ? 'Partij terugkijken' : G.rated ? 'Online partij' : 'Partij met een vriend'}</b><small>${tcLabel(G.tc)}${G.rated ? ' · telt voor rating' : ''}</small></div>`;
      // knoppen
      const a = []; const claim = !G.result && G.mode !== 'review' && claimable(ch, G.keys);
      if (!G.result && G.mode !== 'review' && !G.spectate) {
        a.push(`<button class="btn" data-a="resign">Opgeven</button>`);
        a.push(`<button class="btn" data-a="draw"${G.drawPending ? ' disabled' : ''}>${G.drawPending ? 'Remise aangeboden' : 'Remise aanbieden'}</button>`);
        if (claim && (G.me == null || ch.turn() === G.me)) a.push(`<button class="btn pri" data-a="claim">Remise claimen</button>`);
        if (G.mode === 'bot' && G.help.hints) a.push(`<button class="btn" data-a="hint">Hint</button>`);
        if (G.mode === 'bot' && G.help.undo) a.push(`<button class="btn" data-a="undo"${G.uci.length < 1 || G.busy ? ' disabled' : ''}>Zet terugnemen</button>`);
      }
      a.push(`<button class="btn" data-a="flip">Bord draaien</button>`);
      if (G.result || G.mode === 'review') { a.push(`<button class="btn" data-a="pgn">PGN downloaden</button>`); if (G.mode !== 'review') a.push(`<button class="btn pri" data-a="again">${G.mode === 'local' ? 'Nieuwe partij' : 'Revanche'}</button>`); }
      a.push(`<button class="btn ghost" data-a="home">Naar start</button>`);
      R.querySelector('[data-acts]').innerHTML = a.join('');
      R.querySelectorAll('[data-a]').forEach(b => b.onclick = () => action(b.dataset.a));
      // banner
      const bn = R.querySelector('[data-banner]');
      bn.innerHTML = G.banner ? `<div class="banner${G.banner.warn ? ' warn' : ''}"><span>${esc(G.banner.text)}</span>${(G.banner.btns || []).map((b, i) => `<button class="btn sm${i ? '' : ' pri'}" data-bb="${i}">${esc(b[0])}</button>`).join('')}</div>` : '';
      bn.querySelectorAll('[data-bb]').forEach(b => b.onclick = () => G.banner.btns[+b.dataset.bb][1]());
      // einde-overlay
      const ov = R.querySelector('.over'); if (ov) ov.remove();
      if (G.result && !G.overlayShown) { G.overlayShown = true; const o = document.createElement('div'); o.className = 'over'; const me = G.me, won = me && G.result.winner === me, lost = me && G.result.winner && G.result.winner !== me;
        o.innerHTML = `<div class="card2" role="dialog" aria-label="Einde van de partij"><h2>${me ? (won ? 'Gewonnen!' : lost ? 'Verloren' : 'Remise') : resultText(G.result)}</h2><p>${esc(resultText(G.result))} — ${esc(REASON[G.result.reason] || '')}${G.ratingDelta != null ? `<br>Rating: ${G.ratingDelta >= 0 ? '+' : ''}${G.ratingDelta}` : ''}</p><div class="bt">${G.mode !== 'review' ? `<button class="btn pri" data-o="again">${G.mode === 'local' ? 'Nieuwe partij' : 'Revanche'}</button>` : ''}<button class="btn" data-o="look">Partij terugkijken</button><button class="btn ghost" data-o="home">Naar start</button></div></div>`;
        R.querySelector('.bwrap').appendChild(o); o.querySelector('button').focus();
        o.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { o.remove(); if (b.dataset.o === 'look') { G.view = 0; G.render(); } else action(b.dataset.o); }); }
    }
    function action(a) {
      if (a === 'home') return home();
      if (a === 'flip') { G.flip = !G.flip; return G.render(); }
      if (a === 'pgn') return downloadPGN();
      if (G.ctl && G.ctl[a]) return G.ctl[a]();
    }
    function makePGN() { const c = new Chess(G.startFen); G.uci.forEach(u => c.move(uciObj(u))); const d = new Date();
      c.setHeader('Event', G.mode === 'bot' ? 'Partij tegen ' + G.bot.name : G.mode === 'local' ? 'Partij op hetzelfde apparaat' : 'Online partij'); c.setHeader('Site', 'Paardensprong (portfolio Quinte Belmans)');
      c.setHeader('Date', `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`); c.setHeader('White', G.white.name); c.setHeader('Black', G.black.name);
      c.setHeader('Result', G.result ? (G.result.winner === 'w' ? '1-0' : G.result.winner === 'b' ? '0-1' : '1/2-1/2') : '*'); c.setHeader('TimeControl', G.tc ? `${G.tc[0]}+${G.tc[1]}` : '-'); if (G.result) c.setHeader('Termination', REASON[G.result.reason] || '');
      return c.pgn(); }
    function downloadPGN() { const blob = new Blob([G.pgn || makePGN()], { type: 'application/x-chess-pgn' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `paardensprong-${G.white.name}-${G.black.name}.pgn`.replace(/[^\w.\-]+/g, '_'); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
    function finishRecent() { if (G.saved) return; G.saved = true; const r = G.result, me = G.me; const out = !r.winner ? 'd' : me ? (r.winner === me ? 'w' : 'l') : (r.winner === 'w' ? 'w' : 'l');
      addRecent({ white: G.white.name, black: G.black.name, out, when: new Intl.DateTimeFormat('nl-BE', { day: 'numeric', month: 'short' }).format(new Date()), pgn: makePGN(), mode: G.mode }); }
    const say = t => { const s = R.querySelector('[data-say]'); if (s) s.textContent = t; };

    /* ---------- lokale partijen (bot en hetzelfde apparaat) ---------- */
    async function localGame(cfg) {
      await loadChess(); stopGame(); clearSubs();
      G = { mode: cfg.mode, ch: new Chess(), startFen: new Chess().fen(), uci: [], sans: [], keys: [], tc: cfg.tc, white: { name: cfg.white }, black: { name: cfg.black }, me: cfg.mode === 'bot' ? cfg.me : null, bot: cfg.bot, help: cfg.help || {}, autoflip: cfg.autoflip, flip: cfg.mode === 'bot' && cfg.me === 'b', result: null, view: null, started: true, cfg };
      G.keys.push(posKey(G.ch.fen()));
      if (G.bot) { (G.me === 'w' ? G.black : G.white).avatar = avatar(G.bot.col, G.bot.hair); (G.me === 'w' ? G.black : G.white).rating = null; }
      G.clock = G.tc ? { w: G.tc[0] * 1000, b: G.tc[0] * 1000 } : null; G.turnStart = performance.now();
      G.clockOf = c => { if (!G.clock) return null; let v = G.clock[c]; if (!G.result && G.ch.turn() === c && G.uci.length >= 0) v -= performance.now() - G.turnStart; return v; };
      gameUI(); beep('start');
      G.end = (res) => { if (G.result) return; G.result = res; G.busy = false; clearInterval(timer); beep('end'); say(resultText(res) + ', ' + (REASON[res.reason] || '')); finishRecent(); G.render(); };
      G.play = (u, fromBot) => {
        if (G.result) return; const turn = G.ch.turn(); let m; try { m = G.ch.move(uciObj(u)); } catch (e) { return; } if (!m) return;
        if (G.clock) { const now = performance.now(); G.clock[turn] -= now - G.turnStart; if (G.clock[turn] <= 0) { G.ch.undo(); G.clock[turn] = 0; return flag(turn); } G.clock[turn] += G.tc[1] * 1000; G.turnStart = now; }
        G.uci.push(u); G.sans.push(m.san); G.keys.push(posKey(G.ch.fen())); G.hint = null; G.view = null;
        if (G.mode === 'local' && G.autoflip) G.flip = G.ch.turn() === 'b';
        G.render(); G.animate(m.from, m.to); beep(G.ch.inCheck() ? 'check' : m.captured ? 'capture' : 'move'); say(`${turn === 'w' ? 'Wit' : 'Zwart'}: ${m.san}`);
        const j = judge(G.ch, G.keys); if (j) return G.end(j);
        if (G.mode === 'bot' && G.ch.turn() !== G.me) botMove(); };
      const flag = c => { const opp = c === 'w' ? 'b' : 'w'; G.end(canMate(G.ch, opp) ? { winner: opp, reason: 'tijd' } : { winner: null, reason: 'tijdremise' }); };
      clearInterval(timer); let lowBeep = false;
      timer = setInterval(() => { if (!G || G.result || !G.clock) return; const c = G.ch.turn(), v = G.clockOf(c); const el = R.querySelector(`[data-clk="${c}"]`); if (el) { el.textContent = fmt(v); el.classList.toggle('low', v < 20000); }
        if (v < 10000 && !lowBeep) { lowBeep = true; beep('low'); } if (v <= 0) { G.clock[c] = 0; flag(c); } }, 100);
      async function botMove() {
        G.busy = true; G.render(); const fen = G.ch.fen(), b = G.bot, t0 = performance.now(); let u = null;
        try { if (b.rnd && Math.random() < b.rnd) { const ms = G.ch.moves({ verbose: true }); const caps = ms.filter(m => m.captured); const pool = caps.length && Math.random() < .5 ? caps : ms; const m = pool[Math.random() * pool.length | 0]; u = m.from + m.to + (m.promotion || ''); }
          else { const r = await Engine.best(fen, { skill: b.skill, depth: b.depth, movetime: b.movetime }); u = r.best; } } catch (e) { u = null; }
        const wait = Math.max(0, (b.movetime ? 300 : 450 + Math.random() * 500) - (performance.now() - t0)); await new Promise(r => setTimeout(r, wait));
        if (!G || G.result || G.ch.fen() !== fen) return; G.busy = false; if (u && u !== '(none)') G.play(u, true); else G.render(); }
      G.ctl = {
        resign: () => { if (!confirmIn('Wil je deze partij opgeven?', () => G.end({ winner: G.me ? (G.me === 'w' ? 'b' : 'w') : (G.ch.turn() === 'w' ? 'b' : 'w'), reason: 'opgave' }))) return; },
        draw: async () => { if (G.mode === 'local') { const by = G.ch.turn() === 'w' ? G.white.name : G.black.name; G.banner = { text: `${by} biedt remise aan.`, btns: [['Accepteren', () => { G.banner = null; G.end({ winner: null, reason: 'akkoord' }); }], ['Weigeren', () => { G.banner = null; G.render(); }]] }; return G.render(); }
          G.drawPending = true; G.render(); const r = await Engine.best(G.ch.fen(), { skill: 20, depth: 8 }).catch(() => ({ cp: 0 })); const botSide = G.me === 'w' ? 'b' : 'w', cpBot = G.ch.turn() === botSide ? r.cp : -r.cp; G.drawPending = false;
          if (cpBot < -120 || (Math.abs(cpBot) < 25 && G.uci.length > 60)) G.end({ winner: null, reason: 'akkoord' }); else { G.banner = { text: `${G.bot.name} wijst je remiseaanbod af.`, btns: [['Oké', () => { G.banner = null; G.render(); }]] }; G.render(); } },
        claim: () => { const c = claimable(G.ch, G.keys); if (c) G.end({ winner: null, reason: c }); },
        hint: async () => { if (G.busy || G.ch.turn() !== G.me) return; const b = R.querySelector('[data-a="hint"]'); if (b) b.disabled = true; const r = await Engine.best(G.ch.fen(), { skill: 20, depth: 12 }).catch(() => null); if (r && r.best && G && !G.result) { G.hint = r.best.slice(0, 4); G.render(); } },
        undo: () => { if (G.busy || !G.uci.length) return; const n = G.ch.turn() === G.me ? 2 : 1; for (let i = 0; i < n && G.uci.length; i++) { G.ch.undo(); G.uci.pop(); G.sans.pop(); G.keys.pop(); } G.hint = null; G.turnStart = performance.now(); G.render(); },
        again: () => { const c = G.cfg; if (c.mode === 'bot') localGame({ ...c, me: c.me === 'w' ? 'b' : 'w', white: c.me === 'w' ? c.bot.name : myName(), black: c.me === 'w' ? myName() : c.bot.name }); else localGame(c); }
      };
      G.render();
      if (G.mode === 'bot') { Engine.start(); if (G.me === 'b') botMove(); }
    }
    function confirmIn(text, yes) { const { d, close } = modal(`<h2 style="font-size:var(--chess-font-size-modal)">${esc(text)}</h2><div class="acts"><button class="btn ghost" data-n>Nee</button><button class="btn pri" data-y>Ja</button></div>`); d.querySelector('[data-n]').onclick = close; d.querySelector('[data-y]').onclick = () => { close(); yes(); }; return true; }

    /* ---------- terugkijken van een opgeslagen partij ---------- */
    async function review(r) { await loadChess(); stopGame(); const c = new Chess(); try { c.loadPgn(r.pgn); } catch (e) { toast('Kon deze partij niet openen'); return; }
      const h = c.history({ verbose: true }), st = new Chess(); G = { mode: 'review', ch: c, startFen: st.fen(), uci: h.map(m => m.from + m.to + (m.promotion || '')), sans: h.map(m => m.san), keys: [], tc: null, white: { name: r.white }, black: { name: r.black }, me: null, help: {}, result: null, view: 0, started: false, pgn: r.pgn, clockOf: () => null };
      const hd = c.getHeaders(); if (hd.Result && hd.Result !== '*') G.result = { winner: hd.Result === '1-0' ? 'w' : hd.Result === '0-1' ? 'b' : null, reason: Object.keys(REASON).find(k => REASON[k] === hd.Termination) || '' }; G.overlayShown = true;
      gameUI(); G.play = () => {}; G.ctl = {}; G.render(); }

    /* ---------- online partij (vriend of wachtrij) ---------- */
    async function onlineGame(gid) {
      await loadChess(); stopGame(); clearSubs(); Lobby.setBusy(true); let N; try { N = await Net.init(); } catch (e) { home(); toast('Online spelen is nu niet beschikbaar.'); return; }
      const gref = N.ref('chess/games/' + gid);
      // plaats innemen als de uitnodiging nog vrij is
      let snap = (await N.D.get(gref)).val(); if (!snap) { home(); toast('Deze partij bestaat niet (meer).'); return; }
      const seatOf = g => g.w && g.w.uid === N.uid ? 'w' : g.b && g.b.uid === N.uid ? 'b' : null;
      if (!seatOf(snap) && snap.status === 'waiting') {
        const res = await N.D.runTransaction(gref, g => { if (g === null) return null; if (g.status !== 'waiting' || seatOf(g)) return g; const free = !g.w ? 'w' : !g.b ? 'b' : null; if (!free) return; g[free] = { uid: N.uid, name: myName(), on: true }; const ts = N.now(); g.status = 'active'; g.startAt = ts; g.lastAt = ts; g.wt = g.tc ? g.tc[0] * 1000 : null; g.bt = g.tc ? g.tc[0] * 1000 : null; return g; });
        snap = res.snapshot.val(); if (!seatOf(snap)) { home(); toast('Deze uitnodiging is al gebruikt door iemand anders.'); return; }
      }
      const myC = seatOf(snap);
      G = { mode: 'online', online: true, gid, ch: new Chess(), startFen: new Chess().fen(), uci: [], sans: [], keys: [], tc: snap.tc || null, white: { name: '…' }, black: { name: '…' }, me: myC, spectate: !myC, help: {}, result: null, view: null, flip: myC === 'b', presence: {}, started: false, rated: !!snap.rated };
      if (myC) { ls.set('ps-actief', { id: gid }); const pr = N.ref(`chess/games/${gid}/${myC}/on`); N.D.set(pr, true); N.D.onDisconnect(pr).set(false); }
      G.clockOf = c => { const g = G.g; if (!g || !g.tc) return null; let v = c === 'w' ? g.wt : g.bt; if (g.status === 'active' && G.ch.turn() === c) v -= N.now() - g.lastAt; return v; };
      gameUI();
      const apply = g => {
        if (!G || G.gid !== gid) return; G.g = g; G.tc = g.tc || null; G.rated = !!g.rated;
        G.white = { name: g.w ? g.w.name : 'Wachten…', rating: g.rated && g.w ? g.w.r : null }; G.black = { name: g.b ? g.b.name : 'Wachten…', rating: g.rated && g.b ? g.b.r : null };
        G.presence = { w: !!(g.w && g.w.on), b: !!(g.b && g.b.on) }; G.waiting = g.status === 'waiting'; G.started = g.status !== 'waiting';
        const mv = g.moves ? (Array.isArray(g.moves) ? g.moves : Object.values(g.moves)) : [];
        if (mv.length < G.uci.length || mv.slice(0, G.uci.length).join() !== G.uci.join()) { G.ch = new Chess(); G.uci = []; G.sans = []; G.keys = [posKey(G.ch.fen())]; }
        if (!G.keys.length) G.keys = [posKey(G.ch.fen())];
        let lastM = null;
        for (let i = G.uci.length; i < mv.length; i++) { let m = null; try { m = G.ch.move(uciObj(mv[i])); } catch (e) {} if (!m) { G.banner = { text: 'Er kwam een ongeldige zet binnen; die wordt genegeerd.', warn: true }; break; } G.uci.push(mv[i]); G.sans.push(m.san); G.keys.push(posKey(G.ch.fen())); lastM = m; }
        const was = !!G.result; G.result = g.status === 'ended' ? g.result : null;
        G.drawPending = g.drawOffer === myC;
        if (!G.result && g.drawOffer && g.drawOffer !== myC && myC) G.banner = { text: 'Je tegenstander biedt remise aan.', btns: [['Accepteren', () => endTx({ winner: null, reason: 'akkoord' })], ['Weigeren', () => N.D.runTransaction(gref, x => { if (x === null) return null; x.drawOffer = null; return x; })]] };
        else if (G.banner && G.banner.text.startsWith('Je tegenstander biedt')) G.banner = null;
        if (g.rematch && g.rematch.by !== N.uid && myC && G.result) G.banner = { text: 'Je tegenstander wil een revanche.', btns: [['Accepteren', () => acceptRematch(g.rematch.id)], ['Nee, bedankt', () => { G.banner = null; G.render(); }]] };
        if (g.rematch && g.rematch.by === N.uid && g.rematch.accepted) { onlineGame(g.rematch.id); return; }
        const oc = myC === 'w' ? 'b' : 'w'; if (myC && g.status === 'active' && g[oc] && g[oc].on === false && !G.result) G.banner = G.banner && !G.banner.dc ? G.banner : { dc: 1, warn: true, text: 'Je tegenstander heeft de verbinding verbroken. De klok loopt door.' }; else if (G.banner && G.banner.dc) G.banner = null;
        G.render(); if (lastM) { G.animate(lastM.from, lastM.to); beep(G.ch.inCheck() ? 'check' : lastM.captured ? 'capture' : 'move'); say(lastM.san); }
        if (G.result && !was) { beep('end'); if (myC) { ls.set('ps-actief', null); finishRecent(); rate(g); } }
      };
      unsub.push(N.D.onValue(gref, s => { const g = s.val(); if (g) apply(g); }));
      const endTx = res => N.D.runTransaction(gref, g => { if (g === null) return null; if (g.status !== 'active') return; g.status = 'ended'; g.result = res; g.drawOffer = null; g.endAt = N.now(); return g; });
      G.play = u => { if (!myC) return; const fenBefore = G.ch.fen(); // optimistisch tonen, daarna atomair opslaan
        N.D.runTransaction(gref, g => {
          if (g === null) return null; if (g.status !== 'active') return; const mv = g.moves ? (Array.isArray(g.moves) ? g.moves.slice() : Object.values(g.moves)) : []; const c = new Chess(); const keys = [posKey(c.fen())];
          for (const x of mv) { try { c.move(uciObj(x)); } catch (e) { return; } keys.push(posKey(c.fen())); }
          if (c.turn() !== myC) return; let m; try { m = c.move(uciObj(u)); } catch (e) { return; } if (!m) return;
          const now = N.now(), key = myC === 'w' ? 'wt' : 'bt';
          if (g.tc) { const rem = g[key] - (now - g.lastAt); if (rem <= 0) { g.status = 'ended'; g.result = canMate(c, myC === 'w' ? 'b' : 'w') ? { winner: myC === 'w' ? 'b' : 'w', reason: 'tijd' } : { winner: null, reason: 'tijdremise' }; return g; } g[key] = rem + g.tc[1] * 1000; }
          mv.push(u); g.moves = mv; g.lastAt = now; g.drawOffer = null; keys.push(posKey(c.fen()));
          const j = judge(c, keys); if (j) { g.status = 'ended'; g.result = j; g.endAt = now; } return g;
        }).then(r => { if (!r.committed && G && G.ch.fen() === fenBefore) toast('De zet kon niet worden opgeslagen.'); }).catch(() => toast('Geen verbinding: de zet is niet verstuurd.'));
        // meteen lokaal tonen
        let m; try { m = G.ch.move(uciObj(u)); } catch (e) {} if (m) { G.uci.push(u); G.sans.push(m.san); G.keys.push(posKey(G.ch.fen())); G.render(); G.animate(m.from, m.to); beep(G.ch.inCheck() ? 'check' : m.captured ? 'capture' : 'move'); } };
      // klok en vlag (de klok wordt berekend uit de servertijd, voor beide spelers gelijk)
      timer = setInterval(() => { if (!G || G.gid !== gid || !G.g || G.result || !G.tc || G.g.status !== 'active') return; const c = G.ch.turn(), v = G.clockOf(c); const el = R.querySelector(`[data-clk="${c}"]`); if (el) { el.textContent = fmt(v); el.classList.toggle('low', v < 20000); }
        if (v <= 0 && !G.flagging) { G.flagging = true; N.D.runTransaction(gref, g => { if (g === null) return null; if (g.status !== 'active' || !g.tc) return; const mv = g.moves ? (Array.isArray(g.moves) ? g.moves : Object.values(g.moves)) : []; const ch = new Chess(); for (const x of mv) ch.move(uciObj(x)); const t = ch.turn(), rem = (t === 'w' ? g.wt : g.bt) - (N.now() - g.lastAt); if (rem > 0) return; const o = t === 'w' ? 'b' : 'w'; g.status = 'ended'; g.result = canMate(ch, o) ? { winner: o, reason: 'tijd' } : { winner: null, reason: 'tijdremise' }; g[t === 'w' ? 'wt' : 'bt'] = 0; return g; }).finally(() => { if (G) G.flagging = false; }); } }, 200);
      async function rate(g) { if (!g.rated || ls.get('ps-rated-' + gid, false)) return; ls.set('ps-rated-' + gid, true); const pref = N.ref('chess/players/' + N.uid), me = (await N.D.get(pref)).val() || {}, oc = myC === 'w' ? 'b' : 'w';
        const ra = me.rating || 1200, rb = (g[oc] && g[oc].r) || 1200, s = !g.result.winner ? .5 : g.result.winner === myC ? 1 : 0, ex = 1 / (1 + Math.pow(10, (rb - ra) / 400)), nr = Math.round(ra + 32 * (s - ex));
        G.ratingDelta = nr - ra; await N.D.update(pref, { name: myName(), rating: nr, played: (me.played || 0) + 1 }); await N.D.set(N.ref(`chess/players/${N.uid}/games/${gid}`), { at: N.D.serverTimestamp(), white: G.white.name, black: G.black.name, result: g.result.winner || 'd', reason: g.result.reason, me: myC, pgn: makePGN() }); G.render(); }
      async function acceptRematch(id) { await N.D.runTransaction(N.ref('chess/games/' + id), x => { if (x === null) return null; if (x.status !== 'waiting') return; const ts = N.now(); x.status = 'active'; x.startAt = ts; x.lastAt = ts; x.wt = x.tc ? x.tc[0] * 1000 : null; x.bt = x.tc ? x.tc[0] * 1000 : null; return x; }); await N.D.update(N.ref('chess/games/' + gid + '/rematch'), { accepted: true }); onlineGame(id); }
      G.ctl = {
        resign: () => confirmIn('Wil je deze partij opgeven?', () => endTx({ winner: myC === 'w' ? 'b' : 'w', reason: 'opgave' })),
        draw: () => N.D.runTransaction(gref, g => { if (g === null) return null; if (g.status !== 'active') return; g.drawOffer = myC; return g; }),
        claim: () => { const c = claimable(G.ch, G.keys); if (c) endTx({ winner: null, reason: c }); },
        again: async () => { const g = G.g; if (!g || !myC) return; if (g.rematch) return toast('Er is al een revanche voorgesteld.'); const r = N.D.push(N.ref('chess/games')), oc = myC === 'w' ? 'b' : 'w';
          await N.D.set(r, { status: 'waiting', invite: true, rated: !!g.rated, tc: g.tc || null, created: N.D.serverTimestamp(), w: { ...g[oc], on: false }, b: { ...g[myC], on: true }, host: N.uid });
          await N.D.update(N.ref('chess/games/' + gid), { rematch: { by: N.uid, id: r.key } }); G.banner = { text: 'Revanche voorgesteld. Wachten op je tegenstander…' }; G.render(); }
      };
      G.cleanup = (old => () => { old && old(); if (myC) N.D.set(N.ref(`chess/games/${gid}/${myC}/on`), false).catch(() => {}); })(G.cleanup);
    }

    // starten
    const offH = Lobby.handle(incoming);
    loadChess().then(() => { if (!alive) return; if (opts.join) onlineGame(opts.join); else home(); }).catch(() => { R.innerHTML = '<div class="home"><p class="err">Kon de schaakregels niet laden. Controleer je internetverbinding.</p></div>'; });
    R.innerHTML = '<div class="home" style="place-items:center;display:grid"><span class="spin"></span></div>';
    return { destroy() { alive = false; offH(); Lobby.setBusy(false); stopGame(); clearSubs(); root.innerHTML = ''; }, join(id) { onlineGame(id); } };
  }
  return { mount, lobby: Lobby, _engine: Engine };
})();
