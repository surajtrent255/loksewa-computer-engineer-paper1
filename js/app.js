/* Lok Sewa MCQ practice – app logic (vanilla JS, works from file://) */
(function () {
  'use strict';

  var SYL = window.LS_SYLLABUS;
  var ALL = window.LS_QUESTIONS;
  var LETTERS = ['A', 'B', 'C', 'D'];
  var ORIGIN_LABEL = { P: 'Previous Exam Question', R: 'Recommended by Me', A: 'Adapted from' };
  var STORE_KEY = 'ls-ce-p1-progress-v1';
  var LANG_KEY = 'ls-ce-p1-lang';

  /* ---------- Data indexing ---------- */
  var topicById = {};
  SYL.forEach(function (sec) {
    sec.topics.forEach(function (t) { t.section = sec; topicById[t.id] = t; });
  });
  var counters = {};
  ALL.forEach(function (q) {
    counters[q.t] = (counters[q.t] || 0) + 1;
    q.id = q.t + '-' + counters[q.t];
    if (!topicById[q.t]) console.error('Unknown topic', q.t, q);
  });
  /* Nepali translations (js/ne/part*.js): entry i belongs to ALL[i] (file order). Entry = [English prefix, Nepali text, Nepali options in original order | null, figure-question flag] */
  var NE = [].concat.apply([], window.LS_NE_PARTS || []);
  ALL.forEach(function (q, i) {
    var n = NE[i];
    if (!n) return;
    if (q.q.indexOf(n[0]) !== 0) { console.warn('Nepali translation does not match question #' + i + ':', n[0]); return; }
    var perm = q.perm || [0, 1, 2, 3];
    q.neq = n[3] ? n[1] + q.q.slice(n[0].length) : n[1];   /* figure questions keep their drawing */
    q.neo = q.o.map(function (opt, j) { return n[2] ? n[2][perm[j]] : opt; });
  });
  function questionsOf(topicId) {
    var subs = (topicById[topicId] && topicById[topicId].subs) || [];
    return ALL.filter(function (q) { return q.t === topicId; })
      .map(function (q, i) { return { q: q, i: i }; })
      .sort(function (x, y) { return (subs.indexOf(x.q.st) - subs.indexOf(y.q.st)) || (x.i - y.i); })
      .map(function (x) { return x.q; });
  }

  /* ---------- Progress storage (optional; page works without it) ---------- */
  var progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (e) { progress = {}; }
  function saveProgress() { try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ } }

  /* ---------- UI state ---------- */
  var state = { route: 'home', topic: null, query: '', origin: 'all', mode: 'study', submitted: false, testPicks: {}, lang: 'en' };
  try { var savedLang = localStorage.getItem(LANG_KEY); if (savedLang === 'ne' || savedLang === 'both') state.lang = savedLang; } catch (e) { /* ignore */ }

  /* Question / option text in the chosen language (en | ne | both). Explanations stay in English. */
  function qHtml(q) {
    var en = rich(q, q.q);
    if (!q.neq || state.lang === 'en') return en;
    var ne = '<div class="ne" lang="ne">' + rich(q, q.neq) + '</div>';
    return state.lang === 'ne' ? ne : en + ne;
  }
  function optHtml(q, i) {
    var en = rich(q, q.o[i]);
    var ne = q.neo && q.neo[i];
    if (!ne || state.lang === 'en') return en;
    if (state.lang === 'ne') return '<span lang="ne">' + rich(q, ne) + '</span>';
    return ne === q.o[i] ? en : en + '<span class="ne-opt" lang="ne">' + rich(q, ne) + '</span>';
  }
  function syncLangButtons() {
    document.querySelectorAll('#langSeg [data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === state.lang));
    });
  }

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function rich(q, s) { return q.html ? s : esc(s).replace(/\n/g, '<br>'); }
  function el(id) { return document.getElementById(id); }
  function attemptedIn(list) { return list.filter(function (q) { return progress[q.id] !== undefined; }).length; }
  function correctIn(list) { return list.filter(function (q) { return progress[q.id] === q.a; }).length; }
  function plain(html) { return String(html).replace(/<[^>]*>/g, ' '); }

  /* ---------- Sidebar ---------- */
  function renderNav() {
    var h = '<a class="nav-link nav-home" href="#home"' + (state.route === 'home' ? ' aria-current="page"' : '') +
      '><span>Overview &amp; syllabus coverage</span><span class="nav-count">' + ALL.length + ' Qs</span></a>';
    SYL.forEach(function (sec) {
      h += '<div class="nav-sec">' + esc(sec.short) + '</div>';
      sec.topics.forEach(function (t) {
        var qs = questionsOf(t.id);
        var cur = state.route === 'topic' && state.topic === t.id;
        h += '<a class="nav-link" href="#topic=' + t.id + '"' + (cur ? ' aria-current="page"' : '') + '>' +
          '<span>' + esc(t.no + ' ' + t.title) + '</span>' +
          '<span class="nav-count" title="attempted / total">' + attemptedIn(qs) + '/' + qs.length + '</span></a>';
      });
    });
    el('navTree').innerHTML = h;
  }

  /* ---------- Home / coverage ---------- */
  function renderHome() {
    var att = attemptedIn(ALL), cor = correctIn(ALL);
    var byOrigin = { P: 0, R: 0, A: 0 };
    ALL.forEach(function (q) { byOrigin[q.og]++; });
    var h = '<div class="page-head"><h1>Paper I – Part I: Question Bank</h1>' +
      '<p class="meta">Nepal Miscellaneous Service · Gazetted Third Class · Computer Engineer · Federal (Sangh) Lok Sewa Aayog. ' +
      'Part I = 50 MCQs (General Awareness 25 + General Reasoning 25), 1 mark each, 20% negative marking.</p></div>';
    h += '<div class="stats">' +
      stat(ALL.length, 'questions in bank') + stat(att, 'attempted by you') +
      stat(att ? Math.round(cor / att * 100) + '%' : '–', 'accuracy on attempted') +
      stat(byOrigin.P, 'verified previous-exam Qs') + stat(byOrigin.A, 'adapted from sources') + stat(byOrigin.R, 'recommended by me') + stat(ALL.filter(function (q) { return q.hp; }).length, '⭐ high-priority Qs') + stat(ALL.filter(function (q) { return q.ns; }).length, '⚠ not-fully-sure Qs') +
      '</div>';
    if (!byOrigin.P) {
      h += '<p class="note warn"><b>No previous-exam questions yet.</b> No past Lok Sewa paper for this exact post could be verified, ' +
        'so none are labelled as previous exam questions. Every question here is either <b>Adapted from</b> a named source or ' +
        '<b>Recommended by Me</b> (original practice).</p>';
    }
    h += '<p class="note">Facts were checked against the sources shown on each question as of <b>Mangsir 2083 (Nov 2026)</b>. ' +
      'Laws, plans and current affairs change, so check anything time-sensitive against official sites before the exam.</p>';
    SYL.forEach(function (sec) {
      h += '<h2 class="subhead">' + esc(sec.title) + ' <span class="qsub">(' + esc(sec.marks) + ')</span></h2>';
      h += '<table class="cov"><thead><tr><th>Syllabus item</th><th>Subtopics covered</th><th class="num">Qs</th></tr></thead><tbody>';
      sec.topics.forEach(function (t) {
        var qs = questionsOf(t.id);
        var subs = (t.subs || []).map(function (s) {
          var n = qs.filter(function (q) { return q.st === s; }).length;
          return esc(s) + ' <span class="' + (n ? 'qsub' : 'zero') + '">(' + n + ')</span>';
        }).join(', ');
        h += '<tr><td><a href="#topic=' + t.id + '">' + esc(t.no + ' ' + t.title) + '</a></td><td>' + (subs || '—') +
          '</td><td class="num' + (qs.length ? '' : ' zero') + '">' + qs.length + '</td></tr>';
      });
      h += '</tbody></table>';
    });
    el('view').innerHTML = h;
    function stat(v, l) { return '<div class="stat"><b>' + v + '</b><span>' + l + '</span></div>'; }
  }

  /* ---------- Question card ---------- */
  function card(q, num) {
    var picked = state.mode === 'test' ? state.testPicks[q.id] : progress[q.id];
    var revealed = state.mode === 'test' && state.submitted;
    var originText = ORIGIN_LABEL[q.og] + (q.og !== 'R' && q.on ? ': ' + q.on : '');
    var hpBadge = (q.hp ? '<span class="badge hp">⭐ High priority</span>' : '') +
      (q.ns ? '<span class="badge ns" title="I am not fully sure of this answer – verify it">⚠ Not fully sure</span>' : '') +
      (q.sy === 'out' ? '<span class="badge sy-out">✖ Outside syllabus</span>' : q.sy === 'border' ? '<span class="badge sy-b">◐ Borderline syllabus</span>' : '');
    var h = '<article class="qcard' + (revealed ? ' revealed' : '') + '" data-id="' + q.id + '">';
    h += '<div class="qtop"><span class="qno">Q' + num + '.</span><span class="badge ' + q.og + '">' + esc(originText) + '</span>' + hpBadge +
      (q.st ? '<span class="qsub">' + esc(q.st) + '</span>' : '') + '</div>';
    h += '<div class="qtext">' + qHtml(q) + '</div>';
    h += '<div class="opts" role="radiogroup" aria-label="Options for question ' + num + '">';
    q.o.forEach(function (o, i) {
      var cls = 'opt';
      if (revealed || state.mode === 'study') {
        if (i === q.a) cls += ' correct';
        else if (picked === i) cls += ' wrong';
      }
      h += '<button type="button" role="radio" class="' + cls + '" data-i="' + i + '" aria-checked="' + (picked === i) + '"' +
        (revealed ? ' disabled' : '') + '><span class="letter">' + LETTERS[i] + '</span><span>' + optHtml(q, i) + '</span></button>';
    });
    h += '</div>';
    if (state.mode === 'study' || revealed) {
      var showNow = revealed;
      h += '<div class="qactions">' +
        (state.mode === 'study' ? '<button type="button" class="reveal-btn" aria-expanded="false" aria-controls="ans-' + q.id + '">Show Answer &amp; Explanation</button>' : '') +
        '<span class="verdict" aria-live="polite"></span></div>';
      h += '<div class="answer" id="ans-' + q.id + '"' + (showNow ? '' : ' hidden') + '>' + answerHtml(q) + '</div>';
    }
    h += '</article>';
    return h;
  }

  function answerHtml(q) {
    var h = '<p class="ans">Correct answer: ' + LETTERS[q.a] + ') ' + rich(q, q.o[q.a]) + '</p>';
    h += '<div class="exp"><p>' + rich(q, q.e) + '</p>';
    if (q.w) h += '<p><b>Why not the others:</b> ' + rich(q, q.w) + '</p>';
    if (q.syNote) h += '<p class="nsnote"><b>Syllabus fit:</b> ' + esc(q.syNote) + '</p>';
    if (q.ns) h += '<p class="nsnote"><b>⚠ Not fully sure:</b> ' + esc(q.ns === true ? 'Verify this answer against the official source before relying on it.' : q.ns) + '</p>';
    h += '</div>';
    var src = (q.src || []).map(function (s) {
      return s[1] ? '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(s[0]) + '</a>' : esc(s[0]);
    }).join(' · ');
    h += '<div class="src"><b>' + (q.og === 'R' ? 'Recommended by Me' : 'Source') + ':</b> ' + (src || 'Original practice question – working shown above.') + '</div>';
    return h;
  }

  /* ---------- Topic / search pages ---------- */
  function filtered(list) {
    if (state.origin === 'all') return list;
    if (state.origin === 'hp') return list.filter(function (q) { return q.hp; });
    if (state.origin === 'ns') return list.filter(function (q) { return q.ns; });
    if (state.origin === 'insyl') return list.filter(function (q) { return q.sy !== 'out'; });
    if (state.origin === 'sy') return list.filter(function (q) { return q.sy; });
    return list.filter(function (q) { return q.og === state.origin; });
  }

  function toolbar(list, allowTest) {
    var h = '<div class="toolbar">';
    if (allowTest) {
      h += '<span class="seg" role="group" aria-label="Mode">' +
        '<button type="button" data-mode="study" aria-pressed="' + (state.mode === 'study') + '">Study mode</button>' +
        '<button type="button" data-mode="test" aria-pressed="' + (state.mode === 'test') + '">Test mode</button></span>';
    }
    h += '<label for="originSel">Show</label><select id="originSel">' +
      opt('all', 'All Questions') + opt('P', 'Previous Exam Questions') + opt('R', 'Recommended by Me') + opt('A', 'Adapted from') + opt('hp', '⭐ High priority only') + opt('ns', '⚠ Not fully sure') + opt('sy', '◐ Borderline syllabus') +
      '</select><span class="spacer"></span>';
    if (state.mode === 'study') {
      h += '<button type="button" class="btn" id="showAll">Show All Answers</button>' +
        '<button type="button" class="btn" id="hideAll">Hide All Answers</button>';
    }
    h += '</div>';
    return h;
    function opt(v, l) {
      var n = v === 'all' ? list.length : list.filter(function (q) { return v === 'hp' ? q.hp : v === 'ns' ? q.ns : v === 'insyl' ? q.sy !== 'out' : v === 'sy' ? q.sy : q.og === v; }).length;
      return '<option value="' + v + '"' + (state.origin === v ? ' selected' : '') + '>' + l + ' (' + n + ')</option>';
    }
  }

  function renderTopic(id) {
    var t = topicById[id];
    if (!t) { location.hash = '#home'; return; }
    var all = questionsOf(id);
    var list = filtered(all);
    var att = attemptedIn(all);
    var h = '<div class="page-head"><div class="crumbs">Paper I › Part I › ' + esc(t.section.title) + '</div>' +
      '<h1>' + esc(t.no + ' ' + t.title) + '</h1>' +
      '<p class="meta">' + all.length + ' questions · ' + att + ' attempted' + (t.marks ? ' · ' + esc(t.marks) : '') + '</p>' +
      '<div class="progress" aria-hidden="true"><span style="width:' + (all.length ? att / all.length * 100 : 0) + '%"></span></div></div>';
    if (t.note) h += '<p class="note">' + t.note + '</p>';
    h += toolbar(all, true);
    if (state.mode === 'test') {
      h += state.submitted ? resultBox(list) :
        '<p class="note">Test mode: pick an answer for each question. Answers stay hidden until you press <b>Submit test</b>.</p>';
    }
    if (!list.length) {
      h += '<p class="empty">No questions in this category for this topic.</p>';
    } else {
      var n = 0, lastSub = null;
      list.forEach(function (q) {
        if (q.st !== lastSub) { h += '<h2 class="subhead">' + esc(q.st || 'General') + '</h2>'; lastSub = q.st; }
        h += card(q, ++n);
      });
    }
    if (state.mode === 'test' && list.length) {
      h += '<div class="toolbar">' + (state.submitted
        ? '<button type="button" class="btn primary" id="retake">Retake test</button>'
        : '<button type="button" class="btn primary" id="submitTest">Submit test</button>') + '</div>';
    }
    el('view').innerHTML = h;
  }

  function resultBox(list) {
    var right = 0, wrong = 0, blank = 0;
    list.forEach(function (q) {
      var p = state.testPicks[q.id];
      if (p === undefined) blank++; else if (p === q.a) right++; else wrong++;
    });
    var score = right - wrong * 0.2;
    return '<div class="result" role="status"><b>Result:</b> ' + right + ' correct, ' + wrong + ' wrong, ' + blank + ' unanswered of ' + list.length +
      '. Lok Sewa score (1 mark each, −0.2 per wrong): <b>' + score.toFixed(1) + ' / ' + list.length + '</b></div>';
  }

  function renderSearch(qstr) {
    var terms = qstr.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = ALL.filter(function (q) {
      var hay = (q.q + ' ' + q.o.join(' ') + ' ' + (q.neq || '') + ' ' + (q.neo || []).join(' ') + ' ' + q.e + ' ' + (q.w || '') + ' ' + (q.st || '') + ' ' + topicById[q.t].title);
      hay = plain(hay).toLowerCase();
      return terms.every(function (term) { return hay.indexOf(term) !== -1; });
    });
    var list = filtered(hits);
    var h = '<div class="page-head"><h1>Search: “' + esc(qstr) + '”</h1><p class="meta">' + hits.length + ' matching questions</p></div>';
    h += toolbar(hits, false);
    if (!list.length) h += '<p class="empty">No questions match.</p>';
    var n = 0, lastT = null;
    list.forEach(function (q) {
      if (q.t !== lastT) { var t = topicById[q.t]; h += '<h2 class="subhead">' + esc(t.no + ' ' + t.title) + '</h2>'; lastT = q.t; }
      h += card(q, ++n);
    });
    el('view').innerHTML = h;
  }

  /* ---------- Routing ---------- */
  function route() {
    var hash = decodeURIComponent(location.hash.replace(/^#/, ''));
    var prevTopic = state.topic;
    if (hash.indexOf('topic=') === 0) { state.route = 'topic'; state.topic = hash.slice(6); }
    else if (hash.indexOf('search=') === 0) { state.route = 'search'; state.query = hash.slice(7); state.topic = null; }
    else { state.route = 'home'; state.topic = null; }
    if (state.topic !== prevTopic) { state.submitted = false; state.testPicks = {}; if (state.route !== 'topic') state.mode = 'study'; }
    render();
    closeMenu();
    el('main').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function render() {
    renderNav();
    if (state.route === 'topic') renderTopic(state.topic);
    else if (state.route === 'search') { el('searchInput').value = state.query; renderSearch(state.query); }
    else renderHome();
  }

  /* ---------- Events ---------- */
  function setRevealed(cardEl, show) {
    var btn = cardEl.querySelector('.reveal-btn');
    var ans = cardEl.querySelector('.answer');
    if (!btn || !ans) return;
    ans.hidden = !show;
    btn.setAttribute('aria-expanded', String(show));
    btn.textContent = show ? 'Hide Answer & Explanation' : 'Show Answer & Explanation';
    cardEl.classList.toggle('revealed', show);
    updateVerdict(cardEl);
  }
  function updateVerdict(cardEl) {
    var q = byId(cardEl.getAttribute('data-id'));
    var v = cardEl.querySelector('.verdict');
    if (!v || state.mode !== 'study') return;
    var p = progress[q.id];
    if (!cardEl.classList.contains('revealed') || p === undefined) { v.textContent = ''; v.className = 'verdict'; return; }
    var ok = p === q.a;
    v.textContent = ok ? '✓ Your answer is correct' : '✗ Your answer: ' + LETTERS[p];
    v.className = 'verdict ' + (ok ? 'ok' : 'bad');
  }
  function byId(id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i]; return null; }

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var optBtn = t.closest('.opt');
    if (optBtn && !optBtn.disabled) {
      var cardEl = optBtn.closest('.qcard');
      var q = byId(cardEl.getAttribute('data-id'));
      var i = Number(optBtn.getAttribute('data-i'));
      if (state.mode === 'test') { state.testPicks[q.id] = i; }
      else { progress[q.id] = i; saveProgress(); }
      cardEl.querySelectorAll('.opt').forEach(function (b) {
        var idx = Number(b.getAttribute('data-i'));
        b.setAttribute('aria-checked', String(idx === i));
        if (state.mode === 'study') b.classList.toggle('wrong', idx === i && idx !== q.a);
      });
      updateVerdict(cardEl);
      if (state.mode === 'study') renderNav();
      return;
    }
    var rb = t.closest('.reveal-btn');
    if (rb) { var c = rb.closest('.qcard'); setRevealed(c, c.querySelector('.answer').hidden); return; }
    if (t.id === 'showAll' || t.id === 'hideAll') {
      var show = t.id === 'showAll';
      document.querySelectorAll('#view .qcard').forEach(function (c) { setRevealed(c, show); });
      return;
    }
    var langBtn = t.closest('[data-lang]');
    if (langBtn) {
      state.lang = langBtn.getAttribute('data-lang');
      try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) { /* ignore */ }
      syncLangButtons(); render(); return;
    }
    var modeBtn = t.closest('[data-mode]');
    if (modeBtn) { state.mode = modeBtn.getAttribute('data-mode'); state.submitted = false; state.testPicks = {}; render(); return; }
    if (t.id === 'submitTest') {
      var unanswered = filtered(questionsOf(state.topic)).filter(function (q) { return state.testPicks[q.id] === undefined; }).length;
      if (unanswered && !window.confirm(unanswered + ' question(s) unanswered. Submit anyway?')) return;
      state.submitted = true;
      Object.keys(state.testPicks).forEach(function (k) { progress[k] = state.testPicks[k]; });
      saveProgress(); render(); window.scrollTo(0, 0); return;
    }
    if (t.id === 'retake') { state.submitted = false; state.testPicks = {}; render(); window.scrollTo(0, 0); return; }
    if (t.id === 'resetProgress') {
      if (window.confirm('Clear all saved answers and progress?')) { progress = {}; saveProgress(); render(); }
      return;
    }
    if (t.id === 'menuBtn') { toggleMenu(); return; }
    if (t.id === 'overlay') { closeMenu(); }
  });

  document.addEventListener('change', function (ev) {
    if (ev.target.id === 'originSel') { state.origin = ev.target.value; state.submitted = false; state.testPicks = {}; render(); }
  });

  el('searchForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var v = el('searchInput').value.trim();
    location.hash = v ? '#search=' + encodeURIComponent(v) : '#home';
  });

  function toggleMenu() {
    var open = !el('sidebar').classList.contains('open');
    el('sidebar').classList.toggle('open', open);
    el('overlay').hidden = !open;
    el('menuBtn').setAttribute('aria-expanded', String(open));
  }
  function closeMenu() {
    el('sidebar').classList.remove('open');
    el('overlay').hidden = true;
    el('menuBtn').setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeMenu(); });

  window.addEventListener('hashchange', route);
  syncLangButtons();
  route();
})();
