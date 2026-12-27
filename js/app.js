/* BAC Info — application (routeur par hash, rendu, progression locale, recherche). Aucune requête réseau. */
(function () {
  'use strict';

  var CFG = window.BAC.config;
  var SUBJ = window.BAC.subjects || {};
  var app = document.getElementById('app');

  /* ---------------- utilitaires ---------------- */
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var norm = function (s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0629/g, '\u0647').replace(/\u0649/g, '\u064a');
  };
  var stripHTML = function (h) {
    return String(h || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  };
  var pdir = function (meta) { return meta && meta.lang === 'ar' ? ' dir="rtl" lang="ar"' : ''; };
  var pctTxt = function (n) { return n + ' %'; };
  var pad2 = function (n) { return String(n).padStart(2, '0'); };

  /* ---------------- progression (localStorage) ---------------- */
  var PKEY = 'bacinfo.progress.v1';
  var progress = {};
  try { progress = JSON.parse(localStorage.getItem(PKEY) || '{}') || {}; } catch (e) { progress = {}; }
  function persist() { try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) { /* stockage indisponible */ } }
  /* Migration ponctuelle : suppression du chapitre Algo « Chaînes de caractères » (ancien ch08) et renumérotation. */
  try {
    if (!localStorage.getItem('bacinfo.algo.chaines-removed.v1')) {
      if (progress && progress.chapters) {
        var shifted = {};
        Object.keys(progress.chapters).forEach(function (k) {
          if (k.indexOf('algo/') !== 0) { shifted[k] = progress.chapters[k]; return; }
          var num = parseInt(k.slice(5), 10);
          if (num === 8) return;
          if (num >= 9 && num <= 12) {
            shifted['algo/' + String(num - 1).padStart(2, '0')] = progress.chapters[k];
          } else {
            shifted[k] = progress.chapters[k];
          }
        });
        progress.chapters = shifted;
      }
      localStorage.setItem('bacinfo.algo.chaines-removed.v1', '1');
      try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) {}
    }
  } catch (e) {}
  /* ---------------- activité, série, XP, badges ---------------- */
  var ACTKEY = 'bacinfo.activity.v1';
  var activity = { last: null, streak: 0, days: [], chaptersToday: {}, xp: 0, badges: [], lastOpened: null };
  try { var _a = JSON.parse(localStorage.getItem(ACTKEY) || '{}'); if (_a) Object.assign(activity, _a); } catch (e) {}
  activity.days = activity.days || [];
  activity.chaptersToday = activity.chaptersToday || {};
  activity.badges = activity.badges || [];
  function saveActivity() { try { localStorage.setItem(ACTKEY, JSON.stringify(activity)); } catch (e) {} }
  function todayStr() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate()); }
  function yesterdayStr() { var d = new Date(); d.setDate(d.getDate()-1); return d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate()); }
  function recordActivity(kind) {
    var t = todayStr();
    if (activity.last !== t) {
      if (activity.last === yesterdayStr()) activity.streak = (activity.streak || 0) + 1;
      else activity.streak = 1;
      activity.last = t;
      activity.chaptersToday = {};
    }
    if (activity.days.indexOf(t) < 0) activity.days.push(t);
    if (kind === 'read') {
      activity.chaptersToday[ctx.sid + '/' + ctx.cid] = true;
      if (Object.keys(activity.chaptersToday).length >= 5) awardBadge('five-day');
    }
    saveActivity();
    updateStreakUI();
  }
  function awardXP(n) { activity.xp = (activity.xp || 0) + n; saveActivity(); updateHomeStats(); }
  var BADGE_DEFS = [
    { id: 'first-read', icon: '📖', label: 'Premier chapitre révisé' },
    { id: 'quiz-perfect', icon: '🎯', label: 'Quiz parfait' },
    { id: 'five-day', icon: '🔥', label: '5 chapitres en un jour' },
    { id: 'subject-done', icon: '🏆', label: 'Matière maîtrisée' }
  ];
  function awardBadge(id) {
    if (activity.badges.indexOf(id) >= 0) return;
    activity.badges.push(id); saveActivity();
    var def = BADGE_DEFS.filter(function (b) { return b.id === id; })[0];
    if (def) showToast('Badge débloqué : ' + def.icon + ' ' + def.label);
    updateHomeStats();
  }
  function checkSubjectDone(sid) {
    var subj = SUBJ[sid]; if (!subj) return;
    var all = (subj.chapters || []).every(function (ch) { var st = getCh(sid, ch.id); return st && st.read; });
    if (all && (subj.chapters || []).length) awardBadge('subject-done');
  }
  function showToast(msg) {
    var el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add('show'); }, 10);
    setTimeout(function () { el.classList.remove('show'); setTimeout(function(){ el.remove(); }, 300); }, 2600);
  }
  function updateStreakUI() { /* no-op hook; home re-rended on navigation */ }
  function updateHomeStats() { /* re-render handled by router */ }

  /* ---------------- focus mode ---------------- */
  var focusMode = false;
  try { focusMode = localStorage.getItem('bacinfo.focus') === '1'; } catch (e) {}
  if (focusMode) document.body.classList.add('focus-mode');
  function toggleFocus() {
    focusMode = !focusMode;
    document.body.classList.toggle('focus-mode', focusMode);
    try { localStorage.setItem('bacinfo.focus', focusMode ? '1' : '0'); } catch (e) {}
    var btn = document.getElementById('focusBtn'); if (btn) btn.classList.toggle('on', focusMode);
  }

  function getCh(sid, cid) { return (progress.chapters && progress.chapters[sid + '/' + cid]) || null; }
  function ensureCh(sid, cid) {
    progress.chapters = progress.chapters || {};
    var k = sid + '/' + cid;
    if (!progress.chapters[k]) progress.chapters[k] = { read: false, ex: {}, exUnset: {}, quiz: { best: 0, total: 0 }, manualUnset: false };
    var c = progress.chapters[k];
    c.ex = c.ex || {}; c.exUnset = c.exUnset || {}; c.quiz = c.quiz || { best: 0, total: 0 };
    if (c.manualUnset == null) c.manualUnset = false;
    return c;
  }
  function getPaper(sid, pid) { return (progress.papers && progress.papers[sid + '/' + pid]) || null; }
  function ensurePaper(sid, pid) {
    progress.papers = progress.papers || {};
    var k = sid + '/' + pid;
    if (!progress.papers[k]) progress.papers[k] = { done: false, manualUnset: false };
    var p = progress.papers[k];
    if (p.manualUnset == null) p.manualUnset = false;
    return p;
  }
  function exDoneCount(st) { return st && st.ex ? Object.keys(st.ex).filter(function (k) { return st.ex[k]; }).length : 0; }
  function chPct(sid, ch) {
    var st = getCh(sid, ch.id);
    if (!st) return 0;
    var exT = (ch.exercises || []).length, qT = (ch.quiz || []).length;
    var p = st.read ? 0.25 : 0;
    if (exT) p += 0.375 * exDoneCount(st) / exT;
    if (qT && st.quiz && st.quiz.total) p += 0.375 * Math.min(st.quiz.best, st.quiz.total) / qT;
    return Math.round(p * 100);
  }
  function subjStats(sid) {
    var subj = SUBJ[sid];
    var out = { pct: 0, chapters: 0, read: 0, exDone: 0, exTotal: 0, quizOk: 0, papersDone: 0, papersTotal: 0 };
    if (!subj) return out;
    var chs = subj.chapters || [], sum = 0;
    out.chapters = chs.length;
    chs.forEach(function (ch) {
      sum += chPct(sid, ch);
      var st = getCh(sid, ch.id);
      out.exTotal += (ch.exercises || []).length;
      if (st) {
        if (st.read) out.read++;
        out.exDone += exDoneCount(st);
        if (st.quiz && st.quiz.total && st.quiz.best / st.quiz.total >= 0.6) out.quizOk++;
      }
    });
    out.pct = chs.length ? Math.round(sum / chs.length) : 0;
    var sujets = (window.BAC && window.BAC.sujets && window.BAC.sujets[sid]) || null;
    if (sujets) {
      out.papersTotal = sujets.length;
      sujets.forEach(function (p) { var pid = p.year + '-' + p.session; var pp = getPaper(sid, pid); if (pp && pp.done) out.papersDone++; });
    } else {
      var pl = (subj.papers && subj.papers.list) || [];
      out.papersTotal = pl.length;
      pl.forEach(function (p) { var pp = getPaper(sid, p.id); if (pp && pp.done) out.papersDone++; });
    }
    return out;
  }

  /* ---------------- coloration syntaxique Python ---------------- */
  var PY_KW = new Set(['and', 'as', 'assert', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'False', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'None', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'True', 'try', 'while', 'with', 'yield']);
  var PY_BI = new Set(['print', 'input', 'len', 'range', 'int', 'float', 'str', 'bool', 'list', 'dict', 'tuple', 'set', 'type', 'abs', 'round', 'sum', 'min', 'max', 'sorted', 'open', 'enumerate', 'zip', 'ord', 'chr', 'isinstance', 'reversed', 'map', 'filter', 'any', 'all']);
  function hlPython(src) {
    var re = /(#[^\n]*)|([rbfRBF]{0,2})(?:"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/g;
    var out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="tk-cm">' + esc(m[1]) + '</span>';
      else if (m[2] !== undefined) out += '<span class="tk-st">' + esc(m[0]) + '</span>';
      else if (m[3]) out += '<span class="tk-nu">' + esc(m[0]) + '</span>';
      else {
        var w = m[4], cls = '';
        if (PY_KW.has(w)) cls = 'tk-kw';
        else if (PY_BI.has(w)) cls = 'tk-bi';
        else if (src[re.lastIndex] === '(') cls = 'tk-fn';
        out += cls ? '<span class="' + cls + '">' + esc(w) + '</span>' : esc(w);
      }
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  /* ---------------- rendu des blocs de contenu ---------------- */
  function blockHTML(b) {
    switch (b.t) {
      case 'h': return '<h2>' + b.html + '</h2>';
      case 'h3': return '<h3>' + b.html + '</h3>';
      case 'p': return '<p>' + b.html + '</p>';
      case 'ul': return '<ul>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
      case 'ol': return '<ol>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ol>';
      case 'note': return '<div class="note ' + (b.kind || 'info') + '">' + (b.title ? '<div class="note-t">' + b.title + '</div>' : '') + b.html + '</div>';
      case 'code': {
        var h = '<div class="codeblock"><div class="cb-head"><span class="cb-lang">' + esc(b.label || 'Python') + '</span><button class="cb-copy" data-act="copy" type="button">Copier</button></div><pre><code>' + hlPython(b.code) + '</code></pre></div>';
        if (b.out !== undefined && b.out !== null && b.out !== '') h += '<div class="out"><span class="out-label">Sortie console</span><pre>' + esc(b.out) + '</pre></div>';
        return h;
      }
      case 'pre': return '<div class="codeblock plain"><div class="cb-head"><span class="cb-lang">' + esc(b.label || 'Texte') + '</span></div><pre><code>' + esc(b.code) + '</code></pre></div>';
      case 'algo': return '<div class="codeblock plain algoblock"><div class="cb-head"><span class="cb-lang">' + esc(b.label || 'Algorithme') + '</span><button class="cb-copy" data-act="copy" type="button">Copier</button></div><pre><code>' + esc(b.code) + '</code></pre></div>';
      case 'table': return '<div class="tbl-wrap"><table><thead><tr>' + b.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      case 'figure': return '<figure class="fig">' + b.svg + '<figcaption>' + b.caption + '</figcaption></figure>';
      case 'video': {
        var url = 'file:///C:/Users/takib/OneDrive/Desktop/TakiAcademy/' + String(b.file).split(/[\\/]/).map(encodeURIComponent).join('/');
        var drive = 'https://drive.google.com/drive/search?q=' + encodeURIComponent(b.title);
        return '<details class="video-block"><summary>\u{1F3AC} Vid\u00e9o du cours \u2014 ' + esc(b.title) + '</summary>' +
          '<div class="video-player"><video controls preload="none" src="' + url + '"></video></div>' +
          '<a class="btn sm" href="' + drive + '" target="_blank" rel="noopener">Ouvrir dans Drive</a>' +
        '</details>';
      }
      case 'interactive': return '<figure class="fig interactive" data-fig="' + esc(b.kind) + '"><div class="fig-canvas"></div><figcaption>' + (b.caption || '') + '</figcaption></figure>';
      case 'html': return b.html;
      default: return '';
    }
  }
  function prose(blocks, attrs) { return '<div class="prose"' + (attrs || '') + '>' + (blocks || []).map(blockHTML).join('') + '</div>'; }
  function flatText(blocks) {
    var out = [];
    (blocks || []).forEach(function (b) {
      if (b.t === 'p' || b.t === 'note' || b.t === 'h' || b.t === 'h3') out.push(stripHTML(b.html));
      else if (b.t === 'ul' || b.t === 'ol') out.push(b.items.map(stripHTML).join(' '));
      else if (b.t === 'code' || b.t === 'pre') out.push(b.code);
      else if (b.t === 'table') out.push(b.head.concat.apply(b.head, b.rows).map(stripHTML).join(' '));
    });
    return out.join(' ');
  }
  function solCodeHTML(sol) {
    var sc = sol || {};
    var html = '';
    if (sc.algo) html += blockHTML({ t: 'algo', code: sc.algo, label: 'Algorithme' });
    if (sc.code) html += blockHTML({ t: 'code', code: sc.code, out: sc.out, label: sc.label || 'Python' });
    return html;
  }

  /* ---------------- contexte courant ---------------- */
  var ctx = { sid: null, cid: null, pid: null };
  var quizState = null, currentQuiz = null, currentCh = null;
  var timerId = null, timerEnd = 0;
  var autoReadToken = 0, autoReadCleanup = null;
  function stopAutoRead() { if (autoReadCleanup) { try { autoReadCleanup(); } catch (e) {} autoReadCleanup = null; } }
  function timerKey() { return ctx.sid && ctx.pid ? 'bacinfo.timer.' + ctx.sid + '/' + ctx.pid : null; }
  function saveTimerState(running) {
    var k = timerKey(); if (!k) return;
    var box = document.querySelector('.timer'); if (!box) return;
    var disp = box.querySelector('.t-time');
    var state = { remaining: parseTime(disp.textContent), running: !!running, startedAt: running ? Date.now() : null, paused: box.getAttribute('data-paused') === '1' };
    try { localStorage.setItem(k, JSON.stringify(state)); } catch (e) {}
  }
  function clearTimerState() { var k = timerKey(); if (k) try { localStorage.removeItem(k); } catch (e) {} }
  function restoreTimer() {
    var k = timerKey(); if (!k) return;
    var raw = null; try { raw = localStorage.getItem(k); } catch (e) { raw = null; }
    if (!raw) return;
    var st; try { st = JSON.parse(raw); } catch (e) { return; }
    var box = document.querySelector('.timer'); if (!box) return;
    var disp = box.querySelector('.t-time');
    var btn = box.querySelector('button[data-act="timer-start"]');
    var remaining = st.remaining || 0;
    if (st.running && st.startedAt) {
      remaining = Math.max(0, remaining - (Date.now() - st.startedAt));
    }
    disp.textContent = fmtTime(remaining);
    if (remaining <= 0 && st.running) {
      box.classList.add('done'); box.querySelector('.t-label').textContent = 'Temps écoulé';
      if (btn) { btn.textContent = 'Démarrer'; btn.classList.remove('on'); }
      clearTimerState(); return;
    }
    if (st.running) {
      box.removeAttribute('data-paused'); box.classList.remove('done');
      box.querySelector('.t-label').textContent = 'Chrono';
      timerEnd = Date.now() + remaining;
      if (btn) { btn.textContent = 'Pause'; btn.classList.add('on'); }
      timerId = setInterval(function () {
        var left = timerEnd - Date.now();
        disp.textContent = fmtTime(left);
        saveTimerState(true);
        if (left <= 0) {
          stopTimer(); box.classList.add('done'); box.removeAttribute('data-paused');
          box.querySelector('.t-label').textContent = 'Temps écoulé';
          var b2 = box.querySelector('button[data-act="timer-start"]'); if (b2) { b2.textContent = 'Démarrer'; b2.classList.remove('on'); }
          clearTimerState();
        }
      }, 1000);
    } else if (st.paused) {
      box.setAttribute('data-paused', '1'); box.classList.remove('done');
      box.querySelector('.t-label').textContent = 'Chrono';
      if (btn) { btn.textContent = 'Reprendre'; btn.classList.add('on'); }
    }
  }

  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  function fmtTime(ms) {
    ms = Math.max(0, ms);
    var s = Math.floor(ms / 1000);
    return pad2(Math.floor(s / 3600)) + ':' + pad2(Math.floor((s % 3600) / 60)) + ':' + pad2(s % 60);
  }
  function parseTime(str) {
    var parts = String(str || '0:0:0').split(':').map(function (x) { return parseInt(x, 10) || 0; });
    while (parts.length < 3) parts.unshift(0);
    return (parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000;
  }

  /* ---------------- vues ---------------- */
  function crumbs(items) {
    return '<div class="crumbs">' + items.map(function (it, i) {
      var sep = i ? '<span class="sep">/</span>' : '';
      return sep + (it[1] ? '<a href="' + it[1] + '">' + esc(it[0]) + '</a>' : '<span>' + esc(it[0]) + '</span>');
    }).join('') + '</div>';
  }

  var ICONS = {
    algo: '<svg viewBox="0 0 24 24"><path d="M8 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2"/><path d="M9 3h6v4H9z"/><path d="M9 12h6M9 16h4"/></svg>',
    maths: '<svg viewBox="0 0 24 24"><path d="M4 19h16M7 16l5-8 5 8M9 12h6"/></svg>',
    physique: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/></svg>',
    sti: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>',
    philo: '<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z"/><path d="M9 19h6M10 22h4"/></svg>',
    francais: '<svg viewBox="0 0 24 24"><path d="M4 5h16M4 12h10M4 19h16"/><path d="M18 9l3 3-3 3"/></svg>',
    anglais: '<svg viewBox="0 0 24 24"><path d="M3 5h18M5 5v14M19 5v14M5 12h14"/></svg>',
    arabe: '<svg viewBox="0 0 24 24"><path d="M4 19c2-4 4-6 8-6s6 2 8 6"/><path d="M8 13V7a4 4 0 0 1 8 0v2"/></svg>',
    bac: '<svg viewBox="0 0 24 24"><path d="M4 7l8-4 8 4-8 4-8-4z"/><path d="M4 7v10l8 4 8-4V7"/></svg>',
    examen: '<svg viewBox="0 0 24 24"><path d="M6 3h9l3 3v15H6z"/><path d="M15 3v3h3M9 11h6M9 15h4"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'
  };
  function subjIcon(id){ return ICONS[id] || ICONS.bac; }

  function viewHome() {
    document.title = 'BAC Info — Révision Sciences de l\u2019informatique';
    var subs = CFG.subjects;
    var totChapters = 0, read = 0, exDone = 0, exTotal = 0, quizOk = 0, pcts = [];
    var nBacPapers = 0;
    if (window.READER_IDS) { for (var _sid in READER_IDS) { if (Object.prototype.hasOwnProperty.call(READER_IDS, _sid)) { nBacPapers += Object.keys(READER_IDS[_sid]).length; } } }
    subs.forEach(function (s) {
      if (s.ready && SUBJ[s.id]) {
        var st = subjStats(s.id);
        pcts.push(st.pct); totChapters += st.chapters; read += st.read; exDone += st.exDone; exTotal += st.exTotal; quizOk += st.quizOk;
      }
    });
    var overall = pcts.length ? Math.round(pcts.reduce(function (a, b) { return a + b; }, 0) / pcts.length) : 0;
    var totalCoef = subs.reduce(function (a, s) { return a + s.coeffs.reduce(function (x, c) { return x + c[1]; }, 0); }, 0);

    function tabLabel(t) { return { resume: 'Résumé', cours: 'Cours', exercices: 'Exercices', quiz: 'Quiz', bac: 'BAC' }[t] || 'Cours'; }
    var cont = activity.lastOpened;
    var continueHTML = '';
    if (cont && SUBJ[cont.sid]) {
      var csubj = SUBJ[cont.sid];
      var cch = (csubj.chapters || []).filter(function (c) { return c.id === cont.cid; })[0];
      if (cch) {
        continueHTML = '<div class="continue-card"><div class="cc-icon">▶</div><div class="cc-body"><div class="cc-kicker">Continuer</div><div class="cc-title">' + esc(cch.title) + ' · ' + esc(cont.short || csubj.short || csubj.name) + '</div><div class="cc-sub">Dernier onglet ouvert : ' + esc(tabLabel(cont.tab)) + '</div></div><a class="btn primary cc-btn" href="#/' + cont.sid + '/' + cont.cid + '/' + (cont.tab || 'resume') + '">Reprendre →</a></div>';
      }
    }
    var streakHTML = '<div class="home-side"><div class="card stat-card"><div class="sc-kicker">Série</div><div class="sc-big">🔥 ' + (activity.streak || 0) + '</div><div class="sc-sub">jours consécutifs</div></div><div class="card stat-card"><div class="sc-kicker">XP</div><div class="sc-big">' + (activity.xp || 0) + '</div><div class="sc-sub">points d\u2019expérience</div><div class="badges">' + BADGE_DEFS.map(function (b) { var unlocked = activity.badges.indexOf(b.id) >= 0; return '<span class="badge' + (unlocked ? '' : ' locked') + '"><span class="bi">' + b.icon + '</span>' + esc(b.label) + '</span>'; }).join('') + '</div></div></div>';
    var cards = subs.map(function (s) {
      var arLine = s.ar ? '<div class="sc-ar ar" dir="rtl" lang="ar">' + esc(s.ar) + '</div>' : '';
      var chips = s.coeffs.map(function (c) { return '<span class="chip">' + esc(c[0]) + ' ' + c[1] + '</span>'; }).join('');
      if (s.ready && SUBJ[s.id]) {
        var st = subjStats(s.id);
        var ring = '<div class="ring-wrap"><svg class="subj-ring" viewBox="0 0 46 46"><circle class="track" cx="23" cy="23" r="20"/><circle class="fill" cx="23" cy="23" r="20" stroke-dasharray="125.66" stroke-dashoffset="' + (125.66 * (1 - st.pct / 100)).toFixed(1) + '"/></svg><div class="pct">' + st.pct + '%</div></div>';
        return '<a class="scard card" href="#/' + s.id + '">' + ring +
          '<div class="sc-top"><span class="glyph">' + esc(s.glyph) + '</span><div><h3>' + esc(s.name) + '</h3>' + arLine + '</div></div>' +
          '<div class="chips">' + chips + '</div>' +
          '<p class="sc-tag">' + esc(s.tagline) + '</p>' +
          '<div class="sc-foot"><div class="bar"><span style="width:' + st.pct + '%"></span></div><span class="sc-pct">' + pctTxt(st.pct) + '</span><span class="sc-meta">' + (st.chapters ? st.chapters + ' chapitres' : st.papersTotal + ' sujets') + '</span></div>' +
          '</a>';
      }
      return '<a class="scard card soon" href="#/' + s.id + '">' +
        '<div class="sc-top"><span class="glyph">' + esc(s.glyph) + '</span><div><h3>' + esc(s.name) + '</h3>' + arLine + '</div></div>' +
        '<div class="chips">' + chips + '</div>' +
        '<p class="sc-tag">' + esc(s.tagline) + '</p>' +
        '<div class="sc-foot"><span class="soon-pill">Bientôt</span></div>' +
        '</a>';
    }).join('');

    var eps = CFG.eps || {};
    var epsHTML = eps.name ? '<div class="eps-note"><b>' + esc(eps.name) + '</b>' + (eps.ar ? '<span class="ar" dir="rtl" lang="ar">' + esc(eps.ar) + '</span>' : '') +
      '<span class="chip dim">Coefficient ' + eps.coeffs[0][1] + '</span><span>' + esc(eps.note) + '</span></div>' : '';

    return continueHTML + streakHTML + '<section class="hero">' +
      '<div class="hero-copy">' +
        '<div class="eyebrow">Baccalauréat ' + esc(CFG.year) + ' · Section ' + esc(CFG.section) + '</div>' +
        '<h1>Réviser ton Bac, <span class="grad">chapitre par chapitre</span></h1>' +
        '<p class="hero-ar ar" dir="rtl" lang="ar">بكالوريا شعبة العلوم الإعلامية — دروس، ملخصات، تمارين، اختبارات وامتحانات</p>' +
        '<p class="lead">Tout le programme au même endroit : résumés, cours complets, exercices corrigés, quiz interactifs et sujets d\u2019entraînement type Bac. Ton avancement reste enregistré sur cet appareil.</p>' +
        '<div class="hero-stats">' +
          '<div class="stat"><b>' + subs.length + '</b><span>matières</span></div>' +
          '<div class="stat"><b>' + totChapters + '</b><span>chapitres</span></div>' +
          '<div class="stat"><b>' + nBacPapers + '</b><span>sujets type Bac</span></div>' +
          '<div class="stat"><b>' + totalCoef + '</b><span>points de coef.</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="hero-card card">' +
        '<div class="hc-top"><span class="hc-label">Progression globale</span><span class="hc-pct">' + pctTxt(overall) + '</span></div>' +
        '<div class="bar"><span style="width:' + overall + '%"></span></div>' +
        '<div class="hc-rows"><div><b>' + read + ' / ' + totChapters + '</b><span>chapitres lus</span></div><div><b>' + exDone + ' / ' + exTotal + '</b><span>exercices faits</span></div><div><b>' + quizOk + '</b><span>quiz réussis</span></div></div>' +
        '<a class="btn primary" href="#/algo">Continuer l\u2019algorithmique →</a>' +
      '</div>' +
    '</section>' +
    '<section class="sec">' +
      '<div class="sec-head"><h2>Les matières</h2><span class="sec-note">Coefficients officiels ' + esc(CFG.year) + '</span></div>' +
      '<div class="subjects">' + cards + '</div>' +
      epsHTML +
    '</section>';
  }

  function viewSoon(meta) {
    document.title = meta.name + ' — BAC Info';
    var ar = meta.lang === 'ar' ? '<p class="ar-soon ar" dir="rtl" lang="ar">هذا المحتوى قادم في تحديث قريب.</p>' : '<p class="ar-soon ar" dir="rtl" lang="ar">هذا المحتوى قادم في تحديث قريب.</p>';
    return crumbs([['Accueil', '#/'], [meta.name]]) +
      '<section class="card soon">' +
        '<span class="glyph">' + esc(meta.glyph) + '</span>' +
        '<h1>' + esc(meta.name) + '</h1>' +
        (meta.ar ? '<div class="s-ar ar" dir="rtl" lang="ar">' + esc(meta.ar) + '</div>' : '') +
        '<div class="chips" style="justify-content:center;margin-bottom:6px">' + meta.coeffs.map(function (c) { return '<span class="chip">' + esc(c[0]) + ' ' + c[1] + '</span>'; }).join('') + '</div>' +
        '<p class="lead">' + esc(meta.tagline) + '</p>' +
        '<div class="note bac" style="text-align:left;margin:0 auto 20px;max-width:520px"><div class="note-t">Bientôt disponible</div>Les chapitres, résumés, exercices, quiz et sujets d\u2019entraînement de cette matière arrivent dans une prochaine mise à jour du site.</div>' +
        ar +
        '<a class="btn primary" href="#/algo">Réviser l\u2019algorithmique en attendant →</a>' +
      '</section>';
  }

  function viewSubject(meta, subj) {
    document.title = meta.name + ' — BAC Info';
    var st = subjStats(meta.id);
    var chs = subj.chapters || [];
    var list = chs.map(function (ch) {
      var cst = getCh(meta.id, ch.id);
      var p = chPct(meta.id, ch);
      var nEx = (ch.exercises || []).length, nQ = (ch.quiz || []).length, nBac = (ch.bac || []).length;
      var metaBits = ['<span>' + nEx + ' exercices</span>', '<span>' + nQ + ' questions</span>', '<span>' + nBac + ' sujet' + (nBac > 1 ? 's' : '') + ' Bac</span>'];
      if (cst && cst.read) metaBits.push('<span class="ok">Lu ✓</span>');
      if (cst && cst.quiz && cst.quiz.total) metaBits.push('<span class="best">Quiz ' + cst.quiz.best + '/' + cst.quiz.total + '</span>');
      return '<a class="chap card" href="#/' + meta.id + '/' + ch.id + '">' +
        '<span class="chap-num">' + pad2(ch.num) + '</span>' +
        '<div class="chap-main"><h3>' + esc(ch.title) + '</h3>' +
          (ch.subtitle ? '<p class="chap-sub">' + esc(ch.subtitle) + '</p>' : '') +
          (ch.tags && ch.tags.length ? '<div class="chap-tags">' + ch.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
          '<div class="chap-meta">' + metaBits.join('') + '</div>' +
        '</div>' +
        '<div class="ring" style="--p:' + p + '"><b>' + p + '%</b></div>' +
      '</a>';
    }).join('');
    return crumbs([['Accueil', '#/'], [meta.name]]) +
      '<section class="card shead">' +
        '<div class="shead-main">' +
          '<span class="glyph lg">' + esc(meta.glyph) + '</span>' +
          '<div>' +
            '<h1>' + esc(meta.name) + '</h1>' +
            (meta.ar ? '<div class="s-ar ar" dir="rtl" lang="ar">' + esc(meta.ar) + '</div>' : '') +
            '<p class="lead">' + esc(subj.description || meta.tagline) + '</p>' +
            '<div class="chips">' + meta.coeffs.map(function (c) { return '<span class="chip">' + esc(c[0]) + ' ' + c[1] + '</span>'; }).join('') + '<span class="chip dim">' + st.chapters + ' chapitre' + (st.chapters > 1 ? 's' : '') + '</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="shead-side">' +
          '<div class="hc-top"><span class="hc-label">Progression</span><span class="hc-pct">' + pctTxt(st.pct) + '</span></div>' +
          '<div class="bar"><span style="width:' + st.pct + '%"></span></div>' +
          '<div class="hc-rows"><div><b>' + st.read + '/' + st.chapters + '</b><span>lus</span></div><div><b>' + st.exDone + '/' + st.exTotal + '</b><span>exercices</span></div><div><b>' + st.papersDone + '/' + st.papersTotal + '</b><span>sujets BAC</span></div></div>' +
        '</div>' +
      '</section>' +
      '<div class="switch">' +
        '<a class="on" href="#/' + meta.id + '">Chapitres <span>' + st.chapters + '</span></a>' +
        '<a href="#/' + meta.id + '/bac">Sujets BAC <span>' + st.papersTotal + '</span></a>' +
      '</div>' +
      (subj.videos && subj.videos.length ? '<div class="subj-videos">' + subj.videos.map(function (v) {
        var url = 'file:///C:/Users/takib/OneDrive/Desktop/TakiAcademy/' + String(v.file).split(/[\\/]/).map(encodeURIComponent).join('/');
        var drive = 'https://drive.google.com/drive/search?q=' + encodeURIComponent(v.title);
        return '<details class="video-block"><summary>\u{1F3AC} Vid\u00e9o du cours \u2014 ' + esc(v.title) + '</summary>' +
          '<div class="video-player"><video controls preload="none" src="' + url + '"></video></div>' +
          '<a class="btn sm" href="' + drive + '" target="_blank" rel="noopener">Ouvrir dans Drive</a>' +
        '</details>';
      }).join('') + '</div>' : '') +
      '<div class="chapters">' + list + '</div>';
  }

  function viewBacHub() {
    document.title = 'Sujets BAC — BAC Info';
    var cards = CFG.subjects.map(function (s) {
      var meta = s; var subj = SUBJ[s.id];
      var n = 0;
      if (subj) { var st = subjStats(s.id); n = st.papersTotal; }
      var ready = s.ready && subj;
      if (ready && n > 0) {
        return '<a class="scard card" href="#/' + s.id + '/bac">' +
          '<div class="sc-top"><span class="glyph">' + esc(s.glyph) + '</span><div><h3>' + esc(s.name) + '</h3></div></div>' +
          '<p class="sc-tag">' + esc(s.tagline) + '</p>' +
          '<div class="sc-foot"><span class="sc-meta"><b>' + n + '</b> sujet' + (n > 1 ? 's' : '') + ' type BAC</span><span class="btn sm">Ouvrir →</span></div>' +
        '</a>';
      }
      return '<div class="scard card soon"><div class="sc-top"><span class="glyph">' + esc(s.glyph) + '</span><div><h3>' + esc(s.name) + '</h3></div></div>' +
        '<p class="sc-tag">' + esc(s.tagline) + '</p>' +
        '<div class="sc-foot"><span class="soon-pill">Bientôt</span></div></div>';
    }).join('');
    return crumbs([['Accueil', '#/'], ['Sujets BAC']]) +
      '<section class="hero" style="padding-bottom:10px"><div class="hero-copy"><div class="eyebrow">Sujets officiels</div><h1>Sujets BAC <span class="grad">par matière</span></h1><p class="lead">Sujets officiels du Baccalauréat (principale et contrôle), section Sciences de l\u2019informatique.</p></div></section>' +
      '<section class="sec"><div class="subjects">' + cards + '</div></section>';
  }

  function videoBlockHTML(ch, meta) {
    var vs = ch.videos || [];
    if (!vs.length) return '';
    return vs.map(function (v) {
      var url = 'file:///C:/Users/takib/OneDrive/Desktop/TakiAcademy/' + String(v.file).split(/[\\/]/).map(encodeURIComponent).join('/');
      var drive = 'https://drive.google.com/drive/search?q=' + encodeURIComponent(v.title);
      return '<details class="video-block"><summary>\u{1F3AC} Vid\u00e9o du cours \u2014 ' + esc(v.title) + '</summary>' +
        '<div class="video-player"><video controls preload="none" src="' + url + '"></video></div>' +
        '<a class="btn sm" href="' + drive + '" target="_blank" rel="noopener">Ouvrir dans Drive</a>' +
      '</details>';
    }).join('');
  }

  function exHTML(meta, ch, ex, i) {
    var st = getCh(meta.id, ch.id);
    var done = !!(st && st.ex && st.ex[i]);
    var lvl = ex.level === 'Facile' ? 'f' : (ex.level === 'Moyen' ? 'm' : 'd');
    var artDir = (meta && meta.lang === 'ar') ? ' dir="rtl" lang="ar"' : '';
    return '<article class="ex"' + artDir + '>' +
      '<div class="ex-head"><span class="ex-num">EX ' + pad2(i + 1) + '</span><h3>' + esc(ex.title) + '</h3>' + (ex.level ? '<span class="lvl ' + lvl + '">' + esc(ex.level) + '</span>' : '') + '</div>' +
      prose(ex.statement, pdir(meta)) +
      '<div class="ex-actions">' +
        '<button class="btn sm" data-act="toggle-sol" type="button">Voir la solution</button>' +
        '<label class="done-toggle' + (done ? ' on' : '') + '"><input type="checkbox" data-act="done-ex" data-ex="' + i + '"' + (done ? ' checked' : '') + '><span>' + (done ? 'Exercice fait ✓' : 'Marquer comme fait') + '</span></label>' +
      '</div>' +
      '<div class="sol hidden"><div class="sol-t">Solution détaillée</div>' +
        prose(ex.solution.explain, pdir(meta)) + solCodeHTML(ex.solution) +
      '</div>' +
    '</article>';
  }

  function bacHTML(meta, b, i) {
    var artDir = (meta && meta.lang === 'ar') ? ' dir="rtl" lang="ar"' : '';
    return '<article class="ex bac-ex"' + artDir + '>' +
      '<div class="ex-head"><span class="ex-num">BAC ' + pad2(i + 1) + '</span><h3>' + esc(b.title) + '</h3>' + (b.points ? '<span class="pts">' + esc(b.points) + '</span>' : '') + '</div>' +
      prose(b.statement, pdir(meta)) +
      '<div class="ex-actions"><button class="btn sm" data-act="reveal" type="button">Voir la correction</button></div>' +
      '<div class="cor hidden"><div class="cor-t">Correction détaillée</div>' + prose(b.correction, pdir(meta)) + '</div>' +
    '</article>';
  }

  function quizHTML() {
    var qs = currentQuiz || [], st = quizState;
    var total = qs.length;
    var done = st.answers.filter(function (a) { return a >= 0; }).length;
    var saved = getCh(st.sid, st.cid);
    var bestTxt = (saved && saved.quiz && saved.quiz.total) ? 'Meilleur score : <b>' + saved.quiz.best + '/' + saved.quiz.total + '</b>' : 'Aucun score enregistré';
    var isAr = st.sid === 'philo' || st.sid === 'arabe';
    var rtlAttr = isAr ? ' dir="rtl" lang="ar"' : '';
    var h = '<div class="quiz-top"><span class="quiz-score">' + st.score + ' / ' + total + ' <small>points</small></span>' +
      '<div class="bar"><span style="width:' + (total ? Math.round(done / total * 100) : 0) + '%"></span></div>' +
      '<span class="quiz-best">' + bestTxt + '</span></div><div class="qlist"' + rtlAttr + '>';
    h += qs.map(function (q, qi) {
      var ans = st.answers[qi], answered = ans >= 0;
      var opts = q.options.map(function (o, oi) {
        var cls = 'q-opt';
        if (answered) {
          cls += oi === q.a ? ' good' : (oi === ans ? ' bad' : ' dim');
          if (oi === q.a) cls += ' pulse';
          if (oi === ans && ans !== q.a) cls += ' shake';
        }
        return '<button class="' + cls + '" data-act="answer" data-q="' + qi + '" data-o="' + oi + '" type="button"' + (answered ? ' disabled' : '') + '><span class="key">' + 'ABCD'[oi] + '</span><span>' + o + '</span></button>';
      }).join('');
      var why = answered ? '<div class="q-why"><b>' + (ans === q.a ? 'Correct.' : 'Bonne réponse : ' + 'ABCD'[q.a] + '.') + '</b> ' + (q.why || '') + '</div>' : '';
      return '<div class="q"><div class="q-head"><span class="q-num">Q' + (qi + 1) + '</span><div class="q-text">' + q.q + '</div></div><div class="q-opts">' + opts + '</div>' + why + '</div>';
    }).join('') + '</div>';
    if (st.finished) {
      var pct = total ? st.score / total : 0;
      var msg = pct === 1 ? 'Parfait, tu maîtrises ce chapitre.' : pct >= 0.7 ? 'Très bien. Relis les questions ratées et tu es prêt.' : pct >= 0.5 ? 'Bon départ. Revois le cours sur les points ratés.' : 'Retourne au cours et au résumé, puis recommence ce quiz.';
      h += '<div class="quiz-result' + (pct === 1 ? ' perfect' : '') + '"><span class="qr-score">' + st.score + ' / ' + total + '</span>' +
        '<div class="qr-txt"><b>Quiz terminé.</b> ' + msg + ' Ton score est enregistré dans ce navigateur.</div>' +
        '<button class="btn" data-act="quiz-reset" type="button">Recommencer</button></div>';
    }
    return h;
  }

  function recordQuiz() {
    var st = quizState, n = currentQuiz.length;
    var saved = ensureCh(st.sid, st.cid);
    if (saved.quiz.total !== n) { saved.quiz.total = n; saved.quiz.best = st.score; }
    else if (st.score > saved.quiz.best) saved.quiz.best = st.score;
    persist();
  }

  /* ---------------- interactive figures ---------------- */
  var _figCounter = 0;
  function svgEl(tag, attrs) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in (attrs||{})) e.setAttribute(k, attrs[k]); return e; }
  function initInteractiveFigures() {
    var nodes = document.querySelectorAll('.interactive[data-fig]');
    nodes.forEach(function (node) {
      var kind = node.getAttribute('data-fig');
      var canvas = node.querySelector('.fig-canvas');
      if (!canvas) return;
      var id = 'fig-' + (++_figCounter);
      canvas.id = id;
      var fn = FIG_INIT[kind];
      if (typeof fn === 'function') fn(canvas, id);
    });
  }
  var FIG_INIT = {};

  function mkSlider(parent, label, min, max, step, val, cb) {
    var wrap = document.createElement('div'); wrap.className = 'fig-ctrl';
    var lab = document.createElement('label'); lab.textContent = label + ' : '; 
    var inp = document.createElement('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
    var out = document.createElement('span'); out.className = 'fig-val'; out.textContent = val;
    inp.addEventListener('input', function () { out.textContent = inp.value; cb(parseFloat(inp.value)); });
    wrap.appendChild(lab); wrap.appendChild(inp); wrap.appendChild(out);
    parent.appendChild(wrap);
    return { input: inp, out: out };
  }
  function clearEl(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  // 1. Derivation tangent
  FIG_INIT['deriv-tangent'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 240', width: '100%', height: '240' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var a = 1;
    function draw() {
      // clear svg
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      // axes
      svg.appendChild(svgEl('line', { x1: 20, y1: 220, x2: 300, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      svg.appendChild(svgEl('line', { x1: 160, y1: 20, x2: 160, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      // curve y=x^2 scaled: x in [-3,3] -> px 20..300 (scale 46.67 per unit, center 160), y in [0,9] -> py 220..40 (scale 20 per unit)
      var pts = [];
      for (var i = 0; i <= 60; i++) { var x = -3 + i * 0.1; var y = x * x; pts.push((20 + (x + 3) * (280 / 6)).toFixed(1) + ',' + (220 - y * (180 / 9)).toFixed(1)); }
      svg.appendChild(svgEl('polyline', { points: pts.join(' '), fill: 'none', stroke: '#6a3fb5', 'stroke-width': 2 }));
      var px = 20 + (a + 3) * (280 / 6);
      var py = 220 - a * a * (180 / 9);
      // tangent y = 2a(x-a)+a^2
      var x1 = -3, x2 = 3;
      var y1 = 2 * a * (x1 - a) + a * a;
      var y2 = 2 * a * (x2 - a) + a * a;
      svg.appendChild(svgEl('line', { x1: (20 + (x1 + 3) * (280 / 6)).toFixed(1), y1: (220 - y1 * (180 / 9)).toFixed(1), x2: (20 + (x2 + 3) * (280 / 6)).toFixed(1), y2: (220 - y2 * (180 / 9)).toFixed(1), stroke: '#c43a4a', 'stroke-width': 2 }));
      svg.appendChild(svgEl('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: 5, fill: '#c43a4a' }));
      info.textContent = 'a = ' + a.toFixed(2) + '  |  f(a) = ' + (a * a).toFixed(2) + '  |  f\u2019(a) = ' + (2 * a).toFixed(2);
    }
    mkSlider(wrap, 'a', -3, 3, 0.01, a, function (v) { a = v; draw(); });
    draw();
  };

  // 2. Cubic extrema/inflexion
  FIG_INIT['cubic-extrema'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 240', width: '100%', height: '240' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var a = 1, b = 0, c = 0;
    function f(x) { return a * x * x * x + b * x * x + c * x; }
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(svgEl('line', { x1: 20, y1: 120, x2: 300, y2: 120, stroke: 'currentColor', 'stroke-width': 1 }));
      svg.appendChild(svgEl('line', { x1: 160, y1: 20, x2: 160, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      var pts = [];
      for (var i = 0; i <= 80; i++) { var x = -4 + i * 0.1; var y = f(x); var yy = Math.max(-6, Math.min(6, y)); pts.push((20 + (x + 4) * (280 / 8)).toFixed(1) + ',' + (120 - yy * (100 / 6)).toFixed(1)); }
      svg.appendChild(svgEl('polyline', { points: pts.join(' '), fill: 'none', stroke: '#6a3fb5', 'stroke-width': 2 }));
      // extrema: 3a x^2 + 2b x + c = 0
      var disc = 4 * b * b - 12 * a * c;
      if (a !== 0 && disc >= 0) {
        var x1 = (-2 * b + Math.sqrt(disc)) / (6 * a);
        var x2 = (-2 * b - Math.sqrt(disc)) / (6 * a);
        [x1, x2].forEach(function (xr) {
          if (xr >= -4 && xr <= 4) {
            var pr = svgEl('circle', { cx: (20 + (xr + 4) * (280 / 8)).toFixed(1), cy: (120 - Math.max(-6, Math.min(6, f(xr))) * (100 / 6)).toFixed(1), r: 4, fill: '#c43a4a' });
            svg.appendChild(pr);
          }
        });
      }
      // inflexion x = -b/(3a)
      if (a !== 0) {
        var xi = -b / (3 * a);
        if (xi >= -4 && xi <= 4) {
          svg.appendChild(svgEl('circle', { cx: (20 + (xi + 4) * (280 / 8)).toFixed(1), cy: (120 - Math.max(-6, Math.min(6, f(xi))) * (100 / 6)).toFixed(1), r: 4, fill: '#1f8a5c' }));
        }
      }
      info.textContent = 'f(x) = ' + a + 'x\u00b3 + ' + b + 'x\u00b2 + ' + c + 'x';
    }
    mkSlider(wrap, 'a', -2, 2, 0.01, a, function (v) { a = v || 0.01; draw(); });
    mkSlider(wrap, 'b', -4, 4, 0.01, b, function (v) { b = v; draw(); });
    mkSlider(wrap, 'c', -4, 4, 0.01, c, function (v) { c = v; draw(); });
    draw();
  };

  // 3. Exp/log mirror
  FIG_INIT['exp-log-mirror'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 260', width: '100%', height: '260' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var base = 2;
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      // axes + y=x
      svg.appendChild(svgEl('line', { x1: 30, y1: 230, x2: 290, y2: 230, stroke: 'currentColor', 'stroke-width': 1 }));
      svg.appendChild(svgEl('line', { x1: 30, y1: 30, x2: 30, y2: 230, stroke: 'currentColor', 'stroke-width': 1 }));
      svg.appendChild(svgEl('line', { x1: 30, y1: 230, x2: 230, y2: 30, stroke: '#888', 'stroke-width': 1, 'stroke-dasharray': '4 4' }));
      // exp: y = base^x ; domain [-2,2] -> y range
      var ptsE = [], ptsL = [];
      for (var i = 0; i <= 80; i++) {
        var x = -2 + i * 0.05;
        var y = Math.pow(base, x);
        if (y > 0 && y < 8) ptsE.push((30 + (x + 2) * (260 / 4)).toFixed(1) + ',' + (230 - y * (200 / 8)).toFixed(1));
        var xl = Math.pow(base, x); // point on log: x = base^t -> t = log_base(x); plot log as x->log
      }
      // log: y = log_base(x), x in (0,8)
      for (var j = 0; j <= 80; j++) {
        var xx = 0.1 + j * 0.1;
        if (xx <= 0) continue;
        var yl = Math.log(xx) / Math.log(base);
        if (yl >= -2 && yl <= 2) ptsL.push((30 + (xx) * (260 / 8) - 260 * (0.1/8) ? 0 : 0, 0) , 0);
      }
      // simpler: recompute log points correctly
      ptsL = [];
      for (var j = 0; j <= 160; j++) {
        var xx = 0.05 + j * 0.05;
        var yl = Math.log(xx) / Math.log(base);
        if (yl >= -2 && yl <= 2) ptsL.push((30 + xx * (260 / 8)).toFixed(1) + ',' + (230 - (yl + 2) * (200 / 4)).toFixed(1));
      }
      svg.appendChild(svgEl('polyline', { points: ptsE.join(' '), fill: 'none', stroke: '#6a3fb5', 'stroke-width': 2 }));
      svg.appendChild(svgEl('polyline', { points: ptsL.join(' '), fill: 'none', stroke: '#c43a4a', 'stroke-width': 2 }));
      // track point (1, base) on exp and (base, 1) on log
      svg.appendChild(svgEl('circle', { cx: (30 + 1 * (260 / 8)).toFixed(1), cy: (230 - (base) * (200 / 8)).toFixed(1), r: 4, fill: '#6a3fb5' }));
      svg.appendChild(svgEl('circle', { cx: (30 + base * (260 / 8)).toFixed(1), cy: (230 - 1 * (200 / 8)).toFixed(1), r: 4, fill: '#c43a4a' }));
      info.textContent = 'base a = ' + base.toFixed(2) + '  |  exp_a(1) = ' + base.toFixed(2) + '  |  log_a(a) = 1';
    }
    mkSlider(wrap, 'base a', 1.1, 4, 0.01, base, function (v) { base = v; draw(); });
    draw();
  };

  // 4. Integral area
  FIG_INIT['integral-area'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 240', width: '100%', height: '240' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var a = 0.5, b = 2.5;
    function f(x) { return x * x; }
    function F(x) { return x * x * x / 3; }
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(svgEl('line', { x1: 20, y1: 220, x2: 300, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      svg.appendChild(svgEl('line', { x1: 20, y1: 20, x2: 20, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      // shaded area
      var poly = '20,220';
      for (var i = 0; i <= 40; i++) {
        var x = a + (b - a) * i / 40;
        var y = f(x);
        poly += ' ' + (20 + x * (280 / 6)).toFixed(1) + ',' + (220 - y * (200 / 9)).toFixed(1);
      }
      poly += ' ' + (20 + b * (280 / 6)).toFixed(1) + ',220 ' + (20 + a * (280 / 6)).toFixed(1) + ',220';
      svg.appendChild(svgEl('polygon', { points: poly, fill: 'rgba(106,63,181,0.25)', stroke: 'none' }));
      // curve
      var pts = [];
      for (var i = 0; i <= 60; i++) { var x = i * 0.1; var y = f(x); pts.push((20 + x * (280 / 6)).toFixed(1) + ',' + (220 - y * (200 / 9)).toFixed(1)); }
      svg.appendChild(svgEl('polyline', { points: pts.join(' '), fill: 'none', stroke: '#6a3fb5', 'stroke-width': 2 }));
      // bounds
      svg.appendChild(svgEl('line', { x1: (20 + a * (280 / 6)).toFixed(1), y1: 220, x2: (20 + a * (280 / 6)).toFixed(1), y2: (220 - f(a) * (200 / 9)).toFixed(1), stroke: '#c43a4a', 'stroke-width': 2 }));
      svg.appendChild(svgEl('line', { x1: (20 + b * (280 / 6)).toFixed(1), y1: 220, x2: (20 + b * (280 / 6)).toFixed(1), y2: (220 - f(b) * (200 / 9)).toFixed(1), stroke: '#c43a4a', 'stroke-width': 2 }));
      var val = F(b) - F(a);
      info.textContent = 'a = ' + a.toFixed(2) + '  b = ' + b.toFixed(2) + '  |  \u222B_a^b x\u00b2 dx = ' + val.toFixed(3) + '  |  F(b)-F(a) = ' + val.toFixed(3);
    }
    mkSlider(wrap, 'borne a', 0, 5, 0.01, a, function (v) { a = Math.min(v, b - 0.01); draw(); });
    mkSlider(wrap, 'borne b', 0, 5, 0.01, b, function (v) { b = Math.max(v, a + 0.01); draw(); });
    draw();
  };

  // 5. Sequences
  FIG_INIT['sequences'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 220', width: '100%', height: '220' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var u0 = 1, r = 0.5, mode = 'arith';
    function terms() {
      var t = []; var u = u0;
      for (var i = 0; i < 12; i++) { t.push(u); u = (mode === 'arith') ? u + r : u * r; }
      return t;
    }
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(svgEl('line', { x1: 20, y1: 200, x2: 300, y2: 200, stroke: 'currentColor', 'stroke-width': 1 }));
      svg.appendChild(svgEl('line', { x1: 20, y1: 20, x2: 20, y2: 200, stroke: 'currentColor', 'stroke-width': 1 }));
      var ts = terms();
      var min = Math.min.apply(null, ts), max = Math.max.apply(null, ts);
      var range = (max - min) || 1;
      for (var i = 0; i < ts.length; i++) {
        var x = 20 + i * (280 / 11);
        var y = 200 - ((ts[i] - min) / range) * 160;
        svg.appendChild(svgEl('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 3, fill: '#6a3fb5' }));
        if (i > 0) {
          var py = 200 - ((ts[i - 1] - min) / range) * 160;
          svg.appendChild(svgEl('line', { x1: (20 + (i - 1) * (280 / 11)).toFixed(1), y1: py.toFixed(1), x2: x.toFixed(1), y2: y.toFixed(1), stroke: '#6a3fb5', 'stroke-width': 1 }));
        }
      }
      var hint = (mode === 'arith') ? (Math.abs(r) < 0.001 ? 'converge vers ' + u0.toFixed(2) : (r > 0 ? 'diverge vers +\u221E' : 'diverge (signe alterné)')) : (Math.abs(r) < 1 ? 'converge vers 0' : (Math.abs(r) === 1 ? 'constante' : 'diverge'));
      info.textContent = mode + '  |  u0 = ' + u0.toFixed(2) + '  |  ' + (mode === 'arith' ? 'r = ' + r.toFixed(2) : 'q = ' + r.toFixed(2)) + '  |  limite : ' + hint;
    }
    mkSlider(wrap, 'u0', -5, 5, 0.1, u0, function (v) { u0 = v; draw(); });
    mkSlider(wrap, (mode === 'arith' ? 'r' : 'q'), -2, 2, 0.01, r, function (v) { r = v; draw(); });
    var modeBtn = document.createElement('button'); modeBtn.className = 'btn sm'; modeBtn.textContent = 'Mode : arithmétique';
    modeBtn.addEventListener('click', function () { mode = (mode === 'arith') ? 'geo' : 'arith'; modeBtn.textContent = 'Mode : ' + (mode === 'arith' ? 'arithmétique' : 'géométrique'); draw(); });
    wrap.appendChild(modeBtn);
    draw();
  };

  // 6. Binomial
  FIG_INIT['binomial'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 240', width: '100%', height: '240' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var n = 10, p = 0.5;
    function comb(N, K) { if (K < 0 || K > N) return 0; var r = 1; for (var i = 1; i <= K; i++) r = r * (N - i + 1) / i; return r; }
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(svgEl('line', { x1: 20, y1: 220, x2: 300, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      var probs = [];
      for (var k = 0; k <= n; k++) probs.push(comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k));
      var maxP = Math.max.apply(null, probs) || 1;
      var barW = 280 / (n + 1);
      for (var k = 0; k <= n; k++) {
        var h = probs[k] / maxP * 180;
        svg.appendChild(svgEl('rect', { x: (20 + k * barW + 2).toFixed(1), y: (220 - h).toFixed(1), width: (barW - 4).toFixed(1), height: h.toFixed(1), fill: '#6a3fb5' }));
      }
      var mean = n * p;
      var spread = Math.sqrt(n * p * (1 - p));
      info.textContent = 'n = ' + n + '  p = ' + p.toFixed(2) + '  |  moyenne = ' + mean.toFixed(2) + '  |  écart-type = ' + spread.toFixed(2);
    }
    mkSlider(wrap, 'n', 1, 20, 1, n, function (v) { n = Math.round(v); draw(); });
    mkSlider(wrap, 'p', 0.01, 0.99, 0.01, p, function (v) { p = v; draw(); });
    draw();
  };

  // 7. RC charge/discharge
  FIG_INIT['rc-charge'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 240', width: '100%', height: '240' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var R = 10, C = 1; // R in kohm, C in uF -> tau in ms (scaled)
    function tau() { return R * C; }
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(svgEl('line', { x1: 20, y1: 220, x2: 300, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      svg.appendChild(svgEl('line', { x1: 20, y1: 30, x2: 20, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      var T = tau();
      var ptsC = [], ptsD = [];
      for (var i = 0; i <= 100; i++) {
        var t = i * 0.05 * (5 * T + 1); if (t > 5 * T + 1) t = 5 * T + 1;
        var x = 20 + (t / (5 * T + 1)) * 280;
        var yc = 1 - Math.exp(-t / T);
        var yd = Math.exp(-t / T);
        ptsC.push(x.toFixed(1) + ',' + (220 - yc * 180).toFixed(1));
        ptsD.push(x.toFixed(1) + ',' + (220 - yd * 180).toFixed(1));
      }
      svg.appendChild(svgEl('polyline', { points: ptsC.join(' '), fill: 'none', stroke: '#6a3fb5', 'stroke-width': 2 }));
      svg.appendChild(svgEl('polyline', { points: ptsD.join(' '), fill: 'none', stroke: '#c43a4a', 'stroke-width': 2 }));
      // tau mark
      var xt = 20 + (T / (5 * T + 1)) * 280;
      svg.appendChild(svgEl('line', { x1: xt.toFixed(1), y1: 220, x2: xt.toFixed(1), y2: (220 - (1 - Math.exp(-1)) * 180).toFixed(1), stroke: '#888', 'stroke-width': 1, 'stroke-dasharray': '4 4' }));
      info.textContent = 'R = ' + R + ' k\u03a9  C = ' + C + ' \u00b5F  |  \u03c4 = RC = ' + T.toFixed(1) + ' ms  |  charge (bleu) et décharge (rouge)';
    }
    mkSlider(wrap, 'R (k\u03a9)', 1, 50, 1, R, function (v) { R = v; draw(); });
    mkSlider(wrap, 'C (\u00b5F)', 0.1, 10, 0.1, C, function (v) { C = v; draw(); });
    draw();
  };

  // 8. RLC damping
  FIG_INIT['rlc-damping'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 240', width: '100%', height: '240' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var zeta = 0.2; // damping ratio
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(svgEl('line', { x1: 20, y1: 120, x2: 300, y2: 120, stroke: 'currentColor', 'stroke-width': 1 }));
      var w0 = 1;
      var pts = [];
      for (var i = 0; i <= 200; i++) {
        var t = i * 0.05;
        var x = 20 + (t / 10) * 280;
        var val;
        if (zeta < 1) {
          var wd = w0 * Math.sqrt(1 - zeta * zeta);
          val = Math.exp(-zeta * w0 * t) * Math.cos(wd * t);
        } else if (zeta === 1) {
          val = Math.exp(-w0 * t) * (1 + w0 * t);
        } else {
          var r1 = -w0 * (zeta - Math.sqrt(zeta * zeta - 1));
          var r2 = -w0 * (zeta + Math.sqrt(zeta * zeta - 1));
          val = (Math.exp(r1 * t) - Math.exp(r2 * t)) / (r1 - r2) * w0;
        }
        pts.push(x.toFixed(1) + ',' + (120 - val * 80).toFixed(1));
      }
      svg.appendChild(svgEl('polyline', { points: pts.join(' '), fill: 'none', stroke: '#6a3fb5', 'stroke-width': 2 }));
      var regime = zeta < 1 ? 'pseudo-périodique' : (zeta === 1 ? 'critique' : 'apériodique');
      info.textContent = '\u03b6 = ' + zeta.toFixed(2) + '  |  régime : ' + regime;
    }
    mkSlider(wrap, '\u03b6', 0.05, 2, 0.01, zeta, function (v) { zeta = v; draw(); });
    draw();
  };

  // 9. Forced resonance / filter gain
  FIG_INIT['forced-resonance'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 240', width: '100%', height: '240' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var Q = 5;
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.appendChild(svgEl('line', { x1: 20, y1: 220, x2: 300, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      svg.appendChild(svgEl('line', { x1: 20, y1: 30, x2: 20, y2: 220, stroke: 'currentColor', 'stroke-width': 1 }));
      var pts = [];
      var peakX = 0, peakY = 0;
      for (var i = 0; i <= 200; i++) {
        var r = i / 200 * 3; // ratio f/f0
        var denom = Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(r / Q, 2));
        var gain = 1 / denom;
        var x = 20 + r * (280 / 3);
        var y = 220 - Math.min(gain, 6) * (180 / 6);
        pts.push(x.toFixed(1) + ',' + y.toFixed(1));
        if (gain > peakY) { peakY = gain; peakX = r; }
      }
      svg.appendChild(svgEl('polyline', { points: pts.join(' '), fill: 'none', stroke: '#6a3fb5', 'stroke-width': 2 }));
      // peak mark
      svg.appendChild(svgEl('circle', { cx: (20 + peakX * (280 / 3)).toFixed(1), cy: (220 - Math.min(peakY, 6) * (180 / 6)).toFixed(1), r: 4, fill: '#c43a4a' }));
      // cutoff (gain = 1/sqrt2 of peak) approximated by scanning
      info.textContent = 'Q = ' + Q.toFixed(1) + '  |  pic de résonance à f/f\u2080 = ' + peakX.toFixed(2) + '  |  gain max = ' + peakY.toFixed(2);
    }
    mkSlider(wrap, 'Q', 0.5, 20, 0.1, Q, function (v) { Q = v; draw(); });
    draw();
  };

  // 10. Capacitor/bobine energy
  FIG_INIT['cap-energy'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 200', width: '100%', height: '200' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var C = 2, V = 5; // C in uF, V in V
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var E = 0.5 * C * V * V; // in uJ if C uF, V V
      var maxV = 10, maxE = 0.5 * C * maxV * maxV;
      var h = (E / maxE) * 160;
      svg.appendChild(svgEl('rect', { x: 120, y: (180 - h).toFixed(1), width: 80, height: h.toFixed(1), fill: '#6a3fb5' }));
      svg.appendChild(svgEl('line', { x1: 20, y1: 180, x2: 300, y2: 180, stroke: 'currentColor', 'stroke-width': 1 }));
      info.textContent = 'C = ' + C + ' \u00b5F  V = ' + V + ' V  |  E = \u00bd C V\u00b2 = ' + E.toFixed(1) + ' \u00b5J';
    }
    mkSlider(wrap, 'C (\u00b5F)', 0.1, 10, 0.1, C, function (v) { C = v; draw(); });
    mkSlider(wrap, 'V (V)', 0, 10, 0.1, V, function (v) { V = v; draw(); });
    draw();
  };
  FIG_INIT['coil-energy'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var svg = svgEl('svg', { viewBox: '0 0 320 200', width: '100%', height: '200' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className = 'fig-info'; wrap.appendChild(info);
    var L = 2, I = 3;
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var E = 0.5 * L * I * I;
      var maxI = 10, maxE = 0.5 * L * maxI * maxI;
      var h = (E / maxE) * 160;
      svg.appendChild(svgEl('rect', { x: 120, y: (180 - h).toFixed(1), width: 80, height: h.toFixed(1), fill: '#6a3fb5' }));
      svg.appendChild(svgEl('line', { x1: 20, y1: 180, x2: 300, y2: 180, stroke: 'currentColor', 'stroke-width': 1 }));
      info.textContent = 'L = ' + L + ' H  I = ' + I + ' A  |  E = \u00bd L I\u00b2 = ' + E.toFixed(1) + ' J';
    }
    mkSlider(wrap, 'L (H)', 0.1, 10, 0.1, L, function (v) { L = v; draw(); });
    mkSlider(wrap, 'I (A)', 0, 10, 0.1, I, function (v) { I = v; draw(); });
    draw();
  };


  /* ---- sort animation ---- */
  FIG_INIT['sort-anim'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var ctrl = document.createElement('div'); ctrl.className = 'fig-ctrl-row'; wrap.appendChild(ctrl);
    var sel = document.createElement('select'); sel.className = 'fig-select';
    ['Tri à bulles','Tri par insertion','Tri par sélection','Tri de Shell'].forEach(function (n){ var o=document.createElement('option'); o.textContent=n; o.value=n; sel.appendChild(o); });
    ctrl.appendChild(sel);
    var btnPlay = document.createElement('button'); btnPlay.className='fig-btn'; btnPlay.textContent='Lecture';
    var btnStep = document.createElement('button'); btnStep.className='fig-btn'; btnStep.textContent='Étape';
    var btnReset = document.createElement('button'); btnReset.className='fig-btn'; btnReset.textContent='Réinitialiser';
    ctrl.appendChild(btnPlay); ctrl.appendChild(btnStep); ctrl.appendChild(btnReset);
    var speedWrap = document.createElement('div'); speedWrap.className='fig-ctrl'; ctrl.appendChild(speedWrap);
    var speedLab = document.createElement('label'); speedLab.textContent='Vitesse : '; speedWrap.appendChild(speedLab);
    var speedInp = document.createElement('input'); speedInp.type='range'; speedInp.min=1; speedInp.max=10; speedInp.step=1; speedInp.value=5; speedWrap.appendChild(speedInp);
    var svg = svgEl('svg', { viewBox:'0 0 420 180', width:'100%', height:'180' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className='fig-info'; wrap.appendChild(info);
    var arr = [5,3,8,1,4,7,2,6];
    var orig = arr.slice();
    var algo = 'Tri à bulles';
    var state = null; // {a:[], i,j,phase,done,comparing:[],sorted:[]}
    var timer = null;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function reset() {
      if (timer) { clearInterval(timer); timer=null; btnPlay.textContent='Lecture'; }
      arr = orig.slice();
      state = { a: arr.slice(), i:0, j:0, phase:'start', done:false, comparing:[], sorted:[], msg:'Prêt.' };
      render();
    }
    function stepOnce() {
      if (state.done) { state.msg='Tri terminé.'; render(); return; }
      var a = state.a;
      if (algo === 'Tri à bulles') {
        if (state.i >= a.length-1) { state.done=true; state.msg='Tri terminé.'; render(); return; }
        if (state.j >= a.length-1-state.i) { state.i++; state.j=0; state.msg='Passage '+state.i+' terminé.'; render(); return; }
        state.comparing=[state.j,state.j+1];
        if (a[state.j] > a[state.j+1]) { var t=a[state.j]; a[state.j]=a[state.j+1]; a[state.j+1]=t; state.msg='On compare '+a[state.j+1]+' et '+a[state.j]+' : on échange.'; }
        else { state.msg='On compare '+a[state.j]+' et '+a[state.j+1]+' : pas d\'échange.'; }
        state.j++;
        if (state.j >= a.length-1-state.i) { state.sorted.push(a.length-1-state.i); }
        render();
      } else if (algo === 'Tri par insertion') {
        if (state.i >= a.length) { state.done=true; state.msg='Tri terminé.'; render(); return; }
        if (state.phase === 'start') {
          state.key = a[state.i]; state.j = state.i-1; state.phase='shift'; state.msg='On insère '+state.key+'.'; render(); return;
        }
        if (state.j >=0 && a[state.j] > state.key) {
          state.comparing=[state.j,state.j+1];
          a[state.j+1]=a[state.j]; state.j--; state.msg='On décale '+a[state.j+1]+' vers la droite.'; render(); return;
        }
        a[state.j+1]=state.key; state.phase='start'; state.i++; state.msg=state.key+' est à sa place.'; state.sorted.push(state.i-1); render();
      } else if (algo === 'Tri par sélection') {
        if (state.i >= a.length-1) { state.done=true; state.msg='Tri terminé.'; render(); return; }
        if (state.phase === 'start') {
          state.minIdx=state.i; state.j=state.i+1; state.phase='scan'; state.msg='On cherche le minimum à partir de la position '+state.i+'.'; render(); return;
        }
        if (state.j < a.length) {
          state.comparing=[state.minIdx,state.j];
          if (a[state.j] < a[state.minIdx]) { state.minIdx=state.j; state.msg=a[state.j]+' est le nouveau minimum.'; }
          else { state.msg='On compare avec '+a[state.j]+'.'; }
          state.j++; render(); return;
        }
        if (state.minIdx !== state.i) { var t=a[state.i]; a[state.i]=a[state.minIdx]; a[state.minIdx]=t; state.msg='On échange '+a[state.minIdx]+' et '+a[state.i]+'.'; }
        else { state.msg=a[state.i]+' est déjà à sa place.'; }
        state.sorted.push(state.i); state.i++; state.phase='start'; render();
      } else if (algo === 'Tri de Shell') {
        if (state.gap === undefined) { state.gap = Math.floor(a.length/2); state.i = state.gap; state.phase='start'; }
        if (state.gap < 1) { state.done=true; state.msg='Tri terminé.'; render(); return; }
        if (state.i >= a.length) { state.gap = Math.floor(state.gap/2); state.i = state.gap; state.phase='start'; if (state.gap<1){state.done=true;state.msg='Tri terminé.';} render(); return; }
        if (state.phase === 'start') { state.key=a[state.i]; state.j=state.i-state.gap; state.phase='shift'; state.msg='Écart '+state.gap+' : on insère '+state.key+'.'; render(); return; }
        if (state.j >=0 && a[state.j] > state.key) {
          state.comparing=[state.j,state.j+state.gap];
          a[state.j+state.gap]=a[state.j]; state.j-=state.gap; state.msg='On décale.'; render(); return;
        }
        a[state.j+state.gap]=state.key; state.phase='start'; state.i++; state.msg=state.key+' est à sa place.'; render();
      }
    }
    function render() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var a = state.a; var n = a.length;
      var bw = 420 / (n+1);
      for (var k=0;k<n;k++) {
        var x = 20 + k*bw; var h = a[k]*18;
        var fill = '#6a3fb5';
        if (state.sorted.indexOf(k)>=0) fill='#2e7d32';
        if (state.comparing && (state.comparing[0]===k || state.comparing[1]===k)) fill='#c62828';
        svg.appendChild(svgEl('rect', { x:x.toFixed(1), y:(170-h).toFixed(1), width:(bw-4).toFixed(1), height:h.toFixed(1), fill:fill, rx:3 }));
        var txt = svgEl('text', { x:(x+bw/2-2).toFixed(1), y:'165', 'font-size':'11', fill:'currentColor' }); txt.textContent=a[k]; svg.appendChild(txt);
      }
      info.textContent = state.msg;
    }
    sel.addEventListener('change', function(){ algo=sel.value; reset(); });
    btnStep.addEventListener('click', stepOnce);
    btnReset.addEventListener('click', reset);
    if (reduced) { btnPlay.style.display='none'; }
    btnPlay.addEventListener('click', function(){
      if (reduced) { stepOnce(); return; }
      if (timer) { clearInterval(timer); timer=null; btnPlay.textContent='Lecture'; return; }
      btnPlay.textContent='Pause';
      timer = setInterval(stepOnce, 1100 - (parseInt(speedInp.value,10)*100));
    });
    speedInp.addEventListener('input', function(){ if (timer){ clearInterval(timer); timer=setInterval(stepOnce, 1100 - (parseInt(speedInp.value,10)*100)); } });
    reset();
    if (reduced) { /* no autoplay; stepping only */ }
  };

  /* ---- recursion stack ---- */
  FIG_INIT['recursion-stack'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var ctrl = document.createElement('div'); ctrl.className='fig-ctrl-row'; wrap.appendChild(ctrl);
    var sel = document.createElement('select'); sel.className='fig-select';
    ['Factorielle','Fibonacci','Somme des chiffres'].forEach(function(n){var o=document.createElement('option');o.textContent=n;o.value=n;sel.appendChild(o);});
    ctrl.appendChild(sel);
    var nLab = document.createElement('label'); nLab.textContent=' n = '; ctrl.appendChild(nLab);
    var nInp = document.createElement('input'); nInp.type='number'; nInp.min=0; nInp.max=8; nInp.value=4; nInp.className='fig-num'; ctrl.appendChild(nInp);
    var btnStep = document.createElement('button'); btnStep.className='fig-btn'; btnStep.textContent='Étape';
    var btnReset = document.createElement('button'); btnReset.className='fig-btn'; btnReset.textContent='Réinitialiser';
    ctrl.appendChild(btnStep); ctrl.appendChild(btnReset);
    var svg = svgEl('svg', { viewBox:'0 0 420 260', width:'100%', height:'260' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className='fig-info'; wrap.appendChild(info);
    var algo='Factorielle'; var n=4;
    var frames=[]; // {name,args,phase:'call'|'return',ret}
    var idx=0; var calls=0;
    function build() {
      frames=[]; idx=0; calls=0;
      if (algo==='Factorielle') {
        function rec(k){ calls++; frames.push({name:'fact',arg:k,phase:'call'}); if(k<=1){ frames.push({name:'fact',arg:k,phase:'return',ret:1}); return; } rec(k-1); frames.push({name:'fact',arg:k,phase:'return',ret:null}); }
        rec(n);
        // fix returns
        var st=[]; 
        // recompute properly
        frames=[]; calls=0;
        function fact(k){
          calls++;
          frames.push({name:'fact',arg:k,phase:'call'});
          if(k<=1){ frames.push({name:'fact',arg:k,phase:'return',ret:1}); return 1; }
          var r=fact(k-1); var val=k*r;
          frames.push({name:'fact',arg:k,phase:'return',ret:val}); return val;
        }
        fact(n);
      } else if (algo==='Fibonacci') {
        frames=[]; calls=0;
        function fib(k){
          calls++;
          frames.push({name:'fib',arg:k,phase:'call'});
          if(k<=1){ frames.push({name:'fib',arg:k,phase:'return',ret:k}); return k; }
          var a=fib(k-1); var b=fib(k-2); var val=a+b;
          frames.push({name:'fib',arg:k,phase:'return',ret:val}); return val;
        }
        fib(n);
      } else {
        frames=[]; calls=0;
        function somme(k){ calls++; frames.push({name:'somme',arg:k,phase:'call'}); if(k<10){ frames.push({name:'somme',arg:k,phase:'return',ret:k}); return k; } var r=somme(Math.floor(k/10)); var val=r+(k%10); frames.push({name:'somme',arg:k,phase:'return',ret:val}); return val; }
        somme(n<10?n: (n+10));
      }
    }
    function render() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      // stack = calls not yet returned up to idx
      var stack=[];
      for (var i=0;i<=idx && i<frames.length;i++){
        if(frames[i].phase==='call') stack.push(frames[i]);
        else if(frames[i].phase==='return') { if(stack.length) stack.pop(); }
      }
      // draw stack
      var y=240;
      for (var s=0;s<stack.length;s++){
        var f=stack[s];
        var r=svgEl('rect',{x:60,y:(y-24*s-20),width:200,height:22,fill:'#6a3fb5',rx:4});
        svg.appendChild(r);
        var t=svgEl('text',{x:70,y:(y-24*s-6),'font-size':'12',fill:'#fff'}); t.textContent=f.name+'('+f.arg+')'; svg.appendChild(t);
      }
      var cur = (idx<frames.length)? frames[idx] : null;
      var msg = cur ? (cur.phase==='call' ? 'Appel '+cur.name+'('+cur.arg+')' : 'Retour '+cur.ret+' pour '+cur.name+'('+cur.arg+')') : 'Terminé.';
      info.textContent = msg + '   |   appels : '+calls;
      // show last return value big
      if (cur && cur.phase==='return') {
        var rt=svgEl('text',{x:300,y:40,'font-size':'18',fill:'#2e7d32'}); rt.textContent='= '+cur.ret; svg.appendChild(rt);
      }
    }
    function stepOnce(){ if(idx<frames.length){ idx++; render(); } }
    function reset(){ n=parseInt(nInp.value,10)||0; algo=sel.value; build(); idx=0; render(); }
    sel.addEventListener('change',reset); nInp.addEventListener('change',reset);
    btnStep.addEventListener('click',stepOnce);
    btnReset.addEventListener('click',reset);
    reset();
  };

  /* ---- binary search ---- */
  FIG_INIT['binary-search'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var ctrl = document.createElement('div'); ctrl.className='fig-ctrl-row'; wrap.appendChild(ctrl);
    var btnStep = document.createElement('button'); btnStep.className='fig-btn'; btnStep.textContent='Étape';
    var btnReset = document.createElement('button'); btnReset.className='fig-btn'; btnReset.textContent='Réinitialiser';
    ctrl.appendChild(btnStep); ctrl.appendChild(btnReset);
    var targetLab = document.createElement('label'); targetLab.textContent=' Cible : '; ctrl.appendChild(targetLab);
    var targetInp = document.createElement('input'); targetInp.type='number'; targetInp.value=7; targetInp.className='fig-num'; ctrl.appendChild(targetInp);
    var svg = svgEl('svg', { viewBox:'0 0 420 160', width:'100%', height:'160' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className='fig-info'; wrap.appendChild(info);
    var arr=[1,3,5,7,9,11,13,15,17,19];
    var lo=0,hi=arr.length-1,mid=-1,done=false,found=-1,discarded=[];
    function reset(){ lo=0; hi=arr.length-1; mid=-1; done=false; found=-1; discarded=[]; info.textContent='Intervalle initial ['+lo+','+hi+']. Cible = '+targetInp.value+'.'; render(); }
    function stepOnce(){
      if(done) return;
      if(lo>hi){ done=true; info.textContent='Non trouvé.'; render(); return; }
      mid=Math.floor((lo+hi)/2);
      var t=parseInt(targetInp.value,10);
      info.textContent='low='+lo+' mid='+mid+' high='+hi+'  →  a[mid]='+arr[mid];
      if(arr[mid]===t){ found=mid; done=true; }
      else if(arr[mid]<t){ for(var k=lo;k<=mid;k++) discarded.push(k); lo=mid+1; }
      else { for(var k=mid;k<=hi;k++) discarded.push(k); hi=mid-1; }
      render();
    }
    function render(){
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var n=arr.length; var bw=420/(n+1);
      for(var k=0;k<n;k++){
        var x=20+k*bw;
        var fill='#6a3fb5';
        if(discarded.indexOf(k)>=0) fill='#444';
        if(k===mid) fill='#c62828';
        if(k===found) fill='#2e7d32';
        svg.appendChild(svgEl('rect',{x:x.toFixed(1),y:'40',width:(bw-4).toFixed(1),height:'60',fill:fill,rx:3}));
        var tx=svgEl('text',{x:(x+bw/2-4).toFixed(1),y:'75','font-size':'12',fill:'#fff'}); tx.textContent=arr[k]; svg.appendChild(tx);
        var ix=svgEl('text',{x:(x+bw/2-4).toFixed(1),y:'115','font-size':'10',fill:'currentColor'}); ix.textContent=k; svg.appendChild(ix);
      }
      // low/high markers
      if(!done || found>=0){
        var loX=20+lo*bw+bw/2; var hiX=20+hi*bw+bw/2;
        if(lo<=hi && lo<arr.length && hi>=0){
          var l=svgEl('text',{x:(loX-6).toFixed(1),y:'30','font-size':'11',fill:'#f9a825'}); l.textContent='low'; svg.appendChild(l);
          var h=svgEl('text',{x:(hiX-8).toFixed(1),y:'30','font-size':'11',fill:'#f9a825'}); h.textContent='high'; svg.appendChild(h);
        }
      }
      if(mid>=0 && mid<arr.length){
        var m=svgEl('text',{x:(20+mid*bw+bw/2-6).toFixed(1),y:'22','font-size':'11',fill:'#c62828'}); m.textContent='mid'; svg.appendChild(m);
      }
    }
    btnStep.addEventListener('click',stepOnce);
    btnReset.addEventListener('click',reset);
    targetInp.addEventListener('change',reset);
    reset();
  };

  /* ---- files diagram ---- */
  FIG_INIT['files-diagram'] = function (canvas) {
    clearEl(canvas);
    var wrap = document.createElement('div'); canvas.appendChild(wrap);
    var ctrl = document.createElement('div'); ctrl.className='fig-ctrl-row'; wrap.appendChild(ctrl);
    var btnStep = document.createElement('button'); btnStep.className='fig-btn'; btnStep.textContent='Étape';
    var btnReset = document.createElement('button'); btnReset.className='fig-btn'; btnReset.textContent='Réinitialiser';
    ctrl.appendChild(btnStep); ctrl.appendChild(btnReset);
    var svg = svgEl('svg', { viewBox:'0 0 420 220', width:'100%', height:'220' }); wrap.appendChild(svg);
    var info = document.createElement('div'); info.className='fig-info'; wrap.appendChild(info);
    var steps = [
      {t:'Ouvrir le fichier', d:'f = open("data.txt","r")', n:'Le fichier est prêt.'},
      {t:'Lire le contenu', d:'texte = f.read()', n:'Les données sont en mémoire.'},
      {t:'Traiter les données', d:'lignes = texte.splitlines()', n:'Les données sont analysées.'},
      {t:'Écrire le résultat', d:'g = open("out.txt","w"); g.write(...)', n:'Le résultat est enregistré.'},
      {t:'Fermer les fichiers', d:'f.close(); g.close()', n:'Les ressources sont libérées.'}
    ];
    var idx=0;
    function render() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var x=40;
      for (var i=0;i<steps.length;i++){
        var y=30+i*36;
        var fill = (i<idx)?'#2e7d32' : (i===idx?'#c62828':'#6a3fb5');
        svg.appendChild(svgEl('rect',{x:x,y:y,width:340,height:28,fill:fill,rx:6,opacity:i<=idx?1:0.4}));
        var t=svgEl('text',{x:x+12,y:y+18,'font-size':'13',fill:'#fff'}); t.textContent=(i+1)+'. '+steps[i].t; svg.appendChild(t);
        if (i<steps.length-1) {
          svg.appendChild(svgEl('line',{x1:x+170,y1:y+28,x2:x+170,y2:y+36,stroke:'currentColor','stroke-width':1}));
        }
      }
      var cur = steps[Math.min(idx,steps.length-1)];
      info.textContent = cur.d + '   →   ' + cur.n;
    }
    function stepOnce(){ if(idx<steps.length-1) idx++; render(); }
    function reset(){ idx=0; render(); }
    btnStep.addEventListener('click',stepOnce);
    btnReset.addEventListener('click',reset);
    reset();
  };

  function viewChapter(meta, subj, cid, tabRaw) {
    var chs = subj.chapters || [];
    var idx = -1;
    chs.forEach(function (c, i) { if (c.id === cid) idx = i; });
    if (idx < 0) return viewNotFound();
    var ch = chs[idx];
    var tabs = ['resume', 'cours', 'exercices', 'quiz', 'bac'];
    var tab = tabs.indexOf(tabRaw) >= 0 ? tabRaw : 'resume';
    ctx = { sid: meta.id, cid: ch.id, pid: null };
    document.title = 'Ch. ' + pad2(ch.num) + ' · ' + ch.title + ' — ' + meta.short;
    var st = getCh(meta.id, ch.id) || { read: false, ex: {}, quiz: { best: 0, total: 0 } };
    var nEx = (ch.exercises || []).length, nQ = (ch.quiz || []).length, nBac = (ch.bac || []).length;
    var prev = chs[idx - 1], next = chs[idx + 1];
    var readText = flatText(ch.summary || []) + ' ' + flatText(ch.cours || []);
    var readWords = String(readText).split(/\s+/).filter(Boolean).length;
    var readMin = Math.max(1, Math.round(readWords / 200));
    var tabsSat = { resume: 'Résumé', cours: 'Cours', exercices: 'Exercices <i>' + nEx + '</i>', quiz: 'Quiz <i>' + nQ + '</i>', bac: 'BAC <i>' + nBac + '</i>' };
    var tabBar = '<div class="tabs">' + tabs.map(function (k) {
      var extra = k === 'cours' && st.read ? '<span class="tick">✓</span>' : '';
      return '<a class="tab' + (k === tab ? ' on' : '') + '" data-tab="' + k + '" href="#/' + meta.id + '/' + ch.id + '/' + k + '">' + tabsSat[k] + extra + '</a>';
    }).join('') + '</div>';

    var body = '';
    if (tab === 'resume') {
      body = prose(ch.summary, pdir(meta)) +
        '<div class="end-actions"><a class="btn primary" href="#/' + meta.id + '/' + ch.id + '/cours">Lire le cours complet →</a><span class="sp"></span><a class="btn" href="#/' + meta.id + '/' + ch.id + '/quiz">Tester avec le quiz</a></div>';
    } else if (tab === 'cours') {
      body = prose(ch.cours, pdir(meta)) +
        '<div class="end-actions"><button class="btn' + (st.read ? ' on' : '') + '" data-act="read-toggle" type="button">' + (st.read ? '✓ Chapitre lu' : 'Marquer ce chapitre comme lu') + '</button><span class="sp"></span>' +
        (next ? '<a class="btn primary" href="#/' + meta.id + '/' + next.id + '/resume">Chapitre suivant : ' + esc(next.title) + ' →</a>' : '<a class="btn primary" href="#/' + meta.id + '/bac">Aller aux sujets BAC →</a>') + '</div>';
    } else if (tab === 'exercices') {
      var dn = exDoneCount(st);
      body = '<div class="panel-head"><span class="ph-title">Exercices corrigés</span><span class="ph-meta" id="exMeta">' + dn + ' / ' + nEx + ' exercices faits</span></div>' +
        '<div class="exlist">' + (ch.exercises || []).map(function (ex, i) { return exHTML(meta, ch, ex, i); }).join('') + '</div>';
    } else if (tab === 'quiz') {
      currentQuiz = ch.quiz || []; currentCh = ch;
      quizState = { sid: meta.id, cid: ch.id, answers: currentQuiz.map(function () { return -1; }), score: 0, finished: false };
      body = '<div class="panel-head"><span class="ph-title">Quiz du chapitre</span><span class="ph-meta">' + nQ + ' questions · une seule bonne réponse</span></div><div id="quizRoot">' + quizHTML() + '</div>';
    } else {
      body = '<div class="panel-head"><span class="ph-title">Exercices type BAC du chapitre</span><span class="ph-meta">Sujets d\u2019entraînement avec correction</span></div>' +
        (ch.bac || []).map(function (b, i) { return bacHTML(meta, b, i); }).join('');
    }

    var pn = '<div class="prevnext">' +
      (prev ? '<a class="pn prev" href="#/' + meta.id + '/' + prev.id + '/resume"><span>← Chapitre précédent</span><b>' + pad2(prev.num) + ' · ' + esc(prev.title) + '</b></a>' : '<span class="pn empty"></span>') +
      (next ? '<a class="pn next" href="#/' + meta.id + '/' + next.id + '/resume"><span>Chapitre suivant →</span><b>' + pad2(next.num) + ' · ' + esc(next.title) + '</b></a>' : '<a class="pn next" href="#/' + meta.id + '/bac"><span>Pour finir →</span><b>Sujets BAC</b></a>') +
    '</div>';

    activity.lastOpened = { sid: meta.id, cid: ch.id, tab: tab, title: ch.title, short: meta.short || meta.name, ts: Date.now() };
    saveActivity();
    recordActivity('open');
    return crumbs([['Accueil', '#/'], [meta.name, '#/' + meta.id], ['Chapitre ' + pad2(ch.num)]]) +
      '<div class="chap-head">' +
        '<div class="kicker">Chapitre ' + pad2(ch.num) + ' · ' + esc(meta.short || meta.name) + '</div>' +
        '<h1><span class="num">' + pad2(ch.num) + '</span>' + esc(ch.title) + '</h1>' +
        (ch.subtitle ? '<p class="sub">' + esc(ch.subtitle) + ' <span class="read-time">· ~' + readMin + ' min de lecture</span></p>' : '<p class="sub"><span class="read-time">~' + readMin + ' min de lecture</span></p>') +
      '</div>' + tabBar +
      '<section class="card panel">' + body + '</section>' + pn;
  }

  function viewBac(meta, subj) {
    document.title = 'Sujets BAC · ' + meta.name + ' — BAC Info';
    ctx = { sid: meta.id, cid: null, pid: null };
    var st = subjStats(meta.id);
    var sujets = (window.BAC && window.BAC.sujets && window.BAC.sujets[meta.id]) || null;
    if (sujets) {
      var years = [];
      sujets.forEach(function (p) { if (years.indexOf(p.year) < 0) years.push(p.year); });
      years.sort(function (a, b) { return b - a; });
      var groups = {};
      years.forEach(function (y) { groups[y] = []; });
      sujets.forEach(function (p) {
        if (!groups[p.year]) { groups[p.year] = []; years.push(p.year); }
        groups[p.year].push(p);
      });
      years.sort(function (a, b) { return b - a; });

      function paperCard(p) {
        var pid = p.year + '-' + p.session;
        var pp = getPaper(meta.id, pid), done = !!(pp && pp.done);
        var sessionLabel = p.session === 'principale' ? 'Principale' : 'Contrôle';
        var sessionChip = p.session === 'principale'
          ? '<span class="chip" style="background:rgba(201,162,39,.15);border-color:rgba(201,162,39,.35);color:var(--accent)">Principale</span>'
          : '<span class="chip dim">Contrôle</span>';
        var hasReader = !!(window.READER_IDS && READER_IDS[meta.id] && READER_IDS[meta.id][pid]);
        var corrId = pid + '-corrige';
        var hasCorrReader = !!(window.READER_IDS && READER_IDS[meta.id] && READER_IDS[meta.id][corrId]);
        var readBtn = hasReader
          ? '<a class="btn sm primary" href="#/sujet/' + meta.id + '/' + pid + '" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;line-height:1.3"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 0 4 19.5v-15A2.5 2.5 0 0 0 6.5 2z"/></svg>Lire</a>'
          : '';
        var corrBtn = hasCorrReader
          ? '<a class="btn sm" href="#/sujet/' + meta.id + '/' + corrId + '" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;line-height:1.3"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 0 4 19.5v-15A2.5 2.5 0 0 0 6.5 2z"/></svg>Corrigé</a>'
          : '<span style="font-size:12px;color:var(--dim)">Corrigé : non disponible</span>';
        var doneToggle = '<label class="done-toggle' + (done ? ' on' : '') + '"><input type="checkbox" data-act="done-paper" data-pid="' + esc(pid) + '"' + (done ? ' checked' : '') + '><svg class="check" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>Traité</span></label>';
        return '<div class="paper-card' + (done ? ' done' : '') + '" data-year="' + p.year + '" data-session="' + p.session + '">' +
          '<div style="font-size:24px;font-weight:800;min-width:56px;text-align:center;color:var(--text);letter-spacing:-.5px">' + p.year + '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex:1;min-width:0">' + sessionChip + readBtn + corrBtn + '</div>' +
          '<div>' + doneToggle + '</div>' +
        '</div>';
      }

      var listHtml = years.map(function (y) {
        var ps = groups[y] || [];
        var doneCount = ps.filter(function (p) { var pp = getPaper(meta.id, p.year + '-' + p.session); return !!(pp && pp.done); }).length;
        return '<div style="margin-bottom:20px">' +
          '<div style="display:flex;align-items:baseline;gap:8px;margin-bottom:8px;padding:0 4px">' +
            '<span style="font-size:16px;font-weight:700;color:var(--text)">' + y + '</span>' +
            '<span style="font-size:12px;color:var(--dim)">' + ps.length + ' sujet' + (ps.length > 1 ? 's' : '') + (doneCount ? ' · ' + doneCount + ' traité' + (doneCount > 1 ? 's' : '') : '') + '</span>' +
          '</div>' +
          ps.map(paperCard).join('') +
        '</div>';
      }).join('');

      var yearOpts = '<option value="all">Toutes les années</option>' + years.map(function (y) { return '<option value="' + y + '">' + y + '</option>'; }).join('');
      var progressPct = st.papersTotal ? Math.round(st.papersDone / st.papersTotal * 100) : 0;
      var html = crumbs([['Accueil', '#/'], [meta.name, '#/' + meta.id], ['Sujets BAC']]) +
        '<section class="card shead">' +
          '<div class="shead-main">' +
            '<span class="glyph lg">' + esc(meta.glyph) + '</span>' +
            '<div><h1>Sujets BAC — ' + esc(meta.name) + '</h1>' +
            '<p class="lead">Sujets officiels du Baccalauréat (session principale et contrôle), section Sciences de l\\u2019informatique. Le corrigé officiel est fourni quand il est publié.</p>' +
            '<div class="chips"><span class="chip">' + sujets.length + ' sujets</span><span class="chip dim">' + st.papersDone + ' / ' + st.papersTotal + ' traités</span></div></div>' +
          '</div>' +
          '<div class="shead-side"><div class="hc-top"><span class="hc-label">Sujets traités</span><span class="hc-pct">' + st.papersDone + '/' + st.papersTotal + '</span></div><div class="bar"><span style="width:' + progressPct + '%"></span></div></div>' +
        '</section>' +
        '<section class="card" style="margin-top:16px;padding:16px">' +
          '<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap">' +
            '<div style="flex:1;min-width:200px">' +
              '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--dim);margin-bottom:4px"><span>Progression</span><span>' + st.papersDone + ' / ' + st.papersTotal + ' traités</span></div>' +
              '<div class="bar"><span style="width:' + progressPct + '%"></span></div>' +
            '</div>' +
          '</div>' +
          '<div class="sujets-filters" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px">' +
            '<label style="font-size:12px;color:var(--dim)">Session <select id="bacSessionFilter" class="fig-select" style="margin-left:6px"><option value="all">Toutes</option><option value="principale">Principale</option><option value="controle">Contrôle</option></select></label>' +
            '<label style="font-size:12px;color:var(--dim)">Année <select id="bacYearFilter" class="fig-select" style="margin-left:6px">' + yearOpts + '</select></label>' +
          '</div>' +
          '<div id="bacRows">' + listHtml + '</div>' +
        '</section>';
      setTimeout(function () {
        var sf = document.getElementById('bacSessionFilter');
        var yf = document.getElementById('bacYearFilter');
        function apply() {
          var s = sf ? sf.value : 'all';
          var y = yf ? yf.value : 'all';
          var cards = document.querySelectorAll('#bacRows .paper-card');
          cards.forEach(function (c) {
            var ok = (s === 'all' || c.getAttribute('data-session') === s) && (y === 'all' || c.getAttribute('data-year') === y);
            c.style.display = ok ? '' : 'none';
          });
          // hide year headings with no visible cards
          document.querySelectorAll('#bacRows > div').forEach(function (g) {
            var visible = Array.from(g.querySelectorAll('.paper-card')).some(function (c) { return c.style.display !== 'none'; });
            g.style.display = visible ? '' : 'none';
          });
        }
        if (sf) sf.addEventListener('change', apply);
        if (yf) yf.addEventListener('change', apply);
      }, 0);
      return html;
    }
    var P = subj.papers || {};
    var list = P.list || [];
    var cards = list.map(function (p) {
      var pp = getPaper(meta.id, p.id), done = !!(pp && pp.done);
      var parts = (p.parts || []).map(function (pt) { return '<span><em>' + esc(pt.title) + '</em><i>' + esc(pt.points || '') + '</i></span>'; }).join('');
      return '<a class="pcard card' + (p.kind === 'pratique' ? ' wide' : '') + '" href="#/' + meta.id + '/bac/' + p.id + '">' +
        '<span class="chip kind' + (p.kind === 'pratique' ? '' : '') + '">' + esc(p.badge || 'Sujet d\u2019entraînement') + '</span>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p class="psub">' + esc(p.subtitle || '') + '</p>' +
        '<div class="pmeta"><span>Durée <b>' + esc(p.duration) + '</b></span><span>Coefficient <b>' + esc(p.coef) + '</b></span><span>Barème <b>' + esc(p.bareme) + '</b></span></div>' +
        '<div class="pparts">' + parts + '</div>' +
        '<div class="pfoot"><span class="chip' + (done ? '' : ' dim') + '">' + (done ? 'Traité ✓' : 'À faire') + '</span><span class="btn sm">Ouvrir le sujet →</span></div>' +
      '</a>';
    }).join('');
    return crumbs([['Accueil', '#/'], [meta.name, '#/' + meta.id], ['Sujets BAC']]) +
      '<section class="card shead">' +
        '<div class="shead-main">' +
          '<span class="glyph lg">' + esc(meta.glyph) + '</span>' +
          '<div><h1>Sujets BAC — ' + esc(meta.name) + '</h1>' +
          '<p class="lead">' + esc(P.introText || 'Sujets d\u2019entraînement au format de l\u2019épreuve, avec barème et correction complète.') + '</p>' +
          '<div class="chips"><span class="chip">' + list.length + ' sujets</span><span class="chip dim">' + st.papersDone + ' / ' + st.papersTotal + ' traités</span></div></div>' +
        '</div>' +
        '<div class="shead-side"><div class="hc-top"><span class="hc-label">Sujets traités</span><span class="hc-pct">' + st.papersDone + '/' + st.papersTotal + '</span></div><div class="bar"><span style="width:' + (st.papersTotal ? Math.round(st.papersDone / st.papersTotal * 100) : 0) + '%"></span></div><p style="font-size:12.5px;color:var(--dim);line-height:1.55">Coche « Sujet traité » en bas d\u2019un sujet pour le retrouver ici.</p></div>' +
      '</section>' +
      (P.intro ? prose(P.intro) : '') +
      '<div class="paper-grid" style="margin-top:16px">' + cards + '</div>';
  }

  function viewSujet(sid, pid) {
    var meta = null;
    CFG.subjects.forEach(function (s) { if (s.id === sid) meta = s; });
    if (!meta) return viewNotFound();
    document.title = 'Lecture — ' + pid + ' — BAC Info';
    ctx = { sid: sid, cid: null, pid: pid };
    var count = (window.READER_IDS && READER_IDS[sid] && READER_IDS[sid][pid]) ? READER_IDS[sid][pid] : 0;
    var html = crumbs([['Accueil', '#/'], [meta.name, '#/' + meta.id], ['Sujets BAC', '#/' + sid + '/bac'], [pid]]) +
      '<section class="card shead">' +
        '<div class="shead-main">' +
          '<span class="glyph lg">' + esc(meta.glyph) + '</span>' +
          '<div><h1>Lecture du sujet — ' + esc(pid) + '</h1>' +
          '<p class="lead">Images des pages (figures, tableaux, annexes inclus).</p>' +
          '<div class="chips"><a class="btn sm" href="#/' + sid + '/bac">← Tous les sujets</a></div></div>' +
        '</div>' +
      '</section>' +
      '<div id="sujetReader" style="margin-top:16px"><p class="lead">Chargement…</p></div>';
    setTimeout(function () {
      var root = document.getElementById('sujetReader');
      if (!root) return;
      if (!count) { root.innerHTML = '<p class="lead">Aucune page disponible pour ce sujet.</p>'; return; }
      var pages = [];
      for (var i = 1; i <= count; i++) pages.push({ num: i, image: 'sujets/' + sid + '/pages/' + pid + '/p' + i + '.jpg' });
      var total = pages.length;
      var cur = 1;
      function pageImg(p) {
        return '<figure class="reader-page" data-page="' + p.num + '" style="text-align:center;margin:0 0 16px">' +
          '<img src="' + p.image + '" alt="Page ' + p.num + '" class="reader-img" style="max-width:100%;height:auto;border:1px solid var(--border);border-radius:8px;background:#fff" onerror="this.outerHTML=\'<div style=\\\'padding:24px;text-align:center;color:#555;background:#f5f5f5;border-radius:8px\\\'>Image de la page ' + p.num + ' indisponible</div>\'">' +
          '<figcaption style="font-size:12px;color:var(--dim);margin-top:6px">Page ' + p.num + ' / ' + total + '</figcaption>' +
        '</figure>';
      }
      var out = '<div class="reader-toolbar" style="position:sticky;top:var(--header-h,68px);z-index:40;display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:12px;padding:8px 10px;background:rgba(11,8,20,.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid var(--line2);border-radius:10px;box-shadow:0 4px 14px rgba(0,0,0,.25)">' +
        '<button class="btn sm" id="readerPrev" type="button" aria-label="Page précédente"><span class="r-arr">←</span><span class="r-lbl"> Précédente</span></button>' +
        '<span id="readerIndicator" style="font-weight:700;white-space:nowrap">Page 1 / ' + total + '</span>' +
        '<button class="btn sm" id="readerNext" type="button" aria-label="Page suivante"><span class="r-lbl">Suivante </span><span class="r-arr">→</span></button>' +
        '<span style="flex:1"></span>' +
        '<button class="btn sm" id="readerZoomOut" type="button" aria-label="Zoom arrière">−</button>' +
        '<button class="btn sm" id="readerFit" type="button"><span class="r-fit-full">Pleine largeur</span><span class="r-fit-short">Largeur</span></button>' +
        '<button class="btn sm" id="readerZoomIn" type="button" aria-label="Zoom avant">+</button>' +
      '</div>' +
      '<div id="readerPages" style="background:var(--panel);border-radius:var(--radius);padding:16px">' +
        pages.map(pageImg).join('') +
      '</div>';
      root.innerHTML = out;

      var imgs = root.querySelectorAll('.reader-img');
      var zoom = 1;
      function applyZoom() {
        imgs.forEach(function (im) { im.style.width = (zoom === 0 ? '100%' : (zoom*100) + '%'); im.style.maxWidth = (zoom === 0 ? '100%' : 'none'); });
      }
      document.getElementById('readerZoomIn').addEventListener('click', function () { zoom = Math.min(zoom + 0.25, 3); if (zoom < 0.5) zoom = 0.5; applyZoom(); });
      document.getElementById('readerZoomOut').addEventListener('click', function () { zoom = Math.max(zoom - 0.25, 0.5); applyZoom(); });
      document.getElementById('readerFit').addEventListener('click', function () { zoom = 0; applyZoom(); });

      function scrollToPage(n) {
        if (n < 1 || n > total) return;
        cur = n;
        var fig = root.querySelector('.reader-page[data-page="' + n + '"]');
        if (fig) {
          var tb = root.querySelector('.reader-toolbar');
          var off = tb ? tb.offsetHeight + 10 : 0;
          var top = fig.getBoundingClientRect().top + window.scrollY - off;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
        var ind = document.getElementById('readerIndicator'); if (ind) ind.textContent = 'Page ' + cur + ' / ' + total;
      }
      document.getElementById('readerPrev').addEventListener('click', function () { scrollToPage(cur - 1); });
      document.getElementById('readerNext').addEventListener('click', function () { scrollToPage(cur + 1); });

      function onKey(e) {
        if (e.key === 'ArrowLeft') { scrollToPage(cur - 1); e.preventDefault(); }
        else if (e.key === 'ArrowRight' || e.key === ' ') { scrollToPage(cur + 1); e.preventDefault(); }
      }
      document.addEventListener('keydown', onKey);

      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var n = +en.target.getAttribute('data-page');
            if (n) { cur = n; var ind = document.getElementById('readerIndicator'); if (ind) ind.textContent = 'Page ' + cur + ' / ' + total; }
          }
        });
      }, { threshold: 0.5 });
      root.querySelectorAll('.reader-page').forEach(function (f) { observer.observe(f); });

      applyZoom();
    }, 0);
    return html;
  }

  function viewPaper(meta, subj, pid, tabRaw) {
    var P = subj.papers || {};
    var paper = null;
    (P.list || []).forEach(function (p) { if (p.id === pid) paper = p; });
    if (!paper) return viewNotFound();
    ctx = { sid: meta.id, cid: null, pid: pid };
    document.title = paper.title + ' — ' + meta.short;
    var paperMeta = Object.assign({}, meta, { lang: paper.lang || meta.lang });
    var artDir = (paperMeta.lang === 'ar') ? ' dir="rtl" lang="ar"' : '';
    var doneP = getPaper(meta.id, pid), done = !!(doneP && doneP.done);
    var isLab = paper.kind === 'pratique';
    var tabs = [['enonce', 'Énoncé'], ['corrige', 'Corrigé']];
    if (paper.baremeDetail) tabs.push(['bareme', 'Barème détaillé']);
    var tabIds = tabs.map(function (x) { return x[0]; });
    var tab = tabIds.indexOf(tabRaw) >= 0 ? tabRaw : 'enonce';
    var tabBar = '<div class="tabs">' + tabs.map(function (x) {
      var href = '#/' + meta.id + '/bac/' + pid + (x[0] === 'enonce' ? '' : '/' + x[0]);
      return '<a class="tab' + (x[0] === tab ? ' on' : '') + '" data-tab="' + x[0] + '" href="' + href + '">' + x[1] + '</a>';
    }).join('') + '</div>';
    var partHead = function (pt, pi) {
      return '<div class="part-head"><h2><span class="part-num">' + (isLab ? 'ATELIER ' + (pi + 1) : 'EX ' + (pi + 1)) + '</span>' + esc(pt.title) + '</h2>' + (pt.points ? '<span class="pts">' + esc(pt.points) + '</span>' : '') + '</div>';
    };
    var parts;
    if (tab === 'bareme') {
      parts = prose(paper.baremeDetail, pdir(paperMeta));
    } else if (tab === 'corrige') {
      parts = (paper.parts || []).map(function (pt, pi) {
        return '<section class="part" data-part="' + pi + '">' + partHead(pt, pi) +
          '<div class="cor"><div class="cor-t">Corrigé détaillé</div>' + prose(pt.correction, pdir(paperMeta)) + '</div></section>';
      }).join('');
    } else {
      parts = (paper.parts || []).map(function (pt, pi) {
        return '<section class="part" data-part="' + pi + '">' + partHead(pt, pi) + prose(pt.statement, pdir(paperMeta)) + '</section>';
      }).join('');
    }
    var mins = paper.durationMin || 180;
    return crumbs([['Accueil', '#/'], [meta.name, '#/' + meta.id], ['Sujets BAC', '#/' + meta.id + '/bac'], [paper.short || paper.title]]) +
      '<article class="exam card"' + artDir + '>' +
        '<header class="exam-head">' +
          '<div class="exam-ribbon">Sujet d\u2019entraînement · rédigé pour BAC Info · ce n\u2019est pas un sujet officiel</div>' +
          '<div class="exam-rep">RÉPUBLIQUE TUNISIENNE<small>Ministère de l\u2019Éducation — document d\u2019entraînement</small></div>' +
          '<h1>' + esc(paper.examTitle || 'Examen du baccalauréat — sujet d\u2019entraînement') + '</h1>' +
          '<div class="esub">' + esc(paper.subtitle || '') + '</div>' +
          '<div class="exam-info">' +
            '<div><span>Épreuve</span><b>' + esc(paper.examLabel || 'Algorithmique et programmation') + '</b></div>' +
            '<div><span>Section</span><b>Sciences de l\u2019informatique</b></div>' +
            '<div><span>Durée</span><b>' + esc(paper.duration) + '</b></div>' +
            '<div><span>Coefficient</span><b>' + esc(paper.coef) + '</b></div>' +
            '<div><span>Barème</span><b>' + esc(paper.bareme) + '</b></div>' +
          '</div>' +
          '<div class="timer" data-min="' + mins + '"><span class="t-label">Chrono</span><span class="t-time">' + fmtTime(mins * 60000) + '</span><button class="btn sm" data-act="timer-start" type="button">Démarrer</button><button class="btn sm" data-act="timer-reset" type="button">Réinitialiser</button></div>' +
        '</header>' +
        (paper.notice ? '<div class="exam-intro">' + prose(paper.notice, pdir(paperMeta)) + '</div>' : '') +
        '<div class="exam-body">' + tabBar + parts + '</div>' +
        '<footer class="exam-foot"><div class="ex-actions" style="margin:0;padding:0">' +
          '<label class="done-toggle' + (done ? ' on' : '') + '"><input type="checkbox" data-act="done-paper" data-pid="' + esc(pid) + '"' + (done ? ' checked' : '') + '><span>Traité</span></label>' +
          '<button class="btn sm" data-act="copy-corr" type="button">Copier le corrigé</button>' +
          '<span style="flex:1"></span><a class="btn sm" href="#/' + meta.id + '/bac">← Tous les sujets</a>' +
        '</div></footer>' +
      '</article>';
  }

  function viewNotFound() {
    document.title = 'Page introuvable — BAC Info';
    return '<section class="card soon"><span class="glyph">?</span><h1>Page introuvable</h1>' +
      '<p class="lead">Cette adresse n\u2019existe pas ou plus. Reviens à l\u2019accueil pour choisir une matière ou un chapitre.</p>' +
      '<a class="btn primary" href="#/">Retour à l\u2019accueil</a></section>';
  }

  /* ---------------- auto-progression ---------------- */
  function startChapterAutoRead() {
    stopAutoRead();
    if (!ctx.sid || !ctx.cid) return;
    var st0 = getCh(ctx.sid, ctx.cid);
    if (st0 && st0.read) return;
    if (st0 && st0.manualUnset) return;
    var token = ++autoReadToken;
    var startTime = Date.now();
    var triggered = false;
    function tryMark() {
      if (triggered || token !== autoReadToken) return;
      var s0 = getCh(ctx.sid, ctx.cid);
      if (s0 && s0.read) { triggered = true; return; }
      if (s0 && s0.manualUnset) { triggered = true; return; }
      triggered = true;
      var s = ensureCh(ctx.sid, ctx.cid);
      if (s.read) return;
      s.read = true; s.manualUnset = false;
      persist();
      awardXP(20); awardBadge('first-read'); recordActivity('read'); checkSubjectDone(ctx.sid);
      var btn = document.querySelector('[data-act="read-toggle"]');
      if (btn) { btn.classList.add('on'); btn.textContent = '✓ Chapitre lu'; btn.classList.add('celebrate'); setTimeout(function () { btn.classList.remove('celebrate'); }, 700); }
      var tick = (app || document).querySelector('.tab[data-tab="cours"] .tick');
      if (tick) tick.textContent = '✓';
      try { showToast('Chapitre marqué comme lu ✓'); } catch (e) {}
    }
    setTimeout(function () {
      if (token !== autoReadToken) return;
      var content = document.querySelector('section.card.panel') || document.querySelector('.prose');
      if (!content) return;
      function onScroll() {
        if (triggered || token !== autoReadToken) return;
        if (Date.now() - startTime < 3000) {
          var wait = 3000 - (Date.now() - startTime);
          setTimeout(function () { onScroll(); }, wait + 50);
          return;
        }
        var rect = content.getBoundingClientRect();
        if (rect.bottom - window.innerHeight <= 90) tryMark();
      }
      var scrollHandler = function () { requestAnimationFrame(onScroll); };
      window.addEventListener('scroll', scrollHandler);
      var fits = content.scrollHeight <= window.innerHeight + 60;
      var tShort = null;
      if (fits) tShort = setTimeout(function () { if (Date.now() - startTime >= 14000) tryMark(); }, 15000);
      autoReadCleanup = function () {
        window.removeEventListener('scroll', scrollHandler);
        if (tShort) clearTimeout(tShort);
      };
    }, 0);
  }
  function startPaperAutoRead(sid, pid) {
    stopAutoRead();
    if (!sid || !pid) return;
    var pp0 = getPaper(sid, pid);
    if (pp0 && pp0.done) return;
    if (pp0 && pp0.manualUnset) return;
    var token = ++autoReadToken;
    var startTime = Date.now();
    var triggered = false;
    function tryMark() {
      if (triggered || token !== autoReadToken) return;
      var p0 = getPaper(sid, pid);
      if (p0 && p0.done) { triggered = true; return; }
      if (p0 && p0.manualUnset) { triggered = true; return; }
      triggered = true;
      var p = ensurePaper(sid, pid); p.done = true; p.manualUnset = false; persist();
      var toggle = document.querySelector('[data-act="done-paper"][data-pid="' + pid + '"]');
      if (toggle) { toggle.checked = true; var lab = toggle.closest('.done-toggle'); if (lab) lab.classList.add('on'); }
      if (toggle) {
        var card = toggle.closest('.paper-card');
        if (card) { card.classList.add('done'); card.style.borderLeft = '3px solid var(--accent)'; card.style.background = 'rgba(201,162,39,.07)'; }
      }
      try { showToast('Sujet marqué comme traité ✓'); } catch (e) {}
    }
    setTimeout(function () {
      if (token !== autoReadToken) return;
      var container = document.getElementById('readerPages') || document.querySelector('article.exam') || document.querySelector('main#app');
      if (!container) return;
      function onScroll() {
        if (triggered || token !== autoReadToken) return;
        if (Date.now() - startTime < 3000) {
          var wait = 3000 - (Date.now() - startTime);
          setTimeout(function () { onScroll(); }, wait + 50);
          return;
        }
        var rect = container.getBoundingClientRect();
        if (rect.bottom - window.innerHeight <= 90) tryMark();
      }
      var scrollHandler = function () { requestAnimationFrame(onScroll); };
      window.addEventListener('scroll', scrollHandler);
      var fits = container.scrollHeight <= window.innerHeight + 60;
      var tShort = null;
      if (fits) tShort = setTimeout(function () { if (Date.now() - startTime >= 14000) tryMark(); }, 15000);
      autoReadCleanup = function () {
        window.removeEventListener('scroll', scrollHandler);
        if (tShort) clearTimeout(tShort);
      };
    }, 60);
  }

  /* ---------------- routeur ---------------- */
  function setNav(nav) {
    Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) {
      a.classList.toggle('on', a.getAttribute('data-nav') === nav);
    });
  }
  function router() {
    stopTimer();
    stopAutoRead();
    if (typeof closeDrawer === 'function') closeDrawer();
    quizState = null; currentQuiz = null; currentCh = null;
    var raw = location.hash.replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean).map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
    var html = '', nav = '';
    ctx = { sid: null, cid: null, pid: null };
    if (!parts.length) { html = viewHome(); nav = 'home'; }
    else if (parts[0] === 'bac') { html = viewBacHub(); nav = 'bac'; }
    else if (parts[0] === 'sujet') { nav = 'bac'; html = viewSujet(parts[1], parts[2]); }
    else {
      var sid = parts[0];
      var meta = null;
      CFG.subjects.forEach(function (s) { if (s.id === sid) meta = s; });
      var subj = SUBJ[sid];
      if (!meta) html = viewNotFound();
      else if (!subj) { html = viewSoon(meta); nav = ''; }
      else if (sid === 'examenblanc') {
        nav = 'examenblanc';
        if (parts[1] === 'bac') html = parts[2] ? viewPaper(meta, subj, parts[2], parts[3] || 'enonce') : viewBac(meta, subj);
        else html = viewBac(meta, subj);
      }
      else if (!(subj.chapters || []).length && !((subj.papers && subj.papers.list) || []).length) { html = viewSoon(meta); nav = ''; }
      else if (parts[1] === 'bac') {
        nav = 'bac';
        html = parts[2] ? viewPaper(meta, subj, parts[2], parts[3] || 'enonce') : viewBac(meta, subj);
      } else if (parts[1]) { nav = 'subject-' + meta.id; html = viewChapter(meta, subj, parts[1], parts[2] || 'resume'); }
      else { nav = 'subject-' + meta.id; html = viewSubject(meta, subj); }
    }
    app.innerHTML = html;
    initInteractiveFigures();
    setNav(nav);
    if (ctx.cid) { setTimeout(startChapterAutoRead, 0); }
    else if (ctx.pid) { startPaperAutoRead(ctx.sid, ctx.pid); }
    if (ctx.pid) restoreTimer();
    window.scrollTo(0, 0);
    var rp = document.getElementById('readProgress');
    if (rp) {
      if (ctx.cid) { rp.classList.add('on'); var sp = rp.querySelector('span'); if (sp) sp.style.width = '0%'; }
      else { rp.classList.remove('on'); }
    }
    enhanceReveal();
    try { app.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  /* ---------------- actions (délégation d'événements) ---------------- */
  app.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'copy') {
      var cb = t.closest('.codeblock'); var code = cb ? cb.querySelector('code') : null;
      if (code && navigator.clipboard) {
        navigator.clipboard.writeText(code.innerText).then(function () {
          t.textContent = 'Copié ✓'; setTimeout(function () { t.textContent = 'Copier'; }, 1400);
        }, function () { t.textContent = 'Copie impossible'; });
      }
      return;
    }
    if (act === 'toggle-sol') {
      var ex = t.closest('.ex'); if (!ex) return;
      var sol = ex.querySelector('.sol'); if (!sol) return;
      var open = !sol.classList.toggle('hidden');
      t.textContent = open ? 'Masquer la solution' : 'Voir la solution';
      return;
    }
    if (act === 'read-toggle') {
      if (!ctx.sid || !ctx.cid) return;
      var st = ensureCh(ctx.sid, ctx.cid); st.read = !st.read; st.manualUnset = !st.read; persist();
      t.classList.toggle('on', st.read);
      t.textContent = st.read ? '✓ Chapitre lu' : 'Marquer ce chapitre comme lu';
      var tick = app.querySelector('.tab[data-tab="cours"] .tick');
      if (tick) tick.textContent = st.read ? '✓' : '';
      if (st.read) {
        awardXP(20); awardBadge('first-read'); recordActivity('read'); checkSubjectDone(ctx.sid);
        t.classList.add('celebrate'); setTimeout(function () { t.classList.remove('celebrate'); }, 700);
      }
      return;
    }
    if (act === 'answer') {
      if (!quizState || !currentQuiz) return;
      var qi = +t.getAttribute('data-q'), oi = +t.getAttribute('data-o');
      if (quizState.answers[qi] >= 0) return;
      quizState.answers[qi] = oi;
      if (oi === currentQuiz[qi].a) quizState.score++;
      var answered = quizState.answers.filter(function (a) { return a >= 0; }).length;
      if (answered === currentQuiz.length) {
        quizState.finished = true; recordQuiz(); recordActivity('quiz');
        awardXP(quizState.score * 5);
        if (quizState.score === currentQuiz.length) awardBadge('quiz-perfect');
        // auto-mark chapter as read (unless manually unset)
        if (ctx.sid && ctx.cid) {
          var qs = ensureCh(ctx.sid, ctx.cid);
          if (!qs.read && !qs.manualUnset) {
            qs.read = true; qs.manualUnset = false; persist();
            awardXP(20); awardBadge('first-read'); recordActivity('read'); checkSubjectDone(ctx.sid);
            var qbtn = document.querySelector('[data-act="read-toggle"]');
            if (qbtn) { qbtn.classList.add('on'); qbtn.textContent = '✓ Chapitre lu'; }
            var qtick = app.querySelector('.tab[data-tab="cours"] .tick');
            if (qtick) qtick.textContent = '✓';
          }
        }
      }
      var root = document.getElementById('quizRoot');
      if (root) root.innerHTML = quizHTML();
      return;
    }
    if (act === 'quiz-reset') {
      if (!quizState || !currentQuiz) return;
      quizState = { sid: quizState.sid, cid: quizState.cid, answers: currentQuiz.map(function () { return -1; }), score: 0, finished: false };
      var qr = document.getElementById('quizRoot');
      if (qr) qr.innerHTML = quizHTML();
      var qtop = qr ? qr.querySelector('.quiz-top') : null;
      if (qtop) qtop.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return;
    }
    if (act === 'copy-corr') {
      var txt = [];
      app.querySelectorAll('.cor').forEach(function (c) { txt.push(c.innerText); });
      if (navigator.clipboard) navigator.clipboard.writeText(txt.join('\n\n')).then(function () { t.textContent = 'Copié ✓'; setTimeout(function(){ t.textContent='Copier le corrigé'; }, 1400); });
      return;
    }
    if (act === 'reveal') {
      var card = t.closest('.ex, .part'); if (!card) return;
      var cor = card.querySelector('.cor'); if (!cor) return;
      var isOpen = !cor.classList.toggle('hidden');
      t.textContent = isOpen ? 'Masquer la correction' : 'Voir la correction';
      return;
    }
    if (act === 'timer-start') {
      var box = t.closest('.timer'); if (!box) return;
      var disp = box.querySelector('.t-time');
      if (timerId) { /* pause */
        stopTimer();
        box.setAttribute('data-paused', '1');
        var b = box.querySelector('button[data-act="timer-start"]');
        if (b) b.textContent = 'Reprendre';
        saveTimerState(false);
        return;
      }
      if (box.getAttribute('data-paused') === '1') {
        box.removeAttribute('data-paused');
        var leftMs = parseTime(disp.textContent);
        timerEnd = Date.now() + leftMs;
      } else {
        var mins = +box.getAttribute('data-min') || 180;
        timerEnd = Date.now() + mins * 60000;
        box.classList.remove('done');
        box.querySelector('.t-label').textContent = 'Chrono';
      }
      t.textContent = 'Pause'; t.classList.add('on');
      disp.textContent = fmtTime(timerEnd - Date.now());
      saveTimerState(true);
      timerId = setInterval(function () {
        var left = timerEnd - Date.now();
        disp.textContent = fmtTime(left);
        saveTimerState(true);
        if (left <= 0) {
          stopTimer(); box.classList.add('done'); box.removeAttribute('data-paused');
          box.querySelector('.t-label').textContent = 'Temps écoulé';
          var b2 = box.querySelector('button[data-act="timer-start"]'); if (b2) { b2.textContent = 'Démarrer'; b2.classList.remove('on'); }
        }
      }, 1000);
      return;
    }
    if (act === 'timer-reset') {
      var box = t.closest('.timer'); if (!box) return;
      stopTimer(); box.removeAttribute('data-paused'); box.classList.remove('done');
      box.querySelector('.t-label').textContent = 'Chrono';
      var mins = +box.getAttribute('data-min') || 180;
      box.querySelector('.t-time').textContent = fmtTime(mins * 60000);
      var b = box.querySelector('button[data-act="timer-start"]'); if (b) { b.textContent = 'Démarrer'; b.classList.remove('on'); }
      clearTimerState();
      return;
    }
  });
  function resetTimerBox(box) {
    var mins = +box.getAttribute('data-min') || 180;
    box.classList.remove('done');
    box.querySelector('.t-label').textContent = 'Chrono';
    box.querySelector('.t-time').textContent = fmtTime(mins * 60000);
    var b = box.querySelector('button'); if (b) { b.textContent = 'Démarrer'; b.classList.remove('on'); }
  }
  app.addEventListener('change', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'done-ex') {
      if (!ctx.sid || !ctx.cid) return;
      var i = t.getAttribute('data-ex');
      var st = ensureCh(ctx.sid, ctx.cid);
      if (t.checked) { st.ex[i] = true; if (st.exUnset) delete st.exUnset[i]; }
      else { delete st.ex[i]; if (st.exUnset) st.exUnset[i] = true; }
      persist();
      if (t.checked) { awardXP(5); recordActivity('exercise'); }
      var lab = t.closest('.done-toggle');
      if (lab) { lab.classList.toggle('on', t.checked); var sp = lab.querySelector('span'); if (sp) sp.textContent = t.checked ? 'Exercice fait ✓' : 'Marquer comme fait'; }
      var ch = (SUBJ[ctx.sid] && SUBJ[ctx.sid].chapters || []).filter(function (c) { return c.id === ctx.cid; })[0];
      var metaEl = document.getElementById('exMeta');
      if (metaEl && ch) metaEl.textContent = exDoneCount(st) + ' / ' + (ch.exercises || []).length + ' exercices faits';
      return;
    }
    if (act === 'done-paper') {
      var pid = t.getAttribute('data-pid');
      if (!ctx.sid || !pid) return;
      var pp = ensurePaper(ctx.sid, pid); pp.done = t.checked; pp.manualUnset = !t.checked; persist();
      var lab2 = t.closest('.done-toggle');
      if (lab2) { lab2.classList.toggle('on', t.checked); }
      var card = t.closest('.paper-card');
      if (card) {
        card.classList.toggle('done', t.checked);
        card.style.borderLeft = t.checked ? '3px solid var(--accent)' : '';
        card.style.background = t.checked ? 'rgba(201,162,39,.07)' : '';
      }
      return;
    }
  });

  /* ---------------- recherche ---------------- */
  var searchInput = document.getElementById('searchInput');
  var searchPanel = document.getElementById('searchPanel');
  var searchBox = document.getElementById('search');
  var searchIdx = null, searchHits = [], searchSel = -1;

  function buildSearch() {
    var idx = [];
    CFG.subjects.forEach(function (meta) {
      var subj = SUBJ[meta.id];
      if (!subj || !(subj.chapters || []).length) {
        idx.push({ sid: meta.id, sub: meta.short || meta.name, kind: 'Matière', title: meta.name, text: (meta.tagline || '') + ' ' + (meta.ar || ''), tab: 'Bientôt', href: '#/' + meta.id, w: 0.6 });
        return;
      }
      (subj.chapters || []).forEach(function (ch) {
        var tags = (ch.tags || []).join(' ');
        var base = { sid: meta.id, sub: meta.short || meta.name, cid: ch.id };
        var push = function (tab, kind, title, text, w) { idx.push(Object.assign({}, base, { kind: kind, title: title, text: text, tab: kind, href: '#/' + meta.id + '/' + ch.id + '/' + tab, w: w })); };
        push('resume', 'Résumé', ch.title, tags + ' ' + flatText(ch.summary), 1.1);
        push('cours', 'Cours', ch.title + (ch.subtitle ? ' — ' + ch.subtitle : ''), tags + ' ' + flatText(ch.cours), 1.1);
        (ch.cours || []).forEach(function (b) { if ((b.t === 'h' || b.t === 'h3') && b.html) push('cours', 'Cours · ' + ch.title, stripHTML(b.html), '', 1.4); });
        (ch.exercises || []).forEach(function (ex, i) { push('exercices', 'Exercice ' + (i + 1) + ' · ' + ch.title, ex.title, flatText(ex.statement), 0.95); });
        (ch.bac || []).forEach(function (b) { push('bac', 'BAC · ' + ch.title, b.title, flatText(b.statement), 0.95); });
        (ch.quiz || []).forEach(function (q, i) { push('quiz', 'Quiz ' + (i + 1) + ' · ' + ch.title, stripHTML(q.q), stripHTML(q.options.join(' ')), 0.8); });
      });
      ((subj.papers && subj.papers.list) || []).forEach(function (p) {
        idx.push({ sid: meta.id, sub: meta.short || meta.name, kind: 'Sujet BAC', title: p.title, text: (p.subtitle || '') + ' ' + (p.parts || []).map(function (pt) { return pt.title; }).join(' '), tab: 'BAC', href: '#/' + meta.id + '/bac/' + p.id, w: 1.2 });
      });
    });
    return idx;
  }

  function doSearch(q) {
    if (!searchIdx) searchIdx = buildSearch();
    var words = norm(q).split(/\s+/).filter(function (w) { return w.length >= 2; });
    searchHits = [];
    if (!words.length) { searchPanel.hidden = true; searchPanel.innerHTML = ''; return; }
    searchIdx.forEach(function (e) {
      var tt = norm(e.title), tx = norm(e.text || ''), sc = 0, ok = true;
      words.forEach(function (w) {
        var a = tt.indexOf(w) >= 0, b = tx.indexOf(w) >= 0;
        if (!a && !b) ok = false; else sc += (a ? 5 : 0) * (e.w || 1) + (b ? 1 : 0);
      });
      if (ok) searchHits.push({ e: e, sc: sc + (e.w || 1) });
    });
    searchHits.sort(function (a, b) { return b.sc - a.sc; });
    searchHits = searchHits.slice(0, 28);
    searchSel = -1;
    if (!searchHits.length) {
      searchPanel.innerHTML = '<div class="search-empty">Aucun résultat pour <b>' + esc(q.trim()) + '</b>. Essaie un mot plus court : <b>boucle</b>, <b>liste</b>, <b>tri</b>, <b>fichier</b>…</div>';
      searchPanel.hidden = false;
      return;
    }
    var first = words[0];
    searchPanel.innerHTML = searchHits.map(function (h, i) {
      var e = h.e, tx = e.text || '', snip = '';
      if (tx) {
        var pos = norm(tx).indexOf(first), st = Math.max(0, pos - 36);
        snip = (st > 0 ? '… ' : '') + tx.slice(st, st + 140).trim() + '…';
      }
      return '<div class="sr" data-i="' + i + '"><span class="sr-sub">' + esc(e.sub) + ' · ' + esc(e.kind) + '</span><span class="sr-title">' + esc(stripHTML(e.title)) + '</span><span class="sr-tab">' + esc(e.tab) + '</span>' + (snip ? '<span class="sr-snip">' + esc(snip) + '</span>' : '') + '</div>';
    }).join('');
    searchPanel.hidden = false;
  }
  function goHit(i) {
    var h = searchHits[i]; if (!h) return;
    searchPanel.hidden = true;
    location.hash = h.e.href;
  }
  function moveSel(d) {
    if (!searchHits.length) return;
    searchSel = (searchSel + d + searchHits.length) % searchHits.length;
    Array.prototype.forEach.call(searchPanel.querySelectorAll('.sr'), function (el, i) { el.classList.toggle('sel', i === searchSel); });
    var sel = searchPanel.querySelector('.sr.sel'); if (sel) sel.scrollIntoView({ block: 'nearest' });
  }
  if (searchInput) {
    searchInput.addEventListener('input', function () { doSearch(searchInput.value); });
    searchInput.addEventListener('focus', function () { if (norm(searchInput.value).trim().length >= 2) doSearch(searchInput.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); if (searchHits.length) goHit(searchSel >= 0 ? searchSel : 0); }
      else if (e.key === 'Escape') { searchPanel.hidden = true; searchInput.blur(); }
    });
    searchPanel.addEventListener('mousedown', function (e) {
      var r = e.target.closest('.sr'); if (!r) return;
      e.preventDefault(); goHit(+r.getAttribute('data-i'));
    });
    document.addEventListener('click', function (e) { if (searchBox && !searchBox.contains(e.target)) searchPanel.hidden = true; });
  }

  /* ---------------- polish: drawer, back-to-top, thème, raccourci ---------- */
  var drawer = document.getElementById('drawer');
  var menuBtn = document.getElementById('menuBtn');
  function openDrawer() { if (drawer) { drawer.hidden = false; if (menuBtn) menuBtn.setAttribute('aria-expanded','true'); } }
  function closeDrawer() { if (drawer) { drawer.hidden = true; if (menuBtn) menuBtn.setAttribute('aria-expanded','false'); } }
  if (menuBtn) menuBtn.addEventListener('click', function () { if (drawer && drawer.hidden) openDrawer(); else closeDrawer(); });
  var backdrop = document.getElementById('drawerBackdrop');
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  if (drawer) drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });

  var backTop = document.getElementById('backTop');
  window.addEventListener('scroll', function () {
    if (backTop) backTop.classList.toggle('show', window.scrollY > 400);
  });
  if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  var readProgress = document.getElementById('readProgress');
  var readProgressSpan = readProgress ? readProgress.querySelector('span') : null;
  window.addEventListener('scroll', function () {
    if (!readProgress) return;
    if (!ctx || !ctx.cid) { readProgress.classList.remove('on'); return; }
    readProgress.classList.add('on');
    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop;
    var scrollHeight = doc.scrollHeight - window.innerHeight;
    var pct = scrollHeight > 0 ? Math.min(100, Math.round(scrollTop / scrollHeight * 100)) : 0;
    if (readProgressSpan) readProgressSpan.style.width = pct + '%';
  });

  var matieresBtn = document.getElementById('matieresBtn');
  var matieresPanel = document.getElementById('matieresPanel');
  if (matieresBtn && matieresPanel) {
    matieresBtn.addEventListener('click', function () {
      var open = matieresPanel.hasAttribute('hidden');
      if (open) matieresPanel.removeAttribute('hidden'); else matieresPanel.setAttribute('hidden', '');
      matieresBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!matieresBtn.contains(e.target) && !matieresPanel.contains(e.target)) {
        matieresPanel.setAttribute('hidden', '');
        matieresBtn.setAttribute('aria-expanded', 'false');
      }
    });
    matieresBtn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); matieresBtn.click(); }
      if (e.key === 'Escape') { matieresPanel.setAttribute('hidden', ''); }
    });
  }
  var themeBtn = document.getElementById('themeBtn');
  try { if (localStorage.getItem('bacinfo.theme') === 'light') document.body.classList.add('light'); } catch (e) {}
  if (themeBtn) themeBtn.addEventListener('click', function () {
    document.body.classList.toggle('light');
    try { localStorage.setItem('bacinfo.theme', document.body.classList.contains('light') ? 'light' : 'dark'); } catch (e) {}
  });
  var focusBtn = document.getElementById('focusBtn');
  if (focusBtn) {
    focusBtn.classList.toggle('on', focusMode);
    focusBtn.addEventListener('click', toggleFocus);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/input|textarea/i.test((e.target && e.target.tagName) || '')) {
      e.preventDefault(); if (searchInput) searchInput.focus();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); if (searchInput) searchInput.focus();
    }
    if (e.key === 'Escape' && drawer && !drawer.hidden) closeDrawer();
    if (!/input|textarea/i.test((e.target && e.target.tagName) || '')) {
      if (e.key === 'j' || e.key === 'k') {
        var sel = e.key === 'j' ? '.pn.next' : '.pn.prev';
        var lk = document.querySelector(sel);
        if (lk && lk.getAttribute('href')) { e.preventDefault(); location.hash = lk.getAttribute('href').replace(/^#/, ''); }
      }
      if (e.key === 'f') { e.preventDefault(); toggleFocus(); }
    }
  });

  function enhanceReveal() {
    var els = app.querySelectorAll('.card, .ex, .q, .chap, .pcard, .part, .note, .panel');
    Array.prototype.forEach.call(els, function (el) { el.classList.add('reveal'); });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
    setTimeout(function () { Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); }); }, 1200);
  }

  /* ---------------- démarrage ---------------- */
  window.addEventListener('hashchange', router);
  router();
})();
