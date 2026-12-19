// English Fever practice app (grammar A2.1 – C1). Single page, hash routes.
(function () {
  'use strict';
  var h = UI.h, icon = UI.icon, api = UI.api;
  var root = document.getElementById('app');
  var chrome = document.getElementById('chrome');
  var footer = document.getElementById('foot');

  var state = {
    config: null, meta: null, user: null, dash: null,
    todaySeconds: 0, streak: 0, sess: null, prefill: null, lastInteraction: Date.now(), reported: {}, liked: {},
  };

  // ───────── helpers ─────────
  function areaLabel(id) { var a = state.meta.areas.filter(function (x) { return x.id === id; })[0]; return a ? a.label : id; }
  /** Features the learning study can hide for a learner (state.user.cond, e.g. {streak: 'off'}). Everyone outside the study sees everything. */
  function feat(name) { return !(state.user && state.user.cond && state.user.cond[name] === 'off'); }
  /** Learners see A2, B1, B2, C1; the half-levels (A2.1, A2.2 ...) only steer the difficulty inside the app. */
  // the app's C1 topics are B2 grammar (teacher, 12 November, U3 A): topics and tasks show B2.2, the top level is called Top; data keep C1.1 / C1.2
  // 22 November (teacher): C1 is a real level again, written "C1" (no halves); old data C1.1 / C1.2 is still B2.2
  function lv(l) { var r = String(l === null || l === undefined ? '' : l); if (/^C1\.\d$/.test(r)) return 'B2.2'; return r.replace(/\.\d$/, ''); }
  /** The level scale, the test ladder, the test result and the level picker: the app's top level is called Top, not C1. */
  function lvTop(l) { var r = String(l === null || l === undefined ? '' : l), x = r.replace(/\.\d$/, ''); return r === 'C1' ? 'C1' : ((x === 'C1' || r === 'B2.2') ? 'Top' : x); }
  function levelRange(s) { var a = lv(s.levels[0]), b = lv(s.levels[s.levels.length - 1]); return a === b ? a : a + '–' + b; }
  /** One level per topic card, A2, B1 or B2 (teacher, 22 November; authoring/topic_layout.py). The tasks keep their own levels. */
  function cardLevel(s) { var m = (state.meta && skillById(s.id)) || s; return m.card || levelRange(m); }
  function byCard(a, b) { return cardLevel(a) < cardLevel(b) ? -1 : cardLevel(a) > cardLevel(b) ? 1 : 0; }
  /** A topic in a group: its own group, or a second one where learners look for it (indirect questions under Question forms). */
  function inArea(s, aid) { var m = skillById(s.id) || s; return m.area === aid || (m.also_areas || []).indexOf(aid) >= 0; }
  /** The englishfever.com student dashboard (config dashboard_url), or the website home page. */
  var PROMPT_SPLIT = /^((?:Choose|Make|Use|Rewrite|Complete|Start|Imagine|Add|Ask|Give|Put|Change|Write|Turn|Report|Say|Correct|Fill|Match|Join|Finish|Answer|Decide|Find|Rephrase|Transform|Reorder|Order)[^:\n]{0,120}?):\s+([\s\S]*\p{L}[\s\S]*)$/u;
  // the main site: the configured address, else the root of the dashboard / registration address
  function mainSiteUrl() {
    var c = state.config || {};
    if (c.site_url) return c.site_url;
    var u = c.dashboard_url || c.register_url || '';
    try { return u ? new URL(u).origin + '/' : ''; } catch (e) { return ''; }
  }
  function dashboardUrl() { return (state.config && (state.config.dashboard_url || state.config.site_url)) || ''; }
  // ───── which topics are in reach ─────
  function levelIdx(l) { return state.meta.levels.indexOf(l); }
  /** The learner's level: the placement result, else the average of the topic estimates, else unknown (null). */
  function learnerLevel(d) {
    if (d && d.level_now && d.level_now.level) return d.level_now.level;   // from the answers, the level test only as the start (teacher, 6 November)
    if (d && d.placement && d.placement.report && d.placement.report.overall_level) return d.placement.report.overall_level;
    var est = d ? d.skills.filter(function (s) { return s.level_est; }).map(function (s) { return levelIdx(s.level_est); }) : [];
    if (!est.length) return null;
    return state.meta.levels[Math.round(est.reduce(function (a, b) { return a + b; }, 0) / est.length)];
  }
  /** Topics whose tasks start more than two sub-levels above the learner (A2.1 while the level is unknown) wait behind a link. Topics already practised always show. */
  function inReach(s, d) { var l = learnerLevel(d); return s.n > 0 || levelIdx(s.levels[0]) <= (l ? levelIdx(l) : 0) + 2; }
  function showHigh() { try { return localStorage.getItem('ef_show_high') === '1'; } catch (e) { return false; } }
  function setShowHigh(v) { try { localStorage.setItem('ef_show_high', v ? '1' : '0'); } catch (e) {} }
  /** The level to practise a topic at: its own estimate, else the learner's level kept inside the levels the topic has. */
  function topicLevel(s, d) {
    if (s.level_est) return s.level_est;
    var l = learnerLevel(d);
    if (!l) return s.levels[0];
    return state.meta.levels[Math.max(levelIdx(s.levels[0]), Math.min(levelIdx(s.levels[s.levels.length - 1]), levelIdx(l)))];
  }
  /** One tap: a 10-question session in this topic. */
  function startTopic(btn, s, d, source) {
    btn.disabled = true;
    api('session/start', { mode: 'practice', skills: [s.id], levels: [topicLevel(s, d).slice(0, 2)], length: 10, source: source || 'home_topic' }).then(function (r) {
      state.sess = newSess(r.session, r.item); location.hash = '#/session';
    }).catch(function (e) { btn.disabled = false; UI.toast(e.message); });
  }
  function openAreas() { try { return JSON.parse(localStorage.getItem('ef_areas') || '{}') || {}; } catch (e) { return {}; } }
  function rememberArea(id, open) { try { var m = openAreas(); m[id] = open; localStorage.setItem('ef_areas', JSON.stringify(m)); } catch (e) {} }
  function bloomName(n) { return state.meta.bloom[String(n)].name; }
  function bloomDots(n) {
    var d = h('span', { class: 'bloomdots', title: 'Thinking level ' + n + ' of 6: ' + bloomName(n) });
    for (var i = 1; i <= 6; i++) d.appendChild(h('i', { class: i <= n ? 'on' : '' }));
    return d;
  }
  function skillById(id) { return state.meta.skills.filter(function (s) { return s.id === id; })[0]; }
  function pct(c, n) { return n ? Math.round(100 * c / n) : 0; }
  function loading() { return h('div', { class: 'loading', role: 'status' }, h('div', { class: 'spin' }), h('span', { class: 'sr' }, 'Loading')); }
  function show(node) { if (window.DnD) DnD.clear(); root.replaceChildren(node); window.scrollTo(0, 0); var hd = node.querySelector && node.querySelector('h1'); if (hd) { hd.setAttribute('tabindex', '-1'); hd.focus({ preventScroll: true }); } }
  function fail(e) {
    if (e && e.status === 401 && state.user && state.user.role === 'teacher') {
      return show(h('div', { class: 'card', style: 'max-width:520px;margin:30px auto' }, h('h2', null, 'Please sign in again'), h('p', null, e.message),
        state.config.wp_login_url ? h('a', { class: 'btn', href: state.config.wp_login_url }, 'Sign in with englishfever.com') : null));
    }
    show(h('div', { class: 'card' }, h('h2', null, 'Something went wrong'), h('p', null, e.message || 'Please try again.'), h('a', { class: 'btn', href: '#/home' }, 'Back to home')));
  }
  function levelPill(l) { return h('span', { class: 'pill' }, lv(l)); }

  // ───────── install on the phone (home screen) ─────────
  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; });
  window.addEventListener('appinstalled', function () { deferredInstall = null; var c = document.getElementById('install-card'); if (c) c.remove(); });

  function isStandalone() { return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function isIos() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function isPhoneLike() { return (window.matchMedia && window.matchMedia('(max-width: 900px)').matches) || isIos() || /android/i.test(navigator.userAgent); }

  /**
   * A short card about putting the app on the home screen (phones) or installing it (computers whose browser offers a real install button).
   * A computer without an install button gets nothing: there is no honest one-line instruction that fits every browser.
   */
  function installCard(always) {
    var phone = isPhoneLike();
    if (isStandalone() || (!always && !phone)) return null;
    if (!phone && !deferredInstall) return null;
    if (!always) { try { if (Date.now() - (+localStorage.getItem('ef_install_hidden') || 0) < 30 * 86400000) return null; } catch (e) {} }
    if (!always) { try { var vd = JSON.parse(localStorage.getItem('ef_visit_days') || '[]'), today = new Date().toDateString(); if (vd.indexOf(today) < 0) { vd.push(today); localStorage.setItem('ef_visit_days', JSON.stringify(vd.slice(-5))); } if (vd.length < 3) return null; } catch (e) {} }   // only from the third day of use: a first visit has enough to look at
    var how;
    if (deferredInstall) {
      how = h('button', { class: 'btn small', onclick: function () {
        deferredInstall.prompt(); deferredInstall.userChoice.then(function () { deferredInstall = null; var c = document.getElementById('install-card'); if (c) c.remove(); });
      } }, 'Install the app');
    } else if (isIos()) {
      how = h('span', { class: 'small' }, 'In Safari tap ', h('b', null, 'Share'), ' (the square with an arrow), then ', h('b', null, 'Add to Home Screen'), '.');
    } else if (/android/i.test(navigator.userAgent)) {
      how = h('span', { class: 'small' }, 'On your phone, open the browser menu (⋮) and choose ', h('b', null, 'Install app'), ' or ', h('b', null, 'Add to Home screen'), '.');
    } else {
      return null;
    }
    return h('div', { id: 'install-card', class: 'card pad-s row between', style: 'margin-bottom:16px' },
      h('div', null, h('b', { style: 'color:var(--text)' }, phone ? 'Add to your phone’s home screen' : 'Install the app on this computer'), h('div', { style: 'margin-top:6px' }, how)),
      always ? null : h('button', { class: 'linkbtn small', onclick: function () { try { localStorage.setItem('ef_install_hidden', String(Date.now())); } catch (e) {} var c = document.getElementById('install-card'); if (c) c.remove(); } }, 'Not now'));
  }

  // ───────── registering on the website ─────────
  // Registration needs an email confirmation, which can take a while. The app remembers the click so a returning
  // guest sees "Sign in" instead of the sign-up invitation.
  function regPending() { try { return Date.now() - (+localStorage.getItem('ef_reg') || 0) < 7 * 86400000; } catch (e) { return false; } }
  function registerLink(cls, label) {
    return h('a', { class: cls, href: 'register.php', onclick: function () { try { localStorage.setItem('ef_reg', String(Date.now())); } catch (e) {} } }, label);
  }

  // ───────── boot ─────────
  function boot() {
    if (document.body.getAttribute('data-embed') === 'card') return embedCard();
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
    Promise.all([api('config'), api('meta'), api('me')]).then(function (r) {
      state.config = r[0]; state.meta = r[1]; state.user = r[2].user; state.welcome = r[2].welcome || null;
      footer.replaceChildren(
        h('div', null, state.config.site_url ? h('span', null, h('a', { href: state.config.site_url }, '← englishfever.com'), ' · ') : null, h('a', { href: state.config.privacy_url, target: '_blank', rel: 'noopener' }, 'Privacy policy'), ' · ',
          state.config.contact_email ? h('a', { href: 'mailto:' + state.config.contact_email }, state.config.contact_email) : null),
        h('div', { class: 'small', style: 'margin-top:4px;opacity:.7' }, 'Version ' + (state.config.version || 'dev')));
      if (state.user) startHeartbeat();
      if (state.user && !state.user.guest) { try { localStorage.removeItem('ef_reg'); } catch (e) {} }
      window.addEventListener('hashchange', route);
      ['pointerdown', 'keydown', 'scroll', 'input'].forEach(function (ev) { window.addEventListener(ev, function () { state.lastInteraction = Date.now(); }, { passive: true }); });
      route();
    }).catch(function (e) {
      var offline = !navigator.onLine || /failed to fetch|network|load failed/i.test(e.message || '');
      root.replaceChildren(h('div', { class: 'card', style: 'max-width:480px;margin:40px auto;text-align:center' },
        h('h2', null, offline ? 'You are offline' : 'The app cannot start'),
        h('p', null, offline ? 'Practice needs an internet connection. Connect and try again.' : e.message),
        h('button', { class: 'btn', onclick: function () { location.reload(); } }, 'Try again')));
    });
  }

  // ───────── time tracking ─────────
  var hbTimer = null, hbLast = Date.now();
  function startHeartbeat() {
    if (hbTimer) return;
    hbLast = Date.now();
    hbTimer = setInterval(function () {
      var now = Date.now();
      var secs = Math.min(60, Math.round((now - hbLast) / 1000));
      hbLast = now;
      if (!state.user || document.visibilityState !== 'visible' || now - state.lastInteraction > 60000 || secs < 1) return;
      state.todaySeconds += secs;
      renderChips();
      api('heartbeat', { seconds: secs }).then(function (r) { if (r && r.pulse) { state.pulse = r.pulse; renderChips(); } }).catch(function () {});
    }, 30000);   // every 30 seconds: a third of the requests of before (October outage)
  }

  function stopHeartbeat() { if (hbTimer) { clearInterval(hbTimer); hbTimer = null; } state.todaySeconds = 0; state.streak = 0; clearHistories(); }

  // ───────── chrome (top bar and mobile tabs) ─────────
  function renderChrome(active) {
    if (!state.user) { chrome.replaceChildren(); return; }
    var teacher = state.user.role === 'teacher';
    var items = teacher
      ? [['#/teacher', 'Students', 'users']].concat(state.user.admin ? [['#/reports', 'Reports', 'flag', state.user.reports_open], ['#/tasks', 'Add questions', 'book'], ['#/usage', 'Usage', 'up']] : []).concat([['#/rules', 'Grammar rules', 'bookopen'], ['#/leaderboard', state.config.wall_on ? 'Together' : 'Leaderboard', 'trophy'], ['#/profile', 'Profile', 'user']])   // teachers choose topics on Grammar rules like learners (teacher, 16 December); the old picker stays at #/topics
      : [['#/home', 'Home', 'home'], ['#/rules', 'Rules', 'bookopen'], ['#/practice', 'Progress', 'target'], ['#/leaderboard', state.config.wall_on ? 'Together' : 'Ranking', 'trophy']];   // the profile is the round avatar in the top right corner on every screen; Rules took its tab (teacher, 16 December)
    if (!feat('leaderboard')) items = items.filter(function (i) { return i[0] !== '#/leaderboard'; });
    var nav = h('nav', { class: 'nav', 'aria-label': 'Main' }, items.map(function (i) {
      return h('a', { href: i[0], 'aria-current': active === i[0] ? 'page' : null }, { Rules: 'Grammar rules', Ranking: 'Leaderboard' }[i[1]] || i[1], i[3] ? h('span', { class: 'badge' }, String(i[3])) : null);
    }));
    var tabs = h('nav', { class: 'tabbar', 'aria-label': 'Main' }, items.map(function (i) {
      // icons only, no words under them (teacher, 15 December); the name stays for screen readers
      return h('a', { href: i[0], 'aria-label': i[1], 'aria-current': active === i[0] ? 'page' : null }, i[2] === 'user' ? UI.avatar(state.user.avatar, state.user.nickname, 28) : icon(i[2]), h('span', { class: 'tab-lbl' }, i[1]), i[3] ? h('span', { class: 'badge' }, String(i[3])) : null);
    }));
    var chips = h('div', { class: 'chips', id: 'chips' });
    // the name in the corner always leads home in the app; the website is the small link on the right (teacher, 14 December, learner
    // feedback: "I pressed English Fever and landed on another website")
    var bar = h('header', { class: 'topbar' }, h('div', { class: 'topbar-in' },
      siteLogo(teacher),
      nav, h('div', { class: 'spacer' }), chips,
      h('a', { class: 'avatar-link', href: '#/profile', 'aria-label': 'Your profile' }, UI.avatar(state.user.avatar, state.user.nickname, 32))));
    chrome.replaceChildren(bar, tabs);
    renderChips();
  }

  // ───────── the bell (teacher, 12 December): report answers, platform news, a mini survey now and then ─────────
  function seenNews() { try { return JSON.parse(localStorage.getItem('ef_news_seen') || '[]'); } catch (e) { return []; } }
  function bellCount(n) {
    if (!n) return 0;
    var seen = seenNews(), r = n.reports || {};
    return (n.survey ? 1 : 0) + (r.fixed || []).length + (r.dismissed || []).length + (n.news || []).filter(function (x) { return seen.indexOf(x.id) < 0; }).length;
  }
  function loadNotices() {
    if (!state.user || state.user.role === 'teacher') return;
    api('notices').then(function (n) { state.notices = n; renderChips(); }).catch(function () {});
  }
  function bellButton() {
    if (!state.user || state.user.role === 'teacher') return null;
    var k = bellCount(state.notices);
    return h('button', { type: 'button', class: 'chip-top bell' + (k ? ' has' : ''), 'aria-label': 'Notifications' + (k ? ': ' + k + ' new' : ''), onclick: openBell },
      icon('bell'), k ? h('span', { class: 'bell-n' }, String(k)) : null);
  }
  function openBell() {
    var n = state.notices || {}, body = h('div', { class: 'bellp' });
    var m = UI.modal(body); closeX(m);
    track('bell', 'open');
    function draw() {
      var parts = [h('h2', null, 'Notifications')];
      if (n.survey) parts.push(surveyCard(function () { n.survey = false; renderChips(); draw(); }));
      var rn = reportNewsCard(n.reports);
      if (rn) { rn.addEventListener('click', function (e) { if (e.target.closest('button')) setTimeout(function () { m.close(); loadNotices(); }, 300); }); parts.push(rn); }
      var seen = seenNews();
      (n.news || []).forEach(function (x) {
        parts.push(h('div', { class: 'bell-news' + (seen.indexOf(x.id) < 0 ? ' new' : '') }, h('div', { class: 'small muted' }, new Date(x.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })),
          h('b', null, x.title), h('p', null, x.text)));
      });
      if (parts.length === 1) parts.push(h('p', { class: 'muted' }, 'Nothing new right now.'));
      body.replaceChildren.apply(body, parts);
    }
    draw();
    try { localStorage.setItem('ef_news_seen', JSON.stringify(seenNews().concat((n.news || []).map(function (x) { return x.id; })).slice(-100))); } catch (e) {}
    setTimeout(renderChips, 50);
  }
  /** The mini survey: two rows of five faces and an optional comment; "Not now" asks again in 4 weeks. */
  function surveyCard(done) {
    var FACES = ['😣', '😕', '😐', '🙂', '😄'], val = { mood: null, grammar: null };
    function row(key, label) {
      var btns = FACES.map(function (f, i) {
        return h('button', { type: 'button', class: 'sv-face', 'aria-label': label + ': ' + (i + 1) + ' of 5', onclick: function () {
          val[key] = i + 1; btns.forEach(function (b, j) { b.classList.toggle('on', j === i); }); send.disabled = !(val.mood && val.grammar);
        } }, f);
      });
      return h('div', { class: 'sv-row' }, h('b', null, label), h('div', { class: 'sv-faces' }, btns));
    }
    var txt = h('textarea', { class: 'sv-text', rows: '2', maxlength: '300', placeholder: 'Anything to tell us? (optional)' });
    var send = h('button', { type: 'button', class: 'btn small', disabled: true }, 'Send');
    var later = h('button', { type: 'button', class: 'btn ghost small' }, 'Not now');
    var card = h('div', { class: 'card sv' }, h('div', { class: 'label' }, 'Mini survey · 10 seconds'),
      row('mood', 'How are you doing?'), row('grammar', 'How is your grammar going?'), txt, h('div', { class: 'row', style: 'gap:10px;margin-top:10px' }, send, later));
    send.addEventListener('click', function () {
      send.disabled = true;
      api('survey/answer', { mood: val.mood, grammar: val.grammar, comment: txt.value }).then(function () { UI.toast('Thank you! 💛'); done(); })
        .catch(function (e) { send.disabled = false; UI.toast(e.message); });
    });
    later.addEventListener('click', function () { api('survey/answer', {}).catch(function () {}); done(); });
    return card;
  }

  /** Company in the top bar, next to the streak: a green dot and a number = learning now; the people icon and a number = showed up today (while fewer than 3 are online). Never for fewer than 3. */
  function pulseChip() {
    var pu = state.pulse;
    if (!pu || !(pu.now >= 3 || pu.today >= 3)) return null;
    var live = pu.now >= 3, num = live ? pu.now : pu.today, tip = live ? 'learning now' : 'showed up today';
    return h('span', { class: 'chip-top chip-pulse', title: num + ' ' + tip, 'aria-label': num + ' ' + tip }, live ? h('i', { class: 'pulse-dot', 'aria-hidden': 'true' }) : icon('users'), String(num));
  }

  function renderChips() {
    var c = document.getElementById('chips');
    if (!c || !state.user || state.user.role === 'teacher') return;
    c.replaceChildren(
      state.user.guest ? h('button', { class: 'chip-top', style: 'background:none;cursor:pointer', title: 'Guest: results are not saved', onclick: function () { guestInvite(true); } }, 'Guest', h('span', { class: 'chip-more' }, ' · save progress')) : null,
      feat('streak') ? h('span', { class: 'chip-top', title: 'Days you practised' }, icon('flame'), String(state.streak), h('span', { class: 'chip-unit' }, ' day' + (state.streak === 1 ? '' : 's'))) : null,   // all days with practice, not the streak (teacher, 15 December)
      pulseChip(),
      bellButton(),
      h('span', { class: 'chip-top hide-m', title: 'Time practised today' }, icon('clock'), UI.fmtDuration(state.todaySeconds)));
  }

  function refreshDash() {
    return api('dashboard').then(function (d) {
      if (!state.notices) loadNotices();
      state.dash = d; state.todaySeconds = d.today.seconds; state.streak = d.streak.days != null ? d.streak.days : d.streak.current; state.pulse = d.pulse || state.pulse;
      renderChips();
      return d;
    });
  }

  // ───────── router ─────────
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

  /** Usage log (teacher, 28 October; docs/USAGE.md): named actions only, sent in small batches. Teachers are not logged. */
  var evQueue = [];
  function track(ev, detail) {
    if (!state.user || state.user.role === 'teacher') return;
    evQueue.push([ev, detail || '']);
    if (evQueue.length >= 20) flushEvents();
  }
  function flushEvents() {
    if (!evQueue.length) return;
    var batch = evQueue.splice(0, 50);
    try {
      fetch('api.php?r=event', { method: 'POST', credentials: 'same-origin', keepalive: true, headers: { 'X-EF': '1', 'Content-Type': 'application/json' }, body: JSON.stringify({ events: batch }) }).catch(function () {});
    } catch (e) {}
  }
  setInterval(flushEvents, 10000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushEvents(); });
  // a reload or a closed tab: what is still waiting is kept in the browser and sent on the next visit (a request at that moment may not get through)
  window.addEventListener('pagehide', function () { try { if (evQueue.length) localStorage.setItem('ef_evq', JSON.stringify(evQueue.slice(0, 50))); } catch (e) {} evQueue = []; });
  try { var savedEv = JSON.parse(localStorage.getItem('ef_evq') || '[]'); localStorage.removeItem('ef_evq'); if (Array.isArray(savedEv)) evQueue = savedEv.slice(0, 50); } catch (e) {}

  /** A Home button that also works when the page was opened over Home (the level report from the My level tile): the address is already #/home, so following the link would change nothing (teacher, 3 November). */
  function homeLink() {
    return h('a', { class: 'btn ghost', href: '#/home', onclick: function (e) { if (location.hash === '#/home') { e.preventDefault(); route(); window.scrollTo(0, 0); } } }, 'Home');
  }

  function route() {
    var hash = location.hash || '#/';
    var parts = hash.replace(/^#\/?/, '').split('/');
    var name = parts[0] || '';
    if (name === 'topic' && /^[a-z0-9_]+$/.test(parts[1] || '')) { try { sessionStorage.setItem('ef_after_login', '#/topic/' + parts[1]); } catch (e) {} }   // a link from a lesson (rule card in Tutor LMS, teacher, 27 November): kept until the learner is in
    if (!state.user) { renderChrome(); return viewWelcome(); }
    var after = null; try { after = sessionStorage.getItem('ef_after_login'); } catch (e) {}
    if (after && (name === 'topic' || ((name === '' || name === 'welcome' || name === 'home') && !(state.user.provider === 'wp' && !state.user.nick_set)))) {
      try { sessionStorage.removeItem('ef_after_login'); } catch (e) {}
      if (name !== 'topic') { location.hash = after; return; }
    }
    startHeartbeat();
    var u = state.user;
    if (!u.nick_set && u.provider === 'wp' && name !== 'nickname') { location.hash = '#/nickname'; return; }
    if (name === '' || name === 'welcome') { location.hash = u.role === 'teacher' ? '#/teacher' : '#/home'; return; }
    renderChrome('#/' + name);
    if (['home', 'practice', 'rules', 'leaderboard', 'profile', 'placement', 'summary'].indexOf(name) >= 0) track('page', name);
    show(loading());
    var v = {
      home: viewHome, practice: viewPractice, topics: function () { viewPracticePicker(); }, placement: viewPlacementIntro, session: viewSession, summary: viewSummary,
      leaderboard: viewLeaderboard, profile: viewProfile, teacher: function () { return parts[1] === 'student' ? viewTeacherStudent(parts[2]) : viewTeacher(); },
      history: viewHistory, nickname: viewNickname, rules: viewRules, topic: viewTopicLink, reports: viewReports, tasks: viewTasks, evidence: viewEvidence, usage: viewUsage,
    }[name];
    if ((name.indexOf('teacher') === 0 || name === 'reports' || name === 'tasks' || name === 'evidence' || name === 'usage') && u.role !== 'teacher') { location.hash = '#/home'; return; }
    // Reports, Add questions and Usage: the site owner only (teacher, 14 December); the server also refuses them (403)
    if ((name === 'reports' || name === 'tasks' || name === 'evidence' || name === 'usage') && !u.admin) { location.hash = '#/teacher'; return; }
    (v || viewHome)(parts);
  }

  // ───────── welcome / sign in ─────────
  function viewWelcome() {
    var cfg = state.config;
    var errBox = h('div');
    var nick = h('input', { type: 'text', id: 'nick', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', maxlength: '30', placeholder: 'e.g. Anna' });
    var shownAt = Date.now();
    var trap = h('input', { type: 'text', name: 'website', id: 'website', tabindex: '-1', autocomplete: 'off' });
    var guestForm = h('form', { novalidate: true, onsubmit: function (e) {
      e.preventDefault(); errBox.replaceChildren();
      var btn = guestForm.querySelector('button[type=submit]'); btn.disabled = true;
      // The server refuses forms sent within 1.2 s of opening (bots). A fast person just waits a moment, unseen.
      setTimeout(function () {
        api('guest', { nickname: nick.value, t: Date.now() - shownAt, website: trap.value }).then(function (r) {
          state.user = r.user; startHeartbeat(); go('#/home');
        }).catch(function (err) { btn.disabled = false; errBox.replaceChildren(h('div', { class: 'err', role: 'alert' }, err.message)); });
      }, Math.max(0, 1300 - (Date.now() - shownAt)));
    } },
      h('div', { class: 'field' }, h('label', { for: 'nick' }, 'Your name or a nickname'), nick),
      h('div', { 'aria-hidden': 'true', style: 'position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden' }, h('label', { for: 'website' }, 'Leave this empty'), trap), // a trap for bots
      errBox,
      h('button', { class: 'btn block', type: 'submit' }, 'Continue as guest'),   // the main way in for a new person (teacher, 27 October)
      null);

    // The landing page (teacher's design, 3 November): one idea per band, one main button, the guest way one tap away.
    var guestBox = h('div', { class: 'lp-guest', hidden: !navigator.webdriver }, guestForm);   // open for automated browser tests (they fill in the name straight away)
    function openGuest() {
      guestBox.hidden = false; track('page', 'welcome_guest');
      guestBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function () { nick.focus(); }, 350);
    }
    function startBtn(label) {   // the main way in: straight in as a guest, the account is the second way (teacher, 12 November, S9 A)
      return h('button', { type: 'button', class: 'btn lp-btn', onclick: openGuest }, label + ' →');
    }
    var loginBtn = cfg.sso ? h('a', { class: 'lp-login', href: cfg.wp_login_url }, 'Log in') : null;
    // the sample question: tap an option, see the explanation
    var fb = h('div', { class: 'lp-fb', hidden: true });
    var opts = h('div', { class: 'lp-opts' }, ['used', 'use', 'using'].map(function (o) {
      return h('button', { type: 'button', class: 'lp-opt', onclick: function (e) {
        var right = o === 'use';
        opts.querySelectorAll('.lp-opt').forEach(function (b) { b.classList.remove('ok', 'no'); b.disabled = true; });
        e.currentTarget.classList.add(right ? 'ok' : 'no');
        if (!right) opts.children[1].classList.add('ok');
        fb.hidden = false;
        fb.replaceChildren(h('b', null, (right ? '' : 'Not quite. ') + 'After ‘didn’t’, use the base form: use.'), h('i', null, 'I didn’t use to understand grammar. Now I do.'));
      } }, o, h('span', { class: 'lp-tick', 'aria-hidden': 'true' }, icon('check')));
    }));
    var wave = h('div', { class: 'lp-wave' }, sv('svg', { viewBox: '0 0 600 60', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
      sv('path', { d: 'M0 50 C 120 40, 200 20, 300 38 S 480 30, 600 10', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', opacity: '.5' }),
      sv('circle', { cx: '60', cy: '44', r: '5', fill: 'currentColor' }), sv('circle', { cx: '300', cy: '38', r: '5', fill: 'currentColor' }), sv('circle', { cx: '545', cy: '18', r: '5', fill: 'currentColor' })]));
    var stairs = h('div', { class: 'lp-stairs' }, sv('svg', { viewBox: '0 0 260 70', 'aria-hidden': 'true' }, [
      sv('path', { d: 'M2 68H40V56H75V44H110V32H150V20H190V6H245V18', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' })]));
    var guestLink = cfg.register_url ? registerLink('lp-link', 'Or create a free account') : null;

    show(h('div', { class: 'lp' },
      h('div', { class: 'lp-top' }, h('span', { class: 'lp-brand' }, 'englishfever'), h('span', { class: 'spacer' }), loginBtn),   // no Beta label (teacher, 15 December)
      h('section', { class: 'lp-band lp-hero' },
        h('p', { class: 'lp-eyebrow' }, 'English grammar · A2–C1'),
        h('h1', null, 'I didn’t use to ', h('span', { class: 'lp-acc' }, 'understand grammar.')),
        h('p', { class: 'lp-lead' }, 'Now the rules are starting to make sense.'),
        h('p', { class: 'lp-sub' }, 'Short practice. Clear explanations. One step at a time.'),
        startBtn('Start practising'),
        cfg.register_url ? h('div', null, guestLink) : null,
        guestBox,
        wave),
      h('section', { class: 'lp-band lp-alt lp-split' },
        h('div', null, h('h2', null, 'From guessing to understanding.'),
          h('p', null, 'You recognise the words. But choosing the right answer still feels uncertain.'),
          h('p', null, 'Practise a little, understand the reason, and try again.')),
        h('div', { class: 'lp-gu', 'aria-hidden': 'true' }, h('s', null, 'Guess.'), h('span', { class: 'lp-acc' }, 'Understand.'))),
      h('section', { class: 'lp-band' },
        h('h2', { class: 'lp-c' }, 'A small question.', h('br'), 'A useful explanation.'),
        h('div', { class: 'lp-demo' },
          h('p', { class: 'lp-eyebrow lp-acc' }, 'Used to · past habits'),
          h('p', { class: 'lp-q' }, 'I didn’t ___ to understand grammar.'),
          opts, fb),
        h('p', { class: 'lp-c' }, h('button', { type: 'button', class: 'lp-link lp-teal', onclick: openGuest }, 'Try a question yourself →'))),
      h('section', { class: 'lp-band lp-alt lp-c' },
        h('h2', null, h('span', { class: 'lp-acc' }, 'Practice makes progress.')),
        h('p', { class: 'lp-lead' }, 'Perfect can wait.'),
        h('p', null, 'You don’t need to master everything today.', h('br'), 'Start with one thing that becomes clearer.'),
        stairs,
        startBtn('Take the first step')),
      h('section', { class: 'lp-band' },
        h('h2', null, 'Success is built in small steps.'),
        h('div', { class: 'lp-steps' },
          [['01', 'Choose your level', 'A2 to C1'], ['02', 'Practise a little', 'Short grammar questions'], ['03', 'Understand why', 'Feedback after every answer']].map(function (x) {
            return h('div', null, h('b', { class: 'lp-acc' }, x[0]), h('strong', null, x[1]), h('span', null, x[2]));
          }))),
      h('section', { class: 'lp-band lp-alt lp-c' },
        h('h2', null, 'Your next step can be small.'),
        h('p', { class: 'lp-lead' }, 'Make it a little grammar practice.'),
        startBtn('Start practising'),
        cfg.sso ? h('p', { class: 'lp-sub' }, 'Already have an account? ', h('a', { href: cfg.wp_login_url }, 'Log in')) : h('p', { class: 'lp-sub' }, guestLink.cloneNode(true)))));
    var lastGuest = document.querySelector('.lp .lp-band:last-child .lp-link');
    if (lastGuest) lastGuest.addEventListener('click', openGuest);
  }

  // The invitation shown to guests after practice: create a free account to keep the results.
  function guestInvite(force) {
    if (!state.user || !state.user.guest || !state.config) return;
    if (!force) {
      try { if (Date.now() - (+localStorage.getItem('ef_invite') || 0) < 86400000) return; } catch (e) {}
    }
    try { localStorage.setItem('ef_invite', String(Date.now())); } catch (e) {}
    var cfg = state.config;
    var m = UI.modal(h('div', null,
      h('div', { class: 'label' }, 'Keep your progress'),
      h('h2', null, 'Save your results with a free account'),
      h('p', null, 'Guest results are lost if you clear your browser or change device.'),
      h('div', { class: 'row' },
        cfg.register_url ? registerLink('btn', 'Create free account') : null,
        cfg.sso ? h('a', { class: cfg.register_url ? 'btn ghost' : 'btn', href: cfg.wp_login_url }, 'I already have an account') : null,
        h('button', { class: 'linkbtn', id: 'later' }, 'Not now'))));
    m.el.querySelector('#later').onclick = m.close;
  }

  /** Starts one step of My learning path; remembers it, so the summary can offer the next step (teacher, 29 October). */
  function startPathStep(el, st, recommended, len) {   // recommended: every other time the server makes it a review of earlier steps (teacher, 6 November)
    el.disabled = true;
    track('path_step', st.id);
    var check = st.status === 'likely' || !!st.check;   // probably known, or not asked in the level test: a 5-task quick check of check / use tasks (teacher, 3 November)
    api('session/start', { mode: 'practice', skills: st.topics, levels: st.levels || [st.level], length: len || (check ? 5 : 10), source: check ? 'path_check' : 'path', recommended: !!recommended }).then(function (r) {
      state.sess = newSess(r.session, r.item); state.sess.pathStep = st.id;
      if (r.review) state.sess.pathStep = null;   // the server made it a review of earlier steps: it is not this step's practice (teacher, 15 December)
      try { if (r.review) localStorage.removeItem('ef_pathstep'); else localStorage.setItem('ef_pathstep', JSON.stringify({ sid: r.session.id, step: st.id })); } catch (e) {}   // survives a reload in the middle
      location.hash = '#/session';
    }).catch(function (e) { el.disabled = false; UI.toast(e.message); });
  }
  /** "Remind me every day" (teacher, 3 November): a daily event in the learner's own calendar at a time they choose.
      Nothing is stored or sent: the calendar file is made in the browser (Apple / Outlook), or Google Calendar opens with the event filled in. */
  function reminderCard(preset, direct) {
    var card = h('div', { class: 'card pad-s remind', style: 'margin-bottom:16px' });
    var now = new Date(); now.setMinutes(now.getMinutes() < 30 ? 30 : 60, 0, 0);
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    var time = h('input', { type: 'time', value: preset || (two(now.getHours()) + ':' + two(now.getMinutes())), 'aria-label': 'Time', class: 'remind-t' });
    function start() {   // tomorrow at the chosen time, as local "floating" time: the calendar keeps it at that hour
      var p = (time.value || '18:00').split(':'), d = new Date(); d.setDate(d.getDate() + 1); d.setHours(+p[0], +p[1], 0, 0);
      var e = new Date(d.getTime() + 10 * 60000);
      var f = function (x) { return x.getFullYear() + two(x.getMonth() + 1) + two(x.getDate()) + 'T' + two(x.getHours()) + two(x.getMinutes()) + '00'; };
      return [f(d), f(e)];
    }
    var TITLE = 'English Fever: 5 minutes of grammar', URL_APP = 'https://practice.englishfever.com/', DESC = 'A short practice round: ' + URL_APP;
    var ics = h('a', { class: 'btn small', href: '#' }, 'Add to my calendar');
    ics.addEventListener('click', function () {
      var t = start();
      var body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//English Fever//practice//EN', 'BEGIN:VEVENT', 'UID:ef-' + Date.now() + '@practice.englishfever.com',
        'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART:' + t[0], 'DTEND:' + t[1], 'RRULE:FREQ=DAILY',
        'SUMMARY:' + TITLE, 'DESCRIPTION:' + DESC, 'URL:' + URL_APP,
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + TITLE, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      ics.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(body);
      ics.setAttribute('download', 'english-fever-reminder.ics');
      track('reminder', 'calendar');
    });
    var g = h('a', { class: 'btn small', target: '_blank', rel: 'noopener', href: '#' }, 'Google Calendar');
    g.addEventListener('click', function () {
      var t = start();
      g.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(TITLE) + '&dates=' + t[0] + '/' + t[1] +
        '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY') + '&details=' + encodeURIComponent(DESC);
      track('reminder', 'google');
    });
    var open = h('button', { type: 'button', class: 'btn ghost small' }, '🔔 Remind me every day');
    open.addEventListener('click', function () {
      // the same two buttons everywhere (teacher, 3 November): Google Calendar, or a calendar file for any other calendar (Apple, Outlook ...)
      g.className = 'btn small'; g.textContent = 'Add to Google Calendar';
      ics.className = 'btn ghost small'; ics.textContent = 'Other calendar';
      var btns = [g, ics];
      card.replaceChildren(h('div', { class: 'row', style: 'gap:10px;flex-wrap:wrap;align-items:center' },
        h('span', null, '🔔 Every day at'), time, btns));
    });
    card.append(open);
    if (direct) { card.className = 'remind tw-cal'; open.click(); }   // from This week on Home: straight to the calendar buttons
    return card;
  }

  /** After a step from My learning path: "Continue with" the next step that is not mastered yet. */
  function pathNextCard(doneId) {
    var card = h('div', { class: 'card pathnext', style: 'margin-bottom:16px' });
    api('path').then(function (p) {
      var i = p.steps.findIndex(function (x) { return x.id === doneId; });
      var nx = p.steps.slice(i + 1).find(function (x) { return x.status !== 'done'; });
      if (!nx) { card.remove(); return; }
      var b = h('button', { type: 'button', class: 'btn' }, 'Continue with ' + nx.label, icon('arrow'));
      b.addEventListener('click', function () { startPathStep(b, nx); });
      card.append(h('div', { class: 'row between', style: 'gap:12px' },
        h('div', null, h('div', { class: 'label' }, 'My learning path'), h('b', { style: 'color:var(--text)' }, 'Next step: ' + nx.label), h('div', { class: 'small muted' }, lv(nx.level))), b));
    }).catch(function () { card.remove(); });
    return card;
  }

  /** My learning path: the course-book order and what this learner has mastered (docs/LEARNING-PATH.md).
      Shows the current step with a button, the next few steps and how many are done; "All steps" opens the whole path. */
  function pathCard(nextOnly) {   // nextOnly: the recommended step and the 2 after it, See more = up to 10 further steps (progress page, teacher, 16 December)
    var card = h('div', { class: 'card pathcard' }, h('div', { class: 'row between' }, h('h2', { style: 'margin:0' }, 'My learning path'), h('span', { class: 'small muted' }, '…')));
    var all = false;
    function start(el, st) { startPathStep(el, st, st.id === path.current); }
    // accuracy as a colour: pink → orange → yellow → yellow-green → green (hue -15° … 140°); grey = not tried yet
    function hue(p) { return 'hsl(' + ((-15 + 1.55 * p + 360) % 360) + ' 62% 46%)'; }
    // no numbers (teacher, 3 November): a word for the state and a green line for how far it is learned
    var STATE = { mastered: 'Mastered ★', learned: 'Learned', known: 'Known ✓', refresh: 'Time to refresh', strengthen: 'Strengthen the basics',
                  likely: 'Probably known: a quick check', work: 'In progress', 'new': 'New' };
    function node(st) {
      var rec = st.id === path.current, ok = ['mastered', 'learned', 'known', 'refresh'].indexOf(st.status) >= 0;
      var el = h('button', { type: 'button', class: 'pnode ' + st.status + (rec ? ' rec' : ''), onclick: function () { start(el, st); } },
        h('span', { class: 'pdot' + (ok ? ' ok' : ''), 'aria-hidden': 'true' }, ok ? icon('check') : ''),
        h('span', { class: 'pbody' },
          h('span', { class: 'ptext' }, rec ? h('span', { class: 'prec' }, '★ Recommended') : null, h('b', null, st.label),
            h('small', null, lv(st.level) + ' · ' + ((st.check && st.status === 'new') ? 'Quick check' : (STATE[st.status] || ''))),
            st.status === 'strengthen' ? h('small', { class: 'path-reason' }, 'Recent answers suggest revisiting this topic. Your overall level has not changed.') : null,
            st.progress > 0 ? h('span', { class: 'mini green' }, h('i', { style: 'width:' + Math.round(Math.max(0.04, st.progress) * 100) + '%' })) : null),
          rec ? h('span', { class: 'prec-go', 'aria-hidden': 'true' }, icon('arrow')) : null));   // no separate Go button: the step itself is the button, like Practise now on Home (teacher, 6 November)
      return el;
    }
    var path = null;
    function draw() {
      var steps = path.steps;
      // no level test yet and fewer than 3 steps practised: the path cannot say much yet (teacher, 3 November)
      if (!path.placed && steps.filter(function (x) { return x.answers > 0; }).length < 3) {
        card.replaceChildren(h('h2', { style: 'margin:0 0 6px' }, 'My learning path'),
          h('p', { class: 'muted', style: 'margin:0 0 12px' }, 'Find your level first, and your path appears here.'),
          h('div', { class: 'row', style: 'gap:14px;align-items:center' }, h('a', { class: 'btn', href: '#/placement' }, 'Find my level', icon('arrow')),
            h('a', { class: 'linkbtn', href: '#/rules' }, 'or choose a topic')));
        return;
      }
      var ci = steps.findIndex(function (s) { return s.id === path.current; });
      var from = ci < 0 ? 0 : ci, rest = steps.slice(from + 3, from + 13).length;
      var show = nextOnly ? steps.map(function (s, i) { return [s, i]; }).filter(function (p) { return p[1] >= from && p[1] < from + (all ? 13 : 3); })
        : all ? steps.map(function (s, i) { return [s, i]; })
        : steps.map(function (s, i) { return [s, i]; }).filter(function (p) { return ci < 0 ? p[1] >= steps.length - 3 : (p[1] >= ci - 2 && p[1] <= ci + 2); });   // two steps done before it, then the recommended step (teacher, 12 December: the path reads as an order)
      // the whole level at a glance (teacher, 16 November): "A2: 6 of 14 steps done" with a line; the level of the recommended step
      var cur = ci >= 0 ? steps[ci] : steps[steps.length - 1], L = lv(cur.level);
      var mine = steps.filter(function (x) { return lv(x.level) === L; }), nDone = mine.filter(function (x) { return x.done; }).length;
      var over = h('div', { class: 'pover' }, h('div', { class: 'pover-t' }, h('b', null, L), ': ' + nDone + ' of ' + mine.length + ' steps done'),
        h('div', { class: 'meter green', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(mine.length), 'aria-valuenow': String(nDone) }, h('i', { style: 'width:' + Math.round(100 * nDone / Math.max(1, mine.length)) + '%' })));
      card.replaceChildren(
        h('h2', { style: 'margin:0' }, 'My learning path'), h('p', { class: 'muted path-sub' }, nextOnly ? 'Your next steps.' : 'The recommended order. Start at the top.'),
        over,
        h('div', { class: 'ppath' }, show.map(function (p) { return node(p[0]); })),
        nextOnly && !rest ? null : h('button', { type: 'button', class: 'btn ghost small', style: 'margin-top:6px', onclick: function () { all = !all; draw(); } }, all ? 'Show less' : (nextOnly ? 'See more (' + rest + ' next steps)' : 'All steps')));
    }
    api('path').then(function (r) { var k = 0; r.steps.forEach(function (st) { if (!st.needs) st.num = ++k; }); path = r; draw(); }).catch(function () { card.remove(); });
    return card;
  }

  /** Guests: two clear buttons, no explanation text (teacher, 27 October: everyone knows what Log in and Create account do). */
  function guestBanner() {
    var cfg = state.config, pending = regPending();
    var create = cfg.register_url ? registerLink('btn', 'Create account') : null;
    var signin = cfg.sso ? h('a', { class: 'btn ghost', href: cfg.wp_login_url }, icon('user'), 'Log in') : null;
    if (!create && !signin) return null;
    return h('div', { class: 'guestbar' }, signin, create);
  }

  // ───────── research (teacher, 5 November) ─────────
  // Every registered learner is in the study with anonymised data; Profile → Your data → Research explains it and has one button to say no.
  var STUDY = {
    en: { title: 'Research', body: 'Your learning data may be collected in anonymous form and used in a study for a master\'s thesis at the University of Latvia about English learning habits. Your name is never used. If you do not want to take part, press the button below: your data will then be left out of the study.',
      no: 'I do not agree to take part in the study', out: 'You are not taking part in the study. Your data is left out.', back: 'Take part again', done: 'You are not taking part in the study.', thanks: 'Thank you! You are taking part again.' },
    lv: { title: 'Pētījums', body: 'Tavi mācību dati anonīmā veidā var tikt apkopoti un izmantoti Latvijas Universitātes maģistra darba pētījumā par angļu valodas mācību ieradumiem. Tavs vārds netiek izmantots. Ja nevēlies piedalīties, nospied pogu zemāk: tad tavi dati pētījumā netiks iekļauti.',
      no: 'Nepiekrītu dalībai pētījumā', out: 'Tu nepiedalies pētījumā. Tavi dati netiek iekļauti.', back: 'Piedalīties atkal', done: 'Tu nepiedalies pētījumā.', thanks: 'Paldies! Tu atkal piedalies.' },
  };
  function studyModal() {
    var d = STUDY[state.user.lang === 'lv' ? 'lv' : 'en'], msg = h('div');
    var out = state.user.research === 2;
    var btn = h('button', { class: 'btn block ' + (out ? 'ghost' : 'ghost danger-text'), id: 'study-btn', style: 'margin-top:14px' }, out ? d.back : d.no);
    var m = UI.modal(h('div', null, h('h2', null, d.title), h('p', null, d.body), out ? h('p', null, h('b', null, d.out)) : null, msg, btn));
    closeX(m);
    btn.onclick = function () {
      api('account/research', { join: out }).then(function (r) { state.user = r.user; m.close(); UI.toast(out ? d.thanks : d.done); })
        .catch(function (e) { msg.replaceChildren(h('div', { class: 'err', role: 'alert' }, e.message)); });
    };
  }

  // ───────── home ─────────
  // A quiet page: a greeting, ONE thing to do now, three small links and one muted line. The streak and the time practised today are
  // already in the top bar; the topics and the progress charts are one tap away (folded, and the choice is remembered on the device).
  // ───────── Advent calendar and the tip of the day (teacher, 29 November) ─────────
  // 1-24 December: today's door opens after one answer today; a missed door opens later after 5 answers that day.
  // The texts come from the server (content/advent.php, content/tips.php), in English with Latvian beside them.
  // Pictures for the Advent doors (teacher, 30 November: every card needs a fitting picture). Flat, drawn here, 64 × 64.
  var AR = '#C8283C', AR2 = '#A11F30', AG = '#F2C94C', AC = '#FBFAF7', AGR = '#2E7D5B', AK = '#1E1E2C';
  var ADV_ART = {
    clock: '<circle cx="32" cy="35" r="20" fill="' + AC + '" stroke="' + AG + '" stroke-width="3"/><circle cx="32" cy="18" r="1.5" fill="' + AK + '"/><circle cx="49" cy="35" r="1.5" fill="' + AK + '"/><circle cx="32" cy="52" r="1.5" fill="' + AK + '"/><circle cx="15" cy="35" r="1.5" fill="' + AK + '"/>' +
      '<path d="M32 35V24M32 35L40 40" stroke="' + AK + '" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="32" cy="35" r="2.2" fill="' + AR + '"/>' +
      '<ellipse cx="13" cy="16" rx="7" ry="3.4" transform="rotate(-30 13 16)" fill="' + AGR + '"/><ellipse cx="21" cy="11" rx="7" ry="3.4" transform="rotate(20 21 11)" fill="#3F9A6E"/><circle cx="17" cy="17" r="2.6" fill="' + AR + '"/><circle cx="21" cy="18.6" r="2.2" fill="' + AR + '"/>',
    stocking: '<path d="M23 16H41V36C46 38 51 42 51 48C51 53 47 56 42 56H28C23 56 20 52 21 48C22 44 23 42 23 38Z" fill="' + AR + '"/><path d="M41 43C46 44 50 46 51 49C51 53 47 56 42 56Z" fill="' + AC + '"/>' +
      '<rect x="20" y="8" width="24" height="10" rx="3" fill="' + AC + '"/><path d="M32 26L33.6 29.4L37.2 29.8L34.5 32.2L35.3 35.8L32 34L28.7 35.8L29.5 32.2L26.8 29.8L30.4 29.4Z" fill="' + AG + '"/>',
    coffee: '<path d="M22 20C20 16 24 14 22 10M30 20C28 16 32 14 30 10M38 20C36 16 40 14 38 10" stroke="' + AC + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
      '<path d="M44 30C52 30 52 44 44 44" stroke="' + AR + '" stroke-width="4" fill="none"/><path d="M14 25H44V40C44 48 38 54 30 54H28C20 54 14 48 14 40Z" fill="' + AR + '"/><rect x="14" y="31" width="30" height="4" fill="' + AC + '" opacity=".9"/><ellipse cx="29" cy="56" rx="20" ry="3.5" fill="' + AC + '"/>',
    bells: '<g transform="translate(23 34) rotate(-15)"><path d="M0 -14C7 -14 10 -8 10 0V6L13 10H-13L-10 6V0C-10 -8 -7 -14 0 -14Z" fill="' + AG + '"/><circle cx="0" cy="12" r="3" fill="#8A5A3B"/></g>' +
      '<g transform="translate(41 34) rotate(15)"><path d="M0 -14C7 -14 10 -8 10 0V6L13 10H-13L-10 6V0C-10 -8 -7 -14 0 -14Z" fill="' + AG + '"/><circle cx="0" cy="12" r="3" fill="#8A5A3B"/></g>' +
      '<path d="M32 15L23 9V21Z M32 15L41 9V21Z" fill="' + AR + '"/><circle cx="32" cy="15" r="3" fill="' + AR2 + '"/>',
    fixed: '<circle cx="36" cy="36" r="18" fill="' + AC + '"/><path d="M27 36L34 43L46 29" stroke="' + AGR + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
      '<path d="M8 10L18 20M18 10L8 20" stroke="' + AR + '" stroke-width="3.5" stroke-linecap="round"/><path d="M18 24Q20 30 24 32" stroke="' + AG + '" stroke-width="2.4" stroke-linecap="round" fill="none" stroke-dasharray="2 3"/>',
    snowedunder: '<rect x="14" y="46" width="38" height="7" rx="1.5" fill="' + AC + '" stroke="#D8D2C4"/><rect x="12" y="39" width="38" height="7" rx="1.5" fill="' + AC + '" stroke="#D8D2C4"/><rect x="15" y="32" width="38" height="7" rx="1.5" fill="' + AC + '" stroke="#D8D2C4"/>' +
      '<path d="M12 33C11 25 19 23 23 26C25 19 35 19 37 25C41 21 52 23 53 31V34H12Z" fill="#fff"/><circle cx="10" cy="14" r="1.6" fill="#fff"/><circle cx="24" cy="10" r="1.3" fill="#fff"/><circle cx="44" cy="12" r="1.8" fill="#fff"/><circle cx="56" cy="20" r="1.3" fill="#fff"/>',
    repeat: '<path d="M18 33A14 14 0 0 1 42 23" stroke="' + AG + '" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M45 15L46 27L35 24Z" fill="' + AG + '"/>' +
      '<path d="M46 33A14 14 0 0 1 22 43" stroke="' + AC + '" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M19 51L18 39L29 42Z" fill="' + AC + '"/>' +
      '<path d="M32 27L33.8 30.8L38 31.3L34.9 34.1L35.8 38.2L32 36.1L28.2 38.2L29.1 34.1L26 31.3L30.2 30.8Z" fill="' + AR + '"/>',
    flame: '<path d="M32 7C36 17 47 22 47 36C47 47 40 55 32 55C24 55 17 47 17 36C17 28 23 24 25 15C28 21 30 24 32 26C34 20 33 13 32 7Z" fill="#E8772E"/>' +
      '<path d="M32 30C35 36 40 38 40 44C40 50 36 54 32 54C28 54 24 50 24 44C24 40 28 38 30 34C31 37 32 38 33 38C34 35 33 33 32 30Z" fill="' + AG + '"/>',
    cracker: '<path d="M20 26L9 21V43L20 38Z" fill="' + AR2 + '"/><path d="M44 26L55 21V43L44 38Z" fill="' + AR2 + '"/><rect x="19" y="25" width="26" height="14" rx="2" fill="' + AR + '"/>' +
      '<rect x="19" y="25" width="3.5" height="14" fill="' + AG + '"/><rect x="41.5" y="25" width="3.5" height="14" fill="' + AG + '"/><path d="M32 27.5L33.4 30.4L36.6 30.8L34.3 33L34.8 36.2L32 34.7L29.2 36.2L29.7 33L27.4 30.8L30.6 30.4Z" fill="' + AG + '"/>' +
      '<circle cx="8" cy="14" r="1.8" fill="' + AG + '"/><circle cx="56" cy="13" r="1.8" fill="' + AC + '"/><circle cx="14" cy="52" r="1.6" fill="' + AC + '"/><circle cx="52" cy="52" r="1.8" fill="' + AG + '"/>',
    calendar: '<rect x="12" y="15" width="40" height="40" rx="5" fill="' + AC + '"/><path d="M12 20A5 5 0 0 1 17 15H47A5 5 0 0 1 52 20V27H12Z" fill="' + AR + '"/><rect x="20" y="9" width="4" height="11" rx="2" fill="' + AK + '"/><rect x="40" y="9" width="4" height="11" rx="2" fill="' + AK + '"/>' +
      '<g fill="#CFC8B8"><rect x="17" y="32" width="6" height="5" rx="1"/><rect x="26" y="32" width="6" height="5" rx="1"/><rect x="35" y="32" width="6" height="5" rx="1"/><rect x="17" y="41" width="6" height="5" rx="1"/><rect x="26" y="41" width="6" height="5" rx="1"/></g>' +
      '<path d="M44 38C48 38 49 41 49 44V47L51 49H37L39 47V44C39 41 40 38 44 38Z" fill="' + AG + '"/><circle cx="44" cy="51" r="1.8" fill="#8A5A3B"/>',
    gift: '<rect x="14" y="28" width="36" height="26" rx="2" fill="' + AR + '"/><rect x="12" y="22" width="40" height="8" rx="2" fill="' + AR2 + '"/><rect x="29" y="22" width="6" height="32" fill="' + AG + '"/>' +
      '<path d="M32 22C24 9 15 15 21 22Z M32 22C40 9 49 15 43 22Z" fill="' + AG + '"/>',
    speech: '<path d="M10 13H54C56 13 58 15 58 17V37C58 39 56 41 54 41H28L18 51V41H10C8 41 6 39 6 37V17C6 15 8 13 10 13Z" fill="' + AC + '"/><circle cx="22" cy="27" r="3" fill="' + AR + '"/><circle cx="32" cy="27" r="3" fill="' + AG + '"/><circle cx="42" cy="27" r="3" fill="' + AGR + '"/>',
    greeting: '<g transform="rotate(-6 32 34)"><rect x="15" y="11" width="34" height="44" rx="3" fill="' + AC + '"/><path d="M32 18L43 41H21Z" fill="' + AGR + '"/><rect x="30" y="41" width="4" height="5" fill="#8A5A3B"/>' +
      '<circle cx="28" cy="32" r="1.4" fill="' + AR + '"/><circle cx="36" cy="36" r="1.4" fill="' + AG + '"/><circle cx="31" cy="38" r="1.4" fill="' + AR + '"/><path d="M32 13.5L33 15.7L35.4 16L33.6 17.6L34.1 20L32 18.8L29.9 20L30.4 17.6L28.6 16L31 15.7Z" fill="' + AG + '"/></g>',
    sled: '<ellipse cx="32" cy="54" rx="26" ry="5" fill="' + AC + '"/><path d="M10 47H48C52 47 55 44 55 40" stroke="' + AG + '" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<path d="M20 41V47M40 41V47" stroke="' + AG + '" stroke-width="3"/><rect x="13" y="34" width="34" height="8" rx="2" fill="' + AR + '"/><path d="M46 34C50 30 54 30 55 40" stroke="' + AR2 + '" stroke-width="3" fill="none"/>' +
      '<circle cx="14" cy="14" r="1.6" fill="#fff"/><circle cx="30" cy="10" r="1.3" fill="#fff"/><circle cx="48" cy="16" r="1.8" fill="#fff"/>',
    mugs: '<g transform="rotate(-14 18 38)"><rect x="10" y="28" width="15" height="20" rx="3" fill="' + AR + '"/><rect x="10" y="26" width="15" height="5" rx="2.5" fill="' + AC + '"/><path d="M25 32C30 32 30 42 25 42" stroke="' + AR + '" stroke-width="3" fill="none"/></g>' +
      '<g><rect x="25" y="30" width="15" height="20" rx="3" fill="' + AG + '"/><rect x="25" y="28" width="15" height="5" rx="2.5" fill="' + AC + '"/><path d="M40 34C45 34 45 44 40 44" stroke="' + AG + '" stroke-width="3" fill="none"/></g>' +
      '<g transform="rotate(14 46 38)"><rect x="40" y="28" width="15" height="20" rx="3" fill="' + AGR + '"/><rect x="40" y="26" width="15" height="5" rx="2.5" fill="' + AC + '"/><path d="M55 32C60 32 60 42 55 42" stroke="' + AGR + '" stroke-width="3" fill="none"/></g>' +
      '<path d="M32 8V16M24 11L27 17M40 11L37 17" stroke="' + AG + '" stroke-width="2.4" stroke-linecap="round"/>',
    target: '<circle cx="28" cy="37" r="20" fill="' + AR + '"/><circle cx="28" cy="37" r="14" fill="' + AC + '"/><circle cx="28" cy="37" r="8" fill="' + AR + '"/><circle cx="28" cy="37" r="3" fill="' + AC + '"/>' +
      '<path d="M28 37L52 13" stroke="' + AK + '" stroke-width="3" stroke-linecap="round"/><path d="M52 13L50 6M52 13L59 15M48 17L46 10M48 17L55 19" stroke="' + AG + '" stroke-width="2.4" stroke-linecap="round"/>',
    solstice: '<path d="M16 9A8 8 0 1 0 24 21A6.5 6.5 0 1 1 16 9Z" fill="' + AC + '"/><g stroke="' + AG + '" stroke-width="2.6" stroke-linecap="round"><path d="M32 22V27M18 30L21.5 33.5M46 30L42.5 33.5M12 44H17M47 44H52"/></g>' +
      '<circle cx="32" cy="46" r="13" fill="' + AG + '"/><path d="M4 58C8 47 20 44 32 44C44 44 56 47 60 58Z" fill="' + AC + '"/>',
    mountain: '<path d="M5 55L26 19L36 34L42 26L59 55Z" fill="#6B7A96"/><path d="M26 19L32.5 30L29 28.5L25 32L20.5 29Z" fill="#fff"/><path d="M42 26L47 34.5L44 33L41 35L38 32Z" fill="#fff"/>' +
      '<path d="M26 19V5" stroke="' + AC + '" stroke-width="2"/><path d="M26 5L38 9L26 13Z" fill="' + AR + '"/>',
    tree: '<path d="M32 9L46 29H39L50 43H41L53 56H11L23 43H14L25 29H18Z" fill="' + AGR + '"/><rect x="28.5" y="56" width="7" height="5" fill="#8A5A3B"/>' +
      '<path d="M32 3.5L33.6 7L37.4 7.4L34.6 10L35.4 13.7L32 11.8L28.6 13.7L29.4 10L26.6 7.4L30.4 7Z" fill="' + AG + '"/>' +
      '<circle cx="28" cy="24" r="2" fill="' + AR + '"/><circle cx="37" cy="33" r="2" fill="' + AG + '"/><circle cx="25" cy="38" r="2" fill="' + AC + '"/><circle cx="40" cy="47" r="2" fill="' + AR + '"/><circle cx="21" cy="51" r="2" fill="' + AG + '"/><circle cx="31" cy="46" r="2" fill="' + AC + '"/>',
    // Christmas customs (teacher, 6 December)
    pudding: '<ellipse cx="32" cy="53" rx="25" ry="5" fill="' + AC + '"/><path d="M11 51C11 31 21 20 32 20C43 20 53 31 53 51Z" fill="#6B3A22"/>' +
      '<g fill="#3B1E12"><circle cx="20" cy="45" r="1.6"/><circle cx="28" cy="48" r="1.4"/><circle cx="38" cy="44" r="1.6"/><circle cx="46" cy="47" r="1.4"/><circle cx="33" cy="41" r="1.3"/></g>' +
      '<path d="M15 34C19 27 25 23 32 23C39 23 45 27 49 34C47 37 46 33 44 38C42 33 40 37 38 33C36 38 34 34 32 38C30 34 28 38 26 33C24 37 22 33 20 38C18 34 17 37 15 34Z" fill="' + AC + '"/>' +
      '<ellipse cx="26" cy="19" rx="6" ry="3" transform="rotate(-25 26 19)" fill="' + AGR + '"/><ellipse cx="38" cy="19" rx="6" ry="3" transform="rotate(25 38 19)" fill="' + AGR + '"/><circle cx="30" cy="20" r="2.3" fill="' + AR + '"/><circle cx="34" cy="20" r="2.3" fill="' + AR + '"/>',
    oldtree: '<path d="M32 6L44 22H38L47 33H39L49 45H15L25 33H17L26 22H20Z" fill="' + AGR + '"/><rect x="29" y="45" width="6" height="4" fill="#8A5A3B"/>' +
      '<path d="M32 1.5L33.4 4.6L36.8 5L34.3 7.3L35 10.6L32 8.9L29 10.6L29.7 7.3L27.2 5L30.6 4.6Z" fill="' + AG + '"/>' +
      '<circle cx="28" cy="20" r="1.8" fill="' + AR + '"/><circle cx="37" cy="29" r="1.8" fill="' + AG + '"/><circle cx="25" cy="35" r="1.8" fill="' + AC + '"/><circle cx="40" cy="41" r="1.8" fill="' + AR + '"/>' +
      '<rect x="16" y="49" width="32" height="13" rx="2.5" fill="' + AC + '"/><text x="32" y="59" font-size="10" font-weight="800" text-anchor="middle" font-family="sans-serif" fill="' + AR2 + '">1510</text>',
    log: '<ellipse cx="30" cy="51" rx="26" ry="4" fill="#fff" opacity=".8"/><rect x="12" y="30" width="36" height="18" rx="5" fill="#8A5A3B"/><path d="M18 35H32M22 43H40" stroke="#6B4429" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="48" cy="39" rx="6" ry="9" fill="#D9AE7C"/><ellipse cx="48" cy="39" rx="3.5" ry="5.5" fill="none" stroke="#8A5A3B" stroke-width="1.4"/><circle cx="48" cy="39" r="1.2" fill="#8A5A3B"/>' +
      '<path d="M12 37C6 36 4 28 7 20" stroke="' + AG + '" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M7 20L4 15M7 20L11 16" stroke="' + AG + '" stroke-width="2.4" stroke-linecap="round"/>',
    shoe: '<rect x="12" y="8" width="40" height="38" rx="2" fill="#1C4C78" stroke="' + AC + '" stroke-width="3"/><path d="M32 8V46M12 27H52" stroke="' + AC + '" stroke-width="2"/>' +
      '<circle cx="20" cy="15" r="1.3" fill="#fff"/><circle cx="44" cy="18" r="1.5" fill="#fff"/><circle cx="38" cy="36" r="1.2" fill="#fff"/>' +
      '<rect x="6" y="46" width="52" height="7" rx="2" fill="#8A5A3B"/><path d="M12 46V33H21V39C27 39 34 40 39 42.5C42 44 41 46 38 46Z" fill="' + AR + '"/>' +
      '<rect x="12.5" y="25" width="8" height="8" fill="' + AG + '"/><rect x="15.6" y="25" width="1.8" height="8" fill="' + AR2 + '"/><ellipse cx="50" cy="42" rx="6.5" ry="4.5" fill="#B8864F"/><circle cx="48" cy="41" r=".9" fill="#7A5530"/><circle cx="52" cy="43" r=".9" fill="#7A5530"/>',
    lucia: '<g fill="' + AC + '"><rect x="12" y="24" width="5" height="18" rx="1"/><rect x="21" y="20" width="5" height="21" rx="1"/><rect x="29.5" y="17" width="5" height="24" rx="1"/><rect x="38" y="20" width="5" height="21" rx="1"/><rect x="47" y="24" width="5" height="18" rx="1"/></g>' +
      '<g fill="' + AG + '"><ellipse cx="14.5" cy="20" rx="2.2" ry="3.6"/><ellipse cx="23.5" cy="16" rx="2.2" ry="3.6"/><ellipse cx="32" cy="13" rx="2.2" ry="3.6"/><ellipse cx="40.5" cy="16" rx="2.2" ry="3.6"/><ellipse cx="49.5" cy="20" rx="2.2" ry="3.6"/></g>' +
      '<ellipse cx="32" cy="44" rx="23" ry="7" fill="none" stroke="' + AGR + '" stroke-width="6"/><g fill="' + AR + '"><circle cx="13" cy="46" r="2"/><circle cx="26" cy="51" r="2"/><circle cx="40" cy="51" r="2"/><circle cx="52" cy="45" r="2"/></g>',
    chair: '<rect x="6" y="30" width="32" height="4" rx="1" fill="' + AC + '"/><path d="M10 34V54M34 34V54" stroke="' + AC + '" stroke-width="3"/><ellipse cx="16" cy="28.5" rx="6" ry="1.8" fill="#fff"/><ellipse cx="29" cy="28.5" rx="6" ry="1.8" fill="#fff"/>' +
      '<path d="M46 16V54M46 38H58M58 38V54" stroke="#D9AE7C" stroke-width="3.5" stroke-linecap="round"/><rect x="44" y="35" width="15" height="4" rx="1" fill="#D9AE7C"/>' +
      '<path d="M52 6L53.8 9.8L58 10.3L54.9 13.1L55.8 17.2L52 15.1L48.2 17.2L49.1 13.1L46 10.3L50.2 9.8Z" fill="' + AG + '"/>',
    peas: '<path d="M18 14C16 10 20 8 18 4M32 14C30 10 34 8 32 4M46 14C44 10 48 8 46 4" stroke="' + AC + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      '<g fill="#8E8A6E"><circle cx="18" cy="31" r="3.4"/><circle cx="25" cy="29" r="3.4"/><circle cx="32" cy="30" r="3.4"/><circle cx="39" cy="28.5" r="3.4"/><circle cx="46" cy="31" r="3.4"/><circle cx="22" cy="24" r="3.4"/><circle cx="29" cy="23" r="3.4"/><circle cx="36" cy="22.5" r="3.4"/><circle cx="43" cy="24.5" r="3.4"/><circle cx="32" cy="17.5" r="3.4"/></g>' +
      '<path d="M8 33H56C56 46 45 55 32 55C19 55 8 46 8 33Z" fill="' + AR + '"/><ellipse cx="32" cy="33" rx="24" ry="3.5" fill="' + AR2 + '"/><path d="M14 42H50" stroke="' + AG + '" stroke-width="2" stroke-dasharray="3 3"/>',
    wreath: '<circle cx="32" cy="32" r="17" fill="none" stroke="' + AGR + '" stroke-width="10"/><circle cx="32" cy="32" r="17" fill="none" stroke="#3F9A6E" stroke-width="3" stroke-dasharray="2 5"/>' +
      '<g fill="' + AR + '"><circle cx="20" cy="22" r="2.2"/><circle cx="44" cy="22" r="2.2"/><circle cx="16" cy="36" r="2.2"/><circle cx="48" cy="36" r="2.2"/><circle cx="32" cy="15" r="2.2"/></g>' +
      '<path d="M32 50L22 44V57Z M32 50L42 44V57Z" fill="' + AR + '"/><circle cx="32" cy="50" r="3" fill="' + AR2 + '"/>',
    letter: '<rect x="8" y="20" width="48" height="32" rx="3" fill="' + AC + '"/><path d="M9 22L32 39L55 22" stroke="' + AG + '" stroke-width="2.5" stroke-linejoin="round" fill="none"/>' +
      '<path d="M47 14C47 9.5 52.5 8.5 54 13C55.5 8.5 61 9.5 61 14C61 19 54 23.5 54 23.5C54 23.5 47 19 47 14Z" fill="' + AR + '"/>'
  };
  // tinsel: a shiny silver and gold garland (teacher, 14 December: day 12 needs pictures of the words)
  ADV_ART.tinsel = '<path d="M6 22Q19 40 32 22T58 22" stroke="#C9CED6" stroke-width="7" stroke-linecap="round" fill="none"/>' +
    '<path d="M6 22Q19 40 32 22T58 22" stroke="#EEF1F5" stroke-width="2.4" stroke-dasharray="1.5 3" stroke-linecap="round" fill="none"/>' +
    '<path d="M6 40Q19 58 32 40T58 40" stroke="' + AG + '" stroke-width="7" stroke-linecap="round" fill="none"/>' +
    '<path d="M6 40Q19 58 32 40T58 40" stroke="#FFF3C4" stroke-width="2.4" stroke-dasharray="1.5 3" stroke-linecap="round" fill="none"/>' +
    '<path d="M48 8L49.5 12L53.5 13.5L49.5 15L48 19L46.5 15L42.5 13.5L46.5 12Z" fill="' + AG + '"/><path d="M14 50L15 52.5L17.5 53.5L15 54.5L14 57L13 54.5L10.5 53.5L13 52.5Z" fill="#C9CED6"/>';
  // day 19, Christmas dinner (teacher, 14 December): a roast turkey and roast potatoes
  ADV_ART.turkey = '<ellipse cx="32" cy="50" rx="27" ry="6" fill="' + AC + '" stroke="#D8D2C4"/>' +
    '<path d="M12 42C12 28 22 20 34 20C46 20 54 29 54 40C54 46 48 48 32 48C17 48 12 47 12 42Z" fill="#B8732F"/>' +
    '<path d="M18 36C20 29 26 25 33 25" stroke="#D9A25E" stroke-width="3" stroke-linecap="round" fill="none"/>' +
    '<path d="M50 30L57 22" stroke="#B8732F" stroke-width="5" stroke-linecap="round"/><circle cx="58.5" cy="20.5" r="3.4" fill="' + AC + '"/>' +
    '<path d="M14 34L7 28" stroke="#B8732F" stroke-width="5" stroke-linecap="round"/><circle cx="5.5" cy="26.5" r="3.4" fill="' + AC + '"/>' +
    '<circle cx="20" cy="49" r="2.2" fill="' + AR + '"/><circle cx="44" cy="49" r="2.2" fill="' + AR + '"/><path d="M24 50l3-3 3 3-3 2z" fill="' + AGR + '"/>';
  ADV_ART.potatoes = '<ellipse cx="32" cy="46" rx="26" ry="9" fill="' + AC + '" stroke="#D8D2C4"/>' +
    '<ellipse cx="22" cy="40" rx="9" ry="7" fill="#D99A3D"/><ellipse cx="38" cy="38" rx="10" ry="7.5" fill="#E0A848"/><ellipse cx="31" cy="45" rx="9" ry="6.5" fill="#C98A2E"/>' +
    '<path d="M17 37C19 35 22 34 25 35M33 35C36 33 40 33 43 35" stroke="#F3D08A" stroke-width="2" stroke-linecap="round" fill="none"/>' +
    '<path d="M44 44l3-4 2 4-2 2z M14 45l2-3 2 3-2 1z" fill="' + AGR + '"/>';
  /** Small labelled pictures under a door's text (day 12: wreath, stocking, tinsel), so the words can be guessed. */
  function advPics(pics, lvOn) {
    return h('div', { class: 'cal-pics' }, pics.map(function (x) {
      var svg = advArt(x[0]); svg.setAttribute('width', '64'); svg.setAttribute('height', '64');
      return h('figure', { class: 'cal-pic' }, svg, h('figcaption', null, h('b', null, x[1]), lvOn && x[2] ? h('span', null, x[2]) : null));
    }));
  }
  function advArt(name) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 64 64'); svg.setAttribute('width', '104'); svg.setAttribute('height', '104'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = ADV_ART[name];   // fixed strings from this file, never user input
    return svg;
  }
  /** Christmas frame for the door cards: a fir garland with lights on top, snow at the bottom (teacher, 30 November). Fixed strings only. */
  function advDeco(day) {
    var W = 440, H = 168, sw = 4, w = W / sw, g = '', lights = '', cols = ['#E2453C', '#F2C14E', '#4FB3E8', '#F28C38', '#E2453C', '#9BD86B'];
    var path = 'M-6,8';
    for (var k = 0; k < sw; k++) path += ' Q' + (k * w + w / 2) + ',48 ' + ((k + 1) * w) + ',8';
    g += '<path d="' + path + '" fill="none" stroke="#0E3B26" stroke-width="15" stroke-linecap="round"/>';
    g += '<path d="' + path + '" fill="none" stroke="#1F6B40" stroke-width="11" stroke-dasharray="2 3" stroke-linecap="round"/>';
    g += '<path d="' + path + '" fill="none" stroke="#3E9A5E" stroke-width="5" stroke-dasharray="1.5 4" stroke-linecap="round"/>';
    var n = 0;
    for (k = 0; k < sw; k++) [0.2, 0.5, 0.8].forEach(function (t) {
      var x0 = k * w, x1 = x0 + w / 2, x2 = x0 + w, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * x1 + t * t * x2, y = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 48 + t * t * 8 + 6;
      var c = cols[(n++ + day) % cols.length];
      lights += '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" r="10" fill="' + c + '" opacity=".22"/>'
        + '<rect x="' + (x - 2.5).toFixed(1) + '" y="' + (y - 2).toFixed(1) + '" width="5" height="4" rx="1" fill="#C9A24A"/>'
        + '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 6).toFixed(1) + '" rx="4" ry="6" fill="' + c + '"/>'
        + '<ellipse cx="' + (x - 1.3).toFixed(1) + '" cy="' + (y + 4).toFixed(1) + '" rx="1.2" ry="2" fill="#fff" opacity=".6"/>';
    });
    var flakes = '', seed = day * 9301 + 49297;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (k = 0; k < 22; k++) flakes += '<circle cx="' + (rnd() * W).toFixed(0) + '" cy="' + (52 + rnd() * 80).toFixed(0) + '" r="' + (0.8 + rnd() * 1.6).toFixed(1) + '" fill="#fff" opacity="' + (0.45 + rnd() * 0.45).toFixed(2) + '"/>';
    var snow = '<path d="M0,140 Q70,124 150,136 T300,132 T440,134 L440,168 L0,168 Z" fill="#DCE7F0"/>'
      + '<path d="M0,148 Q90,134 190,146 T360,142 T440,144 L440,168 L0,168 Z" fill="#F7FAFD"/>';
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('preserveAspectRatio', 'xMidYMin slice'); svg.setAttribute('class', 'cal-deco'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = flakes + snow + g + lights;
    return svg;
  }
  /** **bold** = the new word or phrase, *italics* = an example sentence (teacher, 30 November). Only text nodes are made. */
  function advRich(text) {   // ** switches bold on and off, * italics; they can nest: *I'm **snowed under** this week.*
    var frag = document.createDocumentFragment(), str = String(text || ''), b = false, it = false, buf = '';
    function flush() {
      if (!buf) return;
      var node = document.createTextNode(buf);
      if (b) { var s1 = h('strong'); s1.appendChild(node); node = s1; }
      if (it) { var e1 = h('em'); e1.appendChild(node); node = e1; }
      frag.appendChild(node); buf = '';
    }
    for (var i = 0; i < str.length; i++) {
      if (str[i] === '*' && str[i + 1] === '*') { flush(); b = !b; i++; }
      else if (str[i] === '*') { flush(); it = !it; }
      else buf += str[i];
    }
    flush();
    return frag;
  }
  function adventText(c, lvOn) {
    var t = (lvOn ? c.lv || c.en : c.en || c.lv) || c.text || '';   // never an empty door: the other language stands in (2 December)
    if (!String(t).trim()) return null;   // a poem door has only its task
    // Two or more whole-italic lines in a row are a poem: they go in their own coloured box (teacher, 30 November)
    var lines = String(t || '').split('\n'), out = [], verse = null;
    function isV(l) { return /^\*[^*]/.test(l) && /[^*]\*$/.test(l); }
    lines.forEach(function (line, i) {
      var v = isV(line) && (isV(lines[i - 1] || '') || isV(lines[i + 1] || ''));
      if (!v) { verse = null; out.push(h('p', null, advRich(line))); return; }
      if (!verse) { verse = h('div', { class: 'cal-verse' }); out.push(verse); }
      verse.appendChild(h('p', null, advRich(line)));
    });
    return h('div', { class: 'cal-note' }, out);
  }
  /** The task part of a door: its own coloured box with "Your turn" and the instruction, apart from the text to read (teacher, 6 December) */
  function adventTask(lvOn, ask, body) {
    return h('section', { class: 'cal-task' },
      h('div', { class: 'cal-task-head' }, h('span', { 'aria-hidden': 'true' }, '\u270F\uFE0F'), lvOn ? 'Tavs uzdevums' : 'Your turn'),
      ask ? h('p', { class: 'cal-task-ask' }, ask) : null,
      body);
  }
  function adventQuiz(q, after) {
    var left = q.length, right = 0, afterEl = after ? h('div', { class: 'cal-note cal-after', hidden: true }, h('p', null, advRich(after))) : null;
    var score = h('p', { class: 'cal-score', hidden: true });
    return h('div', { class: 'cal-quiz' }, q.map(function (it, n) {
      var done = false;
      var opts = h('div', { class: 'cal-opts' });
      it[1].forEach(function (o, i) {
        opts.appendChild(h('button', { type: 'button', class: 'btn ghost small', onclick: function (e) {
          if (done) return;
          var ok = i === it[2];
          e.currentTarget.classList.add(ok ? 'cal-ok' : 'cal-no');
          if (!ok) opts.children[it[2]].classList.add('cal-ok');
          done = true;
          if (ok) right++;
          if (--left === 0) {
            score.textContent = right + ' of ' + q.length + ' right' + (right === q.length ? '. Well done!' : '. Look at the green answers.');
            score.hidden = false;
            if (afterEl) afterEl.hidden = false;   // the joke explained only after all the answers (teacher, 6 December)
          }
        } }, o));
      });
      return h('div', { class: 'cal-q' }, h('p', null, h('span', { class: 'cal-qn' }, String(n + 1)), h('span', null, advRich(it[0]))), opts);
    }), score, afterEl);
  }
  function adventPoem(p) {
    var check;
    var board = DnD.bankGap(p[0], p[1], function () {
      if (!board) return;
      board.sentence.querySelectorAll('.slot').forEach(function (el, i) { if (!board.isFixed(i)) el.classList.remove('ok', 'bad'); });   // a right word stays green (teacher, 6 December)
      if (check) check.disabled = !board.complete();
    });
    var msg = h('span', { class: 'small muted' });
    check = h('button', { type: 'button', class: 'btn small', disabled: true, onclick: function () {
      var marks = board.answer().map(function (a, i) { return a === p[2][i]; });
      board.fix(marks); board.mark(marks);
      if (marks.every(Boolean)) { board.lock(); check.style.display = 'none'; msg.textContent = 'Well done! Now read it out loud.'; }
      else msg.textContent = 'The green words are right. Move the red words and check again.';
    } }, 'Check');
    return h('div', { class: 'cal-fill' }, board.sentence, board.el, h('div', { class: 'row', style: 'gap:10px;margin-top:10px' }, check, msg));
  }
  function adventDoorModal(day, c) {
    var body = h('div');
    c = c || {};
    // a door that came without its text (teacher, 3 December: door 3 was empty on the site): the text from the copy next to the app
    if (!String(c.en || c.lv || c.text || '').trim() && !c.quiz && !c.poem) {
      fetch('assets/advent-text.json?t=' + Date.now()).then(function (r) { return r.json(); }).then(function (all) {
        var t = all[String(day)] || {};
        if (t.en || t.lv) { c = Object.assign({}, c, { en: t.en, lv: t.lv }); draw(); }
      }).catch(function () {});
    }
    function draw() {
      var lvOn = state.user.lang === 'lv';
      var col = (state.user.avatar || '').split('-')[1] || 'gold';
      var have = (state.user.avatar || '').split('-')[0] === c.avatar;
      var pic = c.avatar ? UI.avatar(c.avatar + '-' + col, state.user.nickname, 88) : (c.art && ADV_ART[c.art] ? advArt(c.art) : null);
      body.replaceChildren(
        h('div', { class: 'cal-hero cal-' + (c.type || 'tip') }, advDeco(day), h('div', { class: 'cal-hero-pic' }, pic), h('span', { class: 'cal-hero-day' }, String(day))),
        h('div', { class: 'row between', style: 'flex-wrap:nowrap;gap:10px;align-items:flex-start' },
          h('div', null, h('div', { class: 'label' }, day + ' December'), h('h2', { style: 'margin:4px 0 10px' }, c.title || 'Advent')),
          c.lv ? cardFlags(function () { track('tip', 'advent-' + state.user.lang); draw(); }) : null),
        adventText(c, lvOn),
        c.pics ? advPics(c.pics, lvOn) : null,
        c.quiz ? adventTask(lvOn, lvOn ? (c.ask_lv || c.ask || 'Izvēlies pareizo atbildi.') : (c.ask || 'Choose the right answer.'), adventQuiz(c.quiz, lvOn ? (c.after_lv || c.after) : c.after)) : null,
        c.poem ? adventTask(lvOn, lvOn ? (c.ask_lv || c.ask) : c.ask, adventPoem(c.poem)) : null,
        c.link === 'reminder' ? reminderCard() : null,
        c.avatar && !have && !(state.advent && state.advent.preview) ? h('div', { class: 'row', style: 'margin-top:14px;justify-content:flex-end' }, h('button', { type: 'button', class: 'btn small', onclick: function () {
          api('account/profile', { avatar: c.avatar + '-' + col }).then(function (r) { state.user = r.user; renderChrome('#/home'); UI.toast('Avatar saved'); draw(); }).catch(function (e) { UI.toast(e.message); });
        } }, 'Use this avatar')) : null);
    }
    draw();
    var m = UI.modal(body);
    closeX(m);
  }
  // Every closed door (today's or a missed one) opens with its own practice of 10 questions, 7 or more right (teacher, 1 December)
  var ADV_JOKES = [
    'Santa checks his list twice. You only need a few questions.',
    'Even reindeer warm up before they fly.',
    'Snowmen cannot practise English. Lucky you, you can!',
    'The present perfect is the perfect present.',
    'Ho ho ho! How about some questions?',
    'Cold outside? Warm up your grammar.',
    'The elves are waiting. They are very impatient elves.',
    'A few questions open the door. Easier than wrapping a present!'
  ];
  function doorPractiseButton(day, cls, label, after) {
    var b = h('button', { type: 'button', class: cls, onclick: function () {
      b.disabled = true;
      api('session/start', { source: 'advent', day: day }).then(function (r) { if (after) after(); state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
        .catch(function (e) { b.disabled = false; UI.toast(e.message); });
    } }, icon('bolt'), label);
    return b;
  }
  function doorModal(d) {
    var m;
    m = UI.modal(h('div', { class: 'cal-missed' },
      h('h2', null, 'Practise to unlock the door'),
      h('p', null, ADV_JOKES[Math.floor(Math.random() * ADV_JOKES.length)]),
      doorPractiseButton(d.day, 'btn', 'Practise', function () { m.close(); })));
    closeX(m);
  }
  /** A big padlock that fills the door, with the day in its body; open = the shackle is lifted (teacher, 2 December). */
  function advLock(day, open) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 40 44');
    svg.setAttribute('class', 'cal-lock' + (open ? ' is-unlocked' : ''));
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = (open ? '<path d="M12 20V12a8 8 0 0 1 15.5-2.8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>'
      : '<path d="M12 20V13a8 8 0 0 1 16 0v7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>') +
      '<rect x="5" y="19" width="30" height="23" rx="5" fill="currentColor"/>' +
      '<text x="20" y="35.5" text-anchor="middle" font-size="' + (day > 9 ? 13 : 14) + '" font-weight="800" class="cal-lock-num">' + day + '</text>';
    return svg;
  }
  function adventCard(a) {
    var card = h('div', { class: 'card pad-s cal-card' });
    function draw(a) {
      state.advent = a;
      var td = a.today ? a.doors[a.today - 1] : null;
      // any practice counts (teacher, 2 December): every 10 answers with 7 or more right open the next closed door
      var left = a.next_door ? (a.pool && a.pool.need != null ? a.pool.need : (a.task_len || 10) - ((a.pool && a.pool.answers) || 0)) : 0;   // the last 10 answers count (teacher, 6 December)
      var ready = a.doors.filter(function (d) { return !d.open && d.need === 0; }).map(function (d) { return d.day; });
      var line = a.preview ? 'Teacher preview: every door is open, so you can check each day. Learners open them one by one.' : ready.length ? (ready.length === 1 ? 'Door ' + ready[0] + ' is unlocked. Press it to open it!' : 'Doors ' + ready.slice(0, -1).join(', ') + ' and ' + ready[ready.length - 1] + ' are unlocked. Press them to open them!')
        : td ? (td.open ? (a.next_door ? 'Missed door ' + a.next_door + ' unlocks when 7 of your last 10 answers are right (at least ' + plural(left, 'more answer', 'more answers') + ').' : "Today's door is open. See you tomorrow!")
          : (td.need === 0 ? "Today's door is ready. Open it!" : 'Practise anything: 7 right in your last 10 answers open today\'s door. At least ' + plural(left, 'more answer', 'more answers') + ' to go.'))
        : 'Missed a door? Press it and practise ' + a.missed_cost + ' questions to open it.';
      var grid = h('div', { class: 'cal-grid', role: 'list' }, a.doors.map(function (d) {
        var cls = 'cal-door' + (d.open ? ' is-open' : (d.need === 0 ? ' is-ready' : (d.need === null ? ' is-future' : ' is-missed'))) + (d.day === a.today ? ' is-today' : '');
        // a locked door shows a padlock, an unlocked one an open padlock (teacher, 2 December)
        var inner = d.open && d.content && d.content.avatar ? UI.avatar(d.content.avatar + '-' + ((state.user.avatar || '').split('-')[1] || 'gold'), '', 28)
          : (!d.open && d.need !== null ? advLock(d.day, d.need === 0) : h('span', { class: 'cal-num' }, String(d.day)));
        return h('button', { type: 'button', role: 'listitem', class: cls, 'aria-label': d.day + ' December' + (d.open ? ', open' : (d.need === 0 ? ', unlocked, ready to open' : (d.need === null ? '' : ', locked'))), onclick: function () {
          if (d.open) { adventDoorModal(d.day, d.content); return; }
          if (d.need === null) { UI.toast('This door opens on ' + d.day + ' December.'); return; }
          if (d.need > 0) { doorModal(d); return; }
          if (window.Sound && Sound.jingle) Sound.jingle();   // called in the tap itself, so the browser lets the sound play (teacher, 2 December)
          api('advent/open', { day: d.day }).then(function (r) { draw(r.state); adventDoorModal(d.day, r.door); }).catch(function (e) { UI.toast(e.message); });
        } }, inner);
      }));
      card.replaceChildren(h('div', { class: 'row between', style: 'flex-wrap:nowrap;gap:12px' },
        h('div', null, h('b', { class: 'cal-title' }, 'Advent calendar'), h('div', { class: 'small cal-line' }, line)),
        td && !td.open && td.need > 0 ? doorPractiseButton(td.day, 'btn small', 'Practise') : null), grid);
    }
    draw(a);
    return card;
  }
  function tipCard(t) {
    var lvOn = state.user.lang === 'lv';
    var p = h('p', { class: 'small', style: 'margin:0' });
    var btn = h('button', { type: 'button', class: 'linkbtn small' });
    function draw() { p.textContent = lvOn ? t.lv : t.en; btn.textContent = lvOn ? 'English' : 'Latviski'; }
    btn.onclick = function () { lvOn = !lvOn; track('tip', lvOn ? 'lv' : 'en'); draw(); };
    draw();
    return h('div', { class: 'card pad-s tip-card' }, h('div', { class: 'row between', style: 'flex-wrap:nowrap;gap:12px' }, h('div', null, h('div', { class: 'label' }, 'Tip of the day'), p), btn));
  }

  /** A fixed task as the card shows it: the instruction small, the sentence below it, the given words lighter. */
  function fbkTask(t) {
    var q = t.q || '', m = PROMPT_SPLIT.exec(q), ins = m ? m[1] + '.' : q, ex = m ? m[2] : '';
    if (t.kind === 'order' && t.tokens) { ins = q; ex = t.tokens.join(' / '); }
    else if (!m && /_{3,}/.test(q)) { ins = ''; ex = q + (t.bank && t.bank.length ? ' (' + t.bank.join(' / ') + ')' : ''); }
    var wb = /^([\s\S]*?)\s*(\([^()]*\/[^()]*\))\s*$/.exec(ex);
    return h('div', { class: 'fbk-task' }, ins ? h('span', { class: 'fbk-ins' }, UI.rich(ins)) : null,
      ex ? h('span', { class: 'fbk-ex' }, UI.rich(wb ? wb[1] : ex), wb ? [' ', h('span', { class: 'fbk-wb' }, wb[2])] : null) : null);
  }

  /** "Your report helped!" (teacher, 4 December): the learner who reported a task sees the corrected version and can try it;
      "Not a problem" shows the right answer and why. One card for all of them. */
  function reportNewsCard(rn) {
    if (!rn || state.repLater) return null;
    var fixed = rn.fixed || [], dis = rn.dismissed || [];
    if (!fixed.length && !dis.length) return null;
    var wrap = h('div', { class: 'fbk-wrap' });
    var told = function (list) { var ids = []; list.forEach(function (x) { ids = ids.concat(x.reports); }); return api('report/told', { item_ids: ids }).catch(function () {}); };
    if (fixed.length) {
      var tasks = fixed.filter(function (f) { return f.task; });
      var n = fixed.length, card = h('div', { class: 'card fbk' });
      var tryBtn = tasks.length ? h('button', { class: 'btn', type: 'button', onclick: function () {
        tryBtn.disabled = true;
        api('session/start', { source: 'reported', items: tasks.map(function (f) { return f.task.id; }) }).then(function (r) {
          told(fixed); state.sess = newSess(r.session, r.item); location.hash = '#/session';
        }).catch(function (e) { tryBtn.disabled = false; UI.toast(e.message || 'Please try again.'); });
      } }, tasks.length === 1 ? 'Try it' : 'Try all ' + tasks.length) : null;
      card.append(h('h3', null, n === 1 ? '✅ Your report helped!' : '✅ Your reports helped!'),
        h('p', null, n === 1 ? 'We fixed the task you reported.' : 'We fixed ' + n + ' tasks you reported.'),
        tasks.length ? h('div', { class: 'fbk-list' }, tasks.slice(0, 5).map(function (f) { return fbkTask(f.task); })) : null,
        h('div', { class: 'fbk-acts' }, tryBtn,
          tasks.length ? h('button', { class: 'btn ghost', type: 'button', onclick: function () { state.repLater = true; card.remove(); } }, 'Later')
            : h('button', { class: 'btn ghost', type: 'button', onclick: function () { told(fixed); card.remove(); } }, 'OK')));
      wrap.append(card);
    }
    dis.slice(0, 3).forEach(function (x, i) {
      var card = h('div', { class: 'card fbk no' },
        h('h3', null, '💬 We checked the task you reported'),
        h('p', null, 'It is correct as it is.'),
        x.solved ? h('div', { class: 'fbk-task fbk-ok' }, h('span', { class: 'fbk-ex' }, UI.rich(x.solved))) : h('div', { class: 'fbk-task fbk-ok' }, h('span', { class: 'fbk-ex' }, UI.rich(x.q))),
        x.why ? h('div', { class: 'fbk-why' }, h('b', null, 'Why: '), UI.rich(x.why)) : null,
        h('div', { class: 'fbk-acts' }, h('button', { class: 'btn ghost', type: 'button', onclick: function () { told(i === 0 && dis.length > 3 ? dis.slice(3).concat([x]) : [x]); card.remove(); } }, 'OK')));
      wrap.append(card);
    });
    return wrap;
  }

  function viewHome() {
    if (state.user.role === 'teacher') { location.hash = '#/teacher'; return; }
    Promise.all([refreshDash(), api('session/resume'), api('advent').catch(function () { return {}; })]).then(function (r) {
      var d = r[0], resume = r[1].resume, adv = r[2] || {};
      var started = d.totals.answers > 0;
      var rep = d.placement && d.placement.report;
      homeMain(d, resume, adv); return;   // the new Home for everyone (teacher, 15 December: the first visit too; the level and the test come after Start practice)
      var nodes = [];
      if (state.welcome) {
        var wl = state.welcome;
        nodes.push(h('div', { class: 'card pad-s row between', style: 'margin-bottom:16px;border-color:var(--good)' },
          h('div', null, h('b', { style: 'color:var(--text)' }, 'Your account is ready'),
            h('div', { class: 'small muted' }, 'Guest results moved over: ' + wl.answers + ' questions, ' + wl.xp + ' XP.')),
          h('button', { class: 'btn small', onclick: function (e) { state.welcome = null; e.target.closest('.card').remove(); } }, 'Great')));
      }
      // the answers to the learner's reports are in the bell now (teacher, 12 December)
      nodes.push(h('div', { class: 'hello' },
        h('div', { class: 'row', style: 'gap:12px;flex-wrap:nowrap' }, UI.avatar(state.user.avatar, state.user.nickname, 52),
          h('div', null, h('h1', { style: 'margin:0' }, (started ? 'Welcome back, ' : 'Welcome, ') + state.user.nickname),
            !started ? null : h('p', { class: 'muted' }, d.streak.today_done ? 'You practised today. Nice work!'
              : (!feat('streak') ? 'Answer a few questions today.' : (d.streak.current ? 'Practise today to keep your streak alive.' : 'Answer one question today to start a streak.')))))));

      // the one thing to do now
      var main, mainBtn;
      if (resume) {
        mainBtn = h('button', { class: 'btn pulse', onclick: function () { state.sess = newSess(resume.session, resume.item); location.hash = '#/session'; } }, 'Continue', icon('arrow'));
        main = [h('h2', null, 'Continue where you stopped'),
          h('p', { class: 'muted' }, (resume.session.mode === 'placement' ? 'Placement test: ' : 'Practice session: ') + resume.session.n + ' of ' + resume.session.length + ' done.'), mainBtn];
      } else if (!started) {
        main = firstSteps(viewHome);   // the first visit: the learner's own level, then the level test or a start (teacher, 6 November)
      } else {
        // Practise now = the recommended step of My learning path (teacher, 3 November); without a path: Surprise me
        var fallback = surpriseButton('btn pulse', 'Practise now');
        mainBtn = h('button', { type: 'button', class: 'btn pulse' }, 'Practise now', icon('arrow'));
        mainBtn.addEventListener('click', function () {
          mainBtn.disabled = true;
          api('path').then(function (p) {
            var st = p.placed !== null && p.steps.find(function (x) { return x.id === p.current; });
            if (st) startPathStep(mainBtn, st, true); else { mainBtn.disabled = false; fallback.click(); }
          }).catch(function () { mainBtn.disabled = false; fallback.click(); });
        });
        main = heroPath(mainBtn);   // Your next step: the topic, Step N of M with a ring, Practise now, or choose a topic (teacher, 12 December)
      }
      // an old level test (an earlier version, often too high): invite the learner to take it again (teacher, 16 November)
      var pst = d.placement_status;
      if (pst && pst.has && pst.old && !resume && started) nodes.push(h('div', { class: 'card pad-s row between', style: 'margin-bottom:16px' },
        h('div', null, h('b', { style: 'color:var(--text)' }, 'Check your level again'),
          h('div', { class: 'small muted' }, 'The level test is more accurate now. About 10 minutes, new questions.')),
        h('a', { class: 'btn small', href: '#/placement', onclick: function () { track('retake', 'home'); } }, 'Take the test')));
      // the Topics / My level / Rules tiles are gone (teacher, 12 December: they doubled the menu and the level scale)
      var links = null && h('div', { class: 'tiles' },
        h('a', { class: 'tile', href: '#/practice' }, h('span', { class: 'tile-ic' }, icon('target')), 'Topics'),
        (!started && !resume) ? null : (rep ? h('button', { type: 'button', class: 'tile', onclick: function () { showPlacementReport(rep); } }, h('span', { class: 'tile-ic' }, icon('up')), 'My level') : h('a', { class: 'tile', href: '#/placement' }, h('span', { class: 'tile-ic' }, icon('up')), 'Level test')),
        h('a', { class: 'tile', href: '#/rules' }, h('span', { class: 'tile-ic' }, icon('book')), 'Rules'),
        (!state.user.guest && dashboardUrl()) ? h('a', { class: 'tile only-m', target: '_blank', rel: 'noopener', href: dashboardUrl() }, h('span', { class: 'tile-ic' }, icon('home')), 'My dashboard') : null);
      // the main card: dark like the header, one bright button, the learner's numbers in a quiet strip (teacher, 27 October: stylish, not noisy)
      var CHEERS = ['Ready for 5 minutes of brain gym?', 'Your verbs missed you.', 'Small steps. Big English.', 'Mistakes welcome here.', 'One question at a time.',
        'Grammar, but make it fun.', 'Coffee first? Then English.', "Let's fix one thing today.", "Today's a good day to be Present Perfect.", 'Your brain called. It wants a challenge.'];
      var cheer = h('div', { class: 'hero-cheer' }, CHEERS[Math.floor(Math.random() * CHEERS.length)]);   // a short friendly line, a new one each visit (teacher, 27 October)
      var strip = started ? h('div', { class: 'hero-stats' },
        feat('streak') ? h('span', null, icon('flame'), h('b', null, String(d.streak.current)), d.streak.current === 1 ? ' day' : ' days') : null,
        h('span', null, icon('bolt'), h('b', null, String(d.totals.xp)), ' XP'),
        (d.totals.accuracy === null || d.totals.answers < 30) ? null : h('span', null, icon('check'), h('b', null, d.totals.accuracy + '%'), ' correct')) : null;   // no % in the first days: it says little yet and can discourage (teacher, 1 December)
      var first = !started && !resume;   // the first visit: nothing else on the screen (teacher, 6 November)
      nodes.push(h('div', { class: 'card focus hero-card' + (first ? ' first-visit' : '') }, first ? null : cheer, main, strip, started ? levelScale(learnerLevel(d), rep) : null));
      if (started && !resume) { var dn = pathDoneNote(); if (dn) nodes.splice(nodes.length - 1, 0, dn); }
      var cb = d.comeback || { open: 0, fixed: 0 };
      if (cb.open > 0 || cb.review > 0) {   // open mistakes, or mistakes fixed a few days ago that are due for a check
        var n = Math.min(10, cb.open + (cb.review || 0));
        nodes.push(h('div', { class: 'card pad-s fn-chance sc-home' },
          h('div', { class: 'row', style: 'flex-wrap:nowrap;gap:14px' },
            h('div', { class: 'sc-n', 'aria-hidden': 'true' }, String(cb.open || cb.review)),
            h('div', { style: 'flex:1' }, h('b', { style: 'color:var(--text)' }, 'Second Chance'),
              h('div', { class: 'small muted' }, (cb.open ? plural(cb.open, 'mistake', 'mistakes') + ' to fix' : plural(cb.review, 'earlier mistake', 'earlier mistakes') + ' to check again') + ' · ' + chanceLength(n))),
            comebackButton('btn small fn-chance', 'Start'))));
      }
      if (adv.advent && !first) { var advEl = adventCard(adv.advent); nodes.push(advEl); if (state.goAdvent) { state.goAdvent = false; setTimeout(function () { advEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 200); } }   // December: the Advent calendar under the main card (teacher, 29 November)
      if (adv.tip && !first && !(adv.advent && adv.advent.today)) nodes.push(tipCard(adv.tip));   // the first visit: only the level choice, no calendar or tip (teacher, 15 December)   // a short tip about learning; in Advent the doors bring the tips
      if (started) nodes.push(pathCard());   // My learning path (teacher, 28 October)
      var gb = state.user.guest ? guestBanner() : null; if (gb) nodes.push(gb);   // Log in / Create account once something is done   // guests: Log in / Create account, side by side under the main things

      var ic = started ? installCard(false) : null; if (ic) nodes.push(ic);
      if (started) { var tw = thisWeekCard(d); if (tw) nodes.push(tw); nodes.push(recentCard(d, true)); }   // My progress = the practices really done; the old charts and "Your topics" are gone (teacher, 7 December)
      show(h('div', { class: 'home' }, nodes));
      if (!resume && !state.welcome) welcomeBack(d);   // a greeting when they come back (teacher, 6 November)
    }).catch(fail);
  }

  /** The new Home (teacher, 15 December, stage 2): a greeting, one big round button and under it the topic it starts.
   *  The button chooses: an unfinished practice first; then, once a day, Second Chance when 3 or more mistakes wait;
   *  otherwise the recommended step of My learning path (the server makes every other one a review); without a path, Surprise me.
   *  Everything that was on Home before is on Practice now, as it was. In December an Advent bar opens the whole calendar. */
  /** The Home button as a gold coin (teacher, 19 December): a big rounded arrow on polished gold, matt and grainy, raised gold capitals.
   *  A new coin on the 1st of every month (teacher): the arrow raised out of the gold, then pressed into it, in turn. More designs will come. */
  /** December 2026 (teacher, 19 December): until the 31st the coin is an iced gingerbread, a different one each day, after her photo of
   *  Latvian gingerbread: 1 dots, 2 lattice, 3 scalloped edge with snowflakes, 4 a cookie arrow on a red cloth. From 1 January the gold coin. */
  function gingerArrow(k) {
    var D = 'M10 69Q10 55 24 55L52 55Q60 55 60 47L60 22Q60 7 72.8 14.8L164.3 80.7Q178 89 164.3 97.3L72.8 163.2Q60 171 60 156L60 131Q60 123 52 123L24 123Q10 123 10 109Z', W = '#FFF9F1';
    function sc(f) { return 'transform="translate(89 89) scale(' + f + ') translate(-89 -89)"'; }
    function pipe(f, w, extra) { return '<path d="' + D + '" ' + sc(f) + ' fill="none" stroke="' + W + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '') + ' filter="url(#gbIce)"/>'; }
    function n1(x) { return x.toFixed(1); }
    function dots(r, n, rad) { var o = ''; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n; o += '<circle cx="' + n1(89 + r * Math.cos(a)) + '" cy="' + n1(89 + r * Math.sin(a)) + '" r="' + rad + '" fill="' + W + '"/>'; } return '<g filter="url(#gbIce)">' + o + '</g>'; }
    function scallop(r, n) { var d = ''; for (var i = 0; i <= n; i++) { var a = i * 2 * Math.PI / n, x = 89 + r * Math.cos(a), y = 89 + r * Math.sin(a);
      if (!i) d += 'M' + n1(x) + ' ' + n1(y); else { var m = (i - .5) * 2 * Math.PI / n; d += 'Q' + n1(89 + (r - 6) * Math.cos(m)) + ' ' + n1(89 + (r - 6) * Math.sin(m)) + ' ' + n1(x) + ' ' + n1(y); } }
      return '<path d="' + d + '" fill="none" stroke="' + W + '" stroke-width="2.4" stroke-linecap="round" filter="url(#gbIce)"/>'; }
    function snow(x, y, r) { var d = ''; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3, mx = x + r * .55 * Math.cos(a), my = y + r * .55 * Math.sin(a), b = r * .32;
      d += 'M' + x + ' ' + y + 'L' + n1(x + r * Math.cos(a)) + ' ' + n1(y + r * Math.sin(a)) + 'M' + n1(mx) + ' ' + n1(my) + 'L' + n1(mx + b * Math.cos(a + .8)) + ' ' + n1(my + b * Math.sin(a + .8)) + 'M' + n1(mx) + ' ' + n1(my) + 'L' + n1(mx + b * Math.cos(a - .8)) + ' ' + n1(my + b * Math.sin(a - .8)); }
      return '<path d="' + d + '" fill="none" stroke="' + W + '" stroke-width="1.5" stroke-linecap="round" filter="url(#gbIce)"/><circle cx="' + x + '" cy="' + y + '" r="1.6" fill="' + W + '"/>'; }
    function grad(id, c0, c1, c2) { return '<radialGradient id="' + id + '" cx=".4" cy=".32" r=".75"><stop offset="0" stop-color="' + c0 + '"/><stop offset=".7" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>'; }
    var defs = '<defs>' + grad('gbCk', '#8E5A35', '#704020', '#57301A') + grad('gbCk2', '#9A6238', '#7A4826', '#5E3419') +
      '<filter id="gbCrumb" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="7" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 .2  0 0 0 0 .1  0 0 0 0 .04  0 0 0 -1.2 .75" result="d"/><feComposite in="d" in2="SourceGraphic" operator="in" result="dd"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="2" result="b"/><feColorMatrix in="b" type="matrix" values="0 0 0 0 1  0 0 0 0 .8  0 0 0 0 .6  0 0 0 .3 -.12" result="hl"/><feComposite in="hl" in2="SourceGraphic" operator="in" result="hh"/>' +
      '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="hh"/><feMergeNode in="dd"/></feMerge></filter>' +
      '<filter id="gbIce" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation=".8" result="b"/><feOffset in="b" dx=".8" dy="1.5" result="o"/><feFlood flood-color="#2A1206" flood-opacity=".6"/><feComposite in2="o" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<filter id="gbBake" x="-15%" y="-15%" width="130%" height="130%"><feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer><feGaussianBlur in="inv" stdDeviation="2.4" result="ib"/>' +
      '<feOffset in="ib" dx="1.5" dy="2" result="o1"/><feFlood flood-color="#C08654" flood-opacity=".7"/><feComposite in2="o1" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="hi"/>' +
      '<feOffset in="ib" dx="-1.5" dy="-2" result="o2"/><feFlood flood-color="#2A1206" flood-opacity=".7"/><feComposite in2="o2" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="lo"/>' +
      '<feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="sb"/><feOffset in="sb" dx="2" dy="3.2" result="so"/><feFlood flood-color="#3A0606" flood-opacity=".6"/><feComposite in2="so" operator="in"/><feComposite in2="SourceAlpha" operator="out" result="cast"/>' +
      '<feMerge><feMergeNode in="cast"/><feMergeNode in="SourceGraphic"/><feMergeNode in="hi"/><feMergeNode in="lo"/></feMerge></filter>' +
      '<pattern id="gbLat" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7M0 0H7" stroke="' + W + '" stroke-width="1.5"/></pattern>' +
      '<mask id="gbNoArrow"><circle cx="89" cy="89" r="82" fill="#fff"/><path d="' + D + '" ' + sc(.9) + ' fill="#000" stroke="#000" stroke-width="12" stroke-linejoin="round"/></mask>' +
      '<radialGradient id="gbRed" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#D42A2A"/><stop offset="1" stop-color="#A4161A"/></radialGradient>' +
      '<pattern id="gbRedDots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r=".9" fill="#F2C14E" opacity=".7"/></pattern></defs>';
    var field = '<circle cx="89" cy="89" r="89" fill="url(#gbCk)" filter="url(#gbCrumb)"/>', art;
    if (k === 0) art = field + dots(83, 48, 1.7) + pipe(.92, 4) + pipe(.8, 3.4, 'stroke-dasharray="0 8"');
    else if (k === 1) art = field + '<g mask="url(#gbNoArrow)" filter="url(#gbIce)"><circle cx="89" cy="89" r="82" fill="url(#gbLat)"/></g><circle cx="89" cy="89" r="84" fill="none" stroke="' + W + '" stroke-width="3" filter="url(#gbIce)"/>' + pipe(.9, 3.6);
    else if (k === 2) art = field + scallop(83, 28) + dots(77, 28, 1.3) + pipe(.92, 3.6) + snow(150, 38, 10) + snow(150, 140, 10) + snow(30, 32, 7) + snow(30, 146, 7);
    else art = '<circle cx="89" cy="89" r="89" fill="url(#gbRed)"/><circle cx="89" cy="89" r="89" fill="url(#gbRedDots)"/><path d="' + D + '" fill="url(#gbCk2)" filter="url(#gbBake)"/><path d="' + D + '" fill="url(#gbCk2)" filter="url(#gbCrumb)" opacity=".5"/>' + pipe(.9, 3.2) + pipe(.8, 3, 'stroke-dasharray="0 7.5"');
    return '<svg viewBox="0 0 178 178">' + defs + art + '</svg>';
  }

  function coinArrow() {
    var now = new Date();
    if (now.getFullYear() === 2026 && now.getMonth() === 11) {   // to 31 December: a gingerbread, the next one each day
      var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
      return { raised: false, ginger: true, svg: gingerArrow(day % 4) };
    }
    var raised = (now.getFullYear() * 12 + now.getMonth()) % 2 === 0;   // January 2027: raised; February: pressed in; and so on
    var a = raised ? 1.4 : -1.4, b = raised ? 2 : -2;
    var edge = raised
      ? '<feGaussianBlur in="m" stdDeviation="2.2" result="sb"/><feOffset in="sb" dx="1.8" dy="2.6" result="so"/><feFlood class="c-cast" flood-opacity=".55"/><feComposite in2="so" operator="in"/><feComposite in2="m" operator="out" result="lip"/>'
      : '<feOffset in="m" dy="1.2" result="lp"/><feComposite in="lp" in2="m" operator="out" result="lp2"/><feFlood class="c-hi" flood-opacity=".8"/><feComposite in2="lp2" operator="in" result="lip"/>';
    return { raised: raised, svg: '<svg viewBox="0 0 178 178"><defs><linearGradient id="coinF" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" class="cf1"/><stop offset=".55" class="cf2"/><stop offset="1" class="cf3"/></linearGradient>' +
      '<filter id="coinR" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">' +
      '<feComponentTransfer in="SourceAlpha" result="m"><feFuncA type="linear" slope="20"/></feComponentTransfer>' +
      '<feComponentTransfer in="m" result="inv"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer><feGaussianBlur in="inv" stdDeviation="1.6" result="ib"/>' +
      '<feOffset in="ib" dx="' + a + '" dy="' + b + '" result="o1"/><feFlood class="c-hi" flood-opacity=".95"/><feComposite in2="o1" operator="in"/><feComposite in2="m" operator="in" result="hi"/>' +
      '<feOffset in="ib" dx="' + (-a) + '" dy="' + (-b) + '" result="o2"/><feFlood class="c-lo" flood-opacity=".75"/><feComposite in2="o2" operator="in"/><feComposite in2="m" operator="in" result="lo"/>' +
      '<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .8  0 0 0 -1.1 .75" result="n2"/><feComposite in="n2" in2="m" operator="in" result="grain"/>' +
      edge + '<feMerge><feMergeNode in="lip"/><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/><feMergeNode in="hi"/><feMergeNode in="lo"/></feMerge></filter></defs>' +
      '<path fill="url(#coinF)" filter="url(#coinR)" d="M10 69Q10 55 24 55L52 55Q60 55 60 47L60 22Q60 7 72.8 14.8L164.3 80.7Q178 89 164.3 97.3L72.8 163.2Q60 171 60 156L60 131Q60 123 52 123L24 123Q10 123 10 109Z"/></svg>' };
  }

  function homeMain(d, resume, adv) {
    var name = state.user.nickname, wl = state.welcome;
    var greet = wl ? 'Your account is ready, ' + name : (resume ? 'Welcome back, ' + name : 'Good to see you, ' + name);
    if (wl) { state.welcome = null; setTimeout(function () { UI.toast('Guest results moved over: ' + wl.answers + ' questions, ' + wl.xp + ' XP.'); }, 400); }
    var firstVisit = !resume && !(d.totals && d.totals.answers > 0);
    if (firstVisit && !wl) greet = 'Welcome, ' + name;   // nothing answered yet (teacher, 15 December): a calm Home, the level and the test after Start practice
    var label = h('span', null, resume ? 'Continue' : (firstVisit ? 'Start practice' : 'Keep going'));
    var ca = coinArrow(), coin = document.createElement('span'); coin.className = 'coin-art'; coin.setAttribute('aria-hidden', 'true'); coin.innerHTML = ca.svg;
    var ring = h('button', { type: 'button', class: 'home-ring coin' + (ca.raised ? ' coin-up' : '') + (ca.ginger ? ' ginger' : '') }, coin, h('span', { class: 'home-ring-in' }, label));   // a gold coin: polished field, the arrow pressed into it, raised capitals (teacher, 19 December)
    var topic = h('p', { class: 'home-topic' }, ' ');
    var go = null;
    function busy(on) { ring.disabled = on; ring.setAttribute('aria-busy', on ? 'true' : 'false'); }
    function startPath() {
      busy(true);
      api('path').then(function (p) {
        var st = p.placed !== null && nextStep(p);
        if (st) { track('home_go', 'path'); startPathStep(ring, st, st.id === p.current); }
        else surprise();
      }).catch(surprise);
    }
    function surprise() {
      busy(true); track('home_go', 'surprise');
      api('session/start', { mode: 'smart', length: 12, source: 'surprise' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
        .catch(function (e) { busy(false); UI.toast(e.message); });
    }
    var reviewOf = null, today = new Date().toDateString(), cb = d.comeback || { open: 0, review: 0 }, scDone = false;
    try { scDone = localStorage.getItem('ef_home_sc') === today; } catch (e) {}
    if (resume) {
      var sk = resume.session.skills, s0 = Array.isArray(sk) && sk.length === 1 ? skillById(sk[0]) : null;
      topic.firstChild.textContent = resume.session.mode === 'placement' ? 'Level test' : (resume.session.comeback ? 'Second Chance' : (s0 ? s0.label.replace(/\s*[(:].*$/, '') : 'Mixed practice'));
      var ps = null; try { ps = JSON.parse(localStorage.getItem('ef_pathstep') || 'null'); } catch (e) {}
      if (ps && ps.sid === resume.session.id) api('path').then(function (p) {   // a path step: its name, as on the path
        var st = (p.steps || []).find(function (x) { return x.id === ps.step; }); if (st) topic.firstChild.textContent = st.label;
      }).catch(function () {});
      go = function () { track('home_go', 'resume'); state.sess = newSess(resume.session, resume.item); location.hash = '#/session'; };
    } else if (firstVisit) {
      topic.firstChild.textContent = 'Short grammar questions, feedback after each answer';
      go = function () { track('home_go', 'first'); startSheet(); };
    } else if (!scDone && (cb.open || 0) + (cb.review || 0) >= 3) {
      topic.firstChild.textContent = 'Second Chance';
      go = function () {
        busy(true);
        try { localStorage.setItem('ef_home_sc', today); } catch (e) {}
        api('session/start', { mode: 'comeback', source: 'second_chance' }).then(function (r) { track('home_go', 'second_chance'); state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
          .catch(startPath);   // only today's mistakes, which come back tomorrow: the path step instead
      };
    } else {
      go = startPath;
      api('path').then(function (p) {
        var st = p.placed !== null && nextStep(p);
        if (st && st.id !== p.current) p.review = null;   // the step after one practised today: that step itself, no review
        // every other time the recommended training reviews earlier steps (server, reviewPlan): name what really comes (teacher, 15 December)
        var rv = st && Array.isArray(p.review) ? p.steps.filter(function (x) { return p.review.indexOf(x.id) >= 0; }).map(function (x) { return x.label; }) : [];
        reviewOf = rv.length ? rv : null;
        topic.firstChild.textContent = rv.length ? 'Review' : (st ? st.label : 'Mixed practice');   // one word under the ring; the topics show when the line is tapped (teacher, 16 December)
      }).catch(function () { topic.firstChild.textContent = 'Mixed practice'; });
    }
    ring.addEventListener('click', function () { if (!ring.disabled) go(); });
    // no links under the ring: Grammar rules has its own tab in the menu now (teacher, 16 December)
    var nodes = [h('div', { class: 'home-min' }, h('h1', { class: 'home-hi' }, greet), ring, topic)];
    // The line under the ring is a choice (teacher, 16 December): the program's suggestion stays first; the learner may pick
    // the next or started topic, Second Chance or Mixed practice instead, and the ring then starts that. No other links under the ring.
    if (!firstVisit) {
      topic.classList.add('home-pick'); topic.setAttribute('role', 'button'); topic.tabIndex = 0;
      topic.setAttribute('aria-label', 'Change what the button starts');
      var caret = h('span', { class: 'home-pick-caret', 'aria-hidden': 'true' }, '▾');
      var goRec = null, recLabel = null, ringLabel = label.textContent;
      function pick(txt, fn, rec) {
        topic.firstChild.textContent = txt; go = fn; label.textContent = rec ? ringLabel : 'Start';
      }
      function chooser() {
        if (goRec === null) { goRec = go; recLabel = topic.firstChild.textContent; }
        var list = h('div', { class: 'pick-list' }), box = h('div', null, h('h2', { style: 'margin:0 0 4px' }, 'What do you want to practise?'), h('p', { class: 'muted small', style: 'margin:0 0 12px' }, 'The big button starts your choice.'), list);
        var m = UI.modal(box); m.el.classList.add('modal-sheet'); closeX(m);
        function opt(txt, sub, fn, rec) {
          var cur = topic.firstChild.textContent === txt;
          list.appendChild(h('button', { type: 'button', class: 'pick-opt' + (cur ? ' on' : ''), onclick: function () { pick(txt, fn, rec); track('home_pick', rec ? 'suggested' : sub); m.close(); } },
            h('span', null, h('b', null, txt), h('small', null, rec ? (resume ? 'Continue where you stopped' : (reviewOf && txt === 'Review' ? 'Suggested for you. Topics in it:' : 'Suggested for you')) : sub),
              rec && reviewOf && txt === 'Review' ? h('ul', { class: 'pick-topics' }, reviewOf.map(function (x) { return h('li', null, x); })) : null), cur ? icon('check') : null));
        }
        opt(recLabel, '', goRec, true);
        var n = (cb.open || 0) + (cb.review || 0);
        api('path').then(function (p) {
          var st = p.placed !== null && nextStep(p);
          if (st && st.label === recLabel) { var nx = nextStep(p, st.id); st = nx && nx.id !== st.id ? nx : null; }   // the button starts it already: the step after it
          if (st && st.label !== recLabel) opt(st.label, st.status === 'new' ? 'Next topic' : 'Your topic now', function () { track('home_go', 'pick_topic'); startPathStep(ring, st, false); });
        }).catch(function () {}).then(function () {
          if (n && recLabel !== 'Second Chance') opt('Second Chance', plural(n, 'mistake', 'mistakes') + ' to fix', function () {
            busy(true); track('home_go', 'pick_second_chance');
            api('session/start', { mode: 'comeback', source: 'second_chance' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; }).catch(function (e) { busy(false); UI.toast(e.message); });
          });
          if (recLabel !== 'Mixed practice') opt('Mixed practice', 'Questions from all your topics', surprise);
        });
      }
      topic.appendChild(caret);
      topic.addEventListener('click', chooser);
      topic.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chooser(); } });
    }
    // Start practice on the first visit: the level question, then the test offer, in a sheet over Home (teacher, 15 December)
    function startSheet() {
      var box = h('div', { class: 'start-sheet' });
      var m = UI.modal(box); m.el.classList.add('modal-sheet'); closeX(m);
      function draw() { box.replaceChildren.apply(box, firstSteps(draw, function () {
        // no test: the first step of the path at the chosen level, or mixed practice for "I don't know"
        m.close(); startPath();
      })); }
      draw();
    }
    var sc = studyCard(); if (sc) nodes.push(sc);   // the first visit too (teacher, 17 December)
    if (adv.advent) nodes.push(adventPeek(adv.advent));
    show(h('div', { class: 'home home-new' }, nodes));
    if (state.goAdvent && adv.advent) { state.goAdvent = false; openAdvent(adv.advent); }
    if (!resume && !wl) welcomeBack(d);
  }
  /** The Keep Going card for the teacher's master's study (teacher, 17 December): a calendar "JAN 11", three centred lines,
   *  Read more opens the study page in a new tab, × hides it until tomorrow. Every learner, the first visit too, until the course starts. Not a "help improve the app" note.
   *  Class names: study-*, never ad-/adv-/banner/promo (ad blockers hide those). */
  var STUDY_URL = 'https://englishfever.com/en/testetaji/', STUDY_UNTIL = '2027-01-11';
  function studyCard() {
    var t = new Date(), today = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
    if (today > STUDY_UNTIL) return null;
    try { if (localStorage.getItem('ef_study_hidden') === today) return null; } catch (e) {}   // × hides it for today only: it shows every day (teacher, 17 December)
    var lvOn = state.user.lang === 'lv';   // the learner's explanation language: Latvian text too (teacher, 17 December)
    var box = h('div', { class: 'study-card' },
      h('span', { class: 'study-cal', 'aria-hidden': 'true' }, h('span', { class: 'study-cal-m' }, 'JAN'), h('span', { class: 'study-cal-d' }, h('i', null, '11'))),
      h('span', { class: 'study-txt' }, h('b', null, lvOn ? 'Keep Going 8 nedēļas' : 'Keep Going for 8 weeks'), h('span', { class: 'study-l2' }, lvOn ? 'Bez maksas, sākas janvārī' : 'Free course, starts in January'),
        h('a', { class: 'study-more', href: STUDY_URL, target: '_blank', rel: 'noopener', onclick: function () { track('study_open'); } }, lvOn ? 'Lasīt vairāk' : 'Read more', icon('arrow'))));
    box.appendChild(h('button', { type: 'button', class: 'study-x', 'aria-label': lvOn ? 'Paslēpt' : 'Hide', onclick: function () {
      try { localStorage.setItem('ef_study_hidden', today); } catch (e) {}
      track('study_hide'); var w = box.parentNode; if (w) w.remove();
    } }, '×'));
    return h('div', { class: 'study-slot' }, box);
  }
  /** December: a green bar at the bottom of Home; it opens the Advent calendar as it is, in a sheet (teacher, 15 December). */
  function adventPeek(a) {
    var door = a.today || (a.doors.filter(function (x) { return x.need !== null; }).pop() || {}).day;
    return h('button', { type: 'button', class: 'cal-peek', onclick: function () { track('advent_peek'); openAdvent(state.advent || a); } },
      h('span', null, '🎄 Advent calendar'), h('span', { class: 'cal-peek-door' }, door ? 'Door ' + door : '', icon('arrow')));
  }
  function openAdvent(a) {
    var m = UI.modal(h('div', { class: 'cal-sheet' }, adventCard(a)));
    m.el.classList.add('modal-sheet');
    closeX(m);
  }
  /** The main card (teacher, 12 December): "Your next step", the topic of the recommended path step, a ring "Step N of M"
   *  for the learner's level, the Practise now button and a small "or choose a topic". Without a path: Ready to practise? */
  function heroPath(btn) {
    var box = h('div', { class: 'hp' }, h('h2', null, 'Ready to practise?'), btn, h('a', { class: 'hp-alt', href: '#/practice' }, 'or choose a topic'));
    api('path').then(function (p) {
      var steps = p.steps || [], ci = steps.findIndex(function (x) { return x.id === p.current; });
      if (p.placed === null || ci < 0) return;
      var st = steps[ci], L = lv(st.level), mine = steps.filter(function (x) { return lv(x.level) === L; });
      var k = mine.indexOf(st) + 1, m = mine.length, C = 94.25;
      var ring = h('span', { class: 'hp-ring', 'aria-hidden': 'true' });
      ring.innerHTML = '<svg viewBox="0 0 36 36" width="58" height="58"><circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="4"/>' +
        '<circle class="hp-arc" cx="18" cy="18" r="15" fill="none" stroke="var(--gold)" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 ' + C + '" transform="rotate(-90 18 18)"/>' +
        '<text x="18" y="21.5" text-anchor="middle" fill="var(--gold)" font-size="9" font-weight="800">' + k + '/' + m + '</text></svg>';
      box.replaceChildren(h('p', { class: 'hp-lab' }, 'Your next step'), h('h2', { class: 'hp-topic' }, st.label),
        h('div', { class: 'hp-row' }, ring, h('div', null, h('b', null, L + ' path'), h('div', null, 'Step ' + k + ' of ' + m))),
        btn, h('a', { class: 'hp-alt', href: '#/practice' }, 'or choose a topic'));
      requestAnimationFrame(function () { setTimeout(function () { var a = ring.querySelector('.hp-arc'); if (a) a.setAttribute('stroke-dasharray', (C * k / Math.max(1, m)).toFixed(1) + ' ' + C); }, 60); });   // the ring fills
    }).catch(function () {});
    return box;
  }
  /** After a path practice, once: "✓ Step 3 done! Next: Past continuous" above the main card (teacher, 12 December). */
  function pathDoneNote() {
    var ps = state.lastPathStep; state.lastPathStep = null;
    if (!ps) return null;
    var note = h('div', { class: 'hp-done', role: 'status', hidden: true });
    api('path').then(function (p) {
      var steps = p.steps || [], i = steps.findIndex(function (x) { return x.id === ps; });
      if (i < 0 || !steps[i].done || p.current === ps) { note.remove(); return; }
      var L = lv(steps[i].level), k = steps.filter(function (x) { return lv(x.level) === L; }).indexOf(steps[i]) + 1;
      var nx = steps.find(function (x) { return x.id === p.current; });
      note.replaceChildren(icon('check'), h('span', null, 'Step ' + k + ' done!' + (nx ? ' Next: ' + nx.label : '')));
      note.hidden = false; track('path_done_note', ps);
    }).catch(function () { note.remove(); });
    return note;
  }
  /** This week (teacher, 12 December): minutes and XP, one bar a day in the fever colours (the more practice, the hotter),
   *  and the reminder with the time to change right there. No bars when nothing was done in the last 7 days.
   *  The favourite hour: at least half of the last practices started within one hour of it; otherwise the "pick a time" text. */
  function thisWeekCard(d) {
    var wk = d.week || [], mins = 0, xp = 0, days = 0;
    wk.forEach(function (w) { mins += w.seconds; xp += w.xp || 0; if (w.answers > 0) days++; });
    mins = Math.round(mins / 60);
    var nodes = [h('h2', { style: 'margin:0 0 2px' }, 'This week')];
    var goal = state.user && state.user.goal_days;   // chosen in Profile (teacher, 18 December)
    if (goal) nodes.push(h('p', { class: 'tw-goal' }, 'Goal: ' + goalText(goal) + ' · ' + Math.min(days, 7) + ' done' + (days >= goal ? ' ✓' : '')));
    if (days) {
      var top = Math.max.apply(null, wk.map(function (w) { return w.seconds; })) || 1, today = wk[wk.length - 1].day;
      nodes.push(h('p', { class: 'muted tw-sum' }, mins + ' min · ' + xp + ' XP'));
      nodes.push(h('div', { class: 'tw-bars' }, wk.map(function (w) {
        var m = w.seconds / 60, f = !w.answers ? 0 : m < 5 ? 1 : m < 12 ? 2 : m < 20 ? 3 : 4;
        var dt = new Date(w.day + 'T12:00:00');
        return h('div', { class: 'tw-day' + (w.day === today ? ' tw-today' : ''), title: dt.toLocaleDateString(undefined, { weekday: 'long' }) + (w.answers ? ' · ' + Math.max(1, Math.round(m)) + ' min' : '') },
          h('span', { class: 'tw-bar f' + f, style: '--h:' + (f ? Math.max(14, Math.round(100 * w.seconds / top)) : 4) + '%' }),
          h('span', { class: 'tw-lbl' }, dt.toLocaleDateString('en-GB', { weekday: 'short' }).slice(0, 2)));
      })));
    }
    // favourite hour in the learner's own time
    var hrs = (d.starts || []).map(function (t) { return new Date(t * 1000).getHours(); }), fav = null;
    if (hrs.length >= 4) for (var hh = 0; hh < 24; hh++) {
      var n = hrs.filter(function (x) { return Math.abs(x - hh) <= 1; }).length, sc = n * 100 + hrs.filter(function (x) { return x === hh; }).length;
      if (n * 2 >= hrs.length && (fav === null || sc > fav.sc)) fav = { h: hh, n: n, sc: sc };
    }
    var two = function (n) { return (n < 10 ? '0' : '') + n; }, pick = fav ? fav.h : 19;
    var sel = h('select', { class: 'tw-time', 'aria-label': 'Reminder time' });
    for (var t = 6; t <= 22; t++) sel.appendChild(h('option', { value: String(t), selected: t === pick ? 'selected' : null }, two(t) + ':00'));
    var rem = h('div', { class: 'tw-rem' },
      h('p', null, '⏰ ', fav ? ['You practise most often around ', h('b', null, two(fav.h) + ':00'), '. Want a reminder?'] : 'A short practice at the same time each day helps you remember more. Pick a time that suits you:'),
      h('div', { class: 'tw-rem-row' }, sel, h('button', { type: 'button', class: 'btn small tw-go', onclick: function () {
        track('reminder', (fav ? 'fav' : 'pick') + '-' + sel.value + (fav && +sel.value !== fav.h ? '-changed' : ''));
        rem.replaceChildren(reminderCard(two(+sel.value) + ':00', true));
      } }, 'Remind me')));
    nodes.push(rem);
    return h('div', { class: 'card tw-card' }, nodes);
  }

  /** The learner's level as one colour scale A2 · B1 · B2 · C1 (teacher, 3 November, option A): the half-levels up to the
   *  learner's level are filled, darker green the higher they go, and a marker sits on the learner's level. No numbers. */
  function levelScale(lvl, rep) {
    if (!lvl) return null;
    // four parts, one per level, so the scale says exactly what the level test says ("B2"), not a half-level near the next one (teacher, 3 November)
    // A2 · B1 · B2 · Top: Top is B2.2, the top of the app (teacher, 12 November, U3 A)
    var LV = ['A2', 'B1', 'B2', 'C1'], at = String(lvl) === 'B2.2' ? 3 : LV.indexOf(String(lvl).slice(0, 2));
    if (at < 0) return null;
    var bar = h('div', { class: 'ls-bar' }, LV.map(function (l, i) { return h('i', { class: 'ls-cell' + (i <= at ? ' on s' + i : '') + (i === at ? ' here' : '') }); }));
    var labels = h('div', { class: 'ls-labels' }, LV.map(function (x, i) { return h('span', { class: i === at ? 'on' : '' }, x === 'C1' ? 'Top' : x); }));
    var from = (state.dash && state.dash.level_now && state.dash.level_now.from === 'answers') ? 'From your answers' : (rep ? 'From the level test' : 'From your answers');
    var box = h(rep ? 'button' : 'div', { class: 'level-scale', 'aria-label': 'My level: ' + (at === 3 ? 'Top' : LV[at]) + ' (' + from.toLowerCase() + ')' }, h('span', { class: 'ls-title' }, 'My level', h('small', { class: 'ls-from' }, ' · ' + from)), bar, labels);
    if (rep) { box.type = 'button'; box.addEventListener('click', function () { showPlacementReport(rep); }); }
    return box;
  }
  /** Topics added lately (teacher, 3 November): a "New" group on the Topics page and a small label on their tiles for 45 days. */
  // 15 November (teacher, option A): the New group shows the new grammar points (state.meta.new_points, each with its own card and
  // practice of that point only) instead of these topics; the server sends a point only while it is new and has tasks
  var NEW_TOPICS = { there_is: '2026-12-17', too_to: '2026-12-17', should_have: '2026-12-17', each_every: '2026-12-12', prep_move: '2026-12-12', have_past: '2026-12-11', have_got: '2026-12-11', cmp_ppc: '2026-12-10', cmp_pres: '2026-12-10', adv_present: '2026-11-22', adv_past: '2026-11-23', adv_perfect: '2026-11-23', adv_will: '2026-11-23', adv_can: '2026-11-23', adv_subj: '2026-11-23', adv_agree: '2026-11-23', adv_prep: '2026-11-23', adv_part: '2026-11-23', adv_order: '2026-11-23', active_passive: '2026-11-27', adv_art_one: '2026-12-02', adv_art_gen: '2026-12-02', adv_art_names: '2026-12-02', adv_art_time: '2026-12-02' };   // the first C1 topic is also under New (teacher, 22 November)
  function byNewest(a, b) { var x = NEW_TOPICS[a.id] || '', y = NEW_TOPICS[b.id] || ''; return x < y ? 1 : x > y ? -1 : byCard(a, b); }   // the newest topics first in New (teacher, 3 December)
  function isNewTopic(id) { var d = NEW_TOPICS[id]; return !!d && (Date.now() - Date.parse(d)) < 45 * 86400000; }

  /** A closed-by-default card for the things Home does not need to show all the time; opening it is remembered on this device. */
  function foldCard(key, title, hint, body) {
    var saved = {}; try { saved = JSON.parse(localStorage.getItem('ef_home') || '{}') || {}; } catch (e) {}
    var inner = h('div', { class: 'fold-body' });
    var det = h('details', { class: 'card fold', open: !!saved[key] }, h('summary', null, h('span', { class: 'h3' }, title), h('span', { class: 'small muted' }, hint)), inner);
    function fill() { if (!inner.firstChild) inner.appendChild(body()); }
    if (det.open) fill();
    det.addEventListener('toggle', function () {
      if (det.open) fill();
      saved[key] = det.open ? 1 : 0; try { localStorage.setItem('ef_home', JSON.stringify(saved)); } catch (e) {}
    });
    return det;
  }

  /** "Surprise me": the server picks topics from the learner's own mistakes and gaps. */
  // ───────── the first visit (teacher, 6 November) ─────────
  // 1. "What's your English level?" (stored for the research as self_level), 2. the level test from that level, or 3. "Not now":
  // the learning path from that level, or for "I don't know" the Tricky ones (the mistakes Latvian adults make most).
  var SELF_LEVELS = [['A2', 'I can talk about everyday things.'], ['B1', 'I can manage most situations.'], ['B2', 'I can discuss most topics with ease.'],
    ['C1', 'I can speak fluently about almost anything.'], ['unknown', "I don't know"]];
  var askLevelAgain = false;
  function firstSteps(redraw, onSkip) {
    var sl = state.user.self_level;
    if (!sl || askLevelAgain) {
      return [h('h2', null, "What's your English level?"),
        h('div', { class: 'self-levels' }, SELF_LEVELS.map(function (x) {
          return h('button', { type: 'button', class: 'self-lv' + (x[0] === 'unknown' ? ' unknown' : ''), onclick: function (e) {
            e.currentTarget.disabled = true;
            api('account/profile', { self_level: x[0] }).then(function (r) { state.user = r.user; askLevelAgain = false; track('self_level', x[0]); redraw(); }).catch(fail);
          } }, x[0] === 'unknown' ? h('b', null, x[1]) : [h('b', null, x[0]), h('span', null, x[1])]);
        }))];
    }
    var known = sl !== 'unknown';
    function test(len) {
      return function (e) {
        e.currentTarget.disabled = true;
        api('session/start', { mode: 'placement', length: len, source: 'placement' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; }).catch(fail);
      };
    }
    // less is more (teacher, 6 November): a title, three lengths, one way out
    function size(cls, name, mins, len) { return h('button', { type: 'button', class: 'test-size ' + cls, onclick: test(len) }, h('b', null, name), h('span', null, mins)); }
    function sizes(pulse) { return h('div', { class: 'test-sizes' }, size('ts-quick', 'Quick', '5 min', 12), size('ts-medium' + (pulse ? ' pulse' : ''), 'Medium', '10 min', 24), size('ts-full', 'Full', '18 min', 40)); }
    if (!known) {
      var later = h('button', { type: 'button', class: 'skip-test' }, onSkip ? 'Practise without a test' : 'Skip the test');
      // Skip the test = no test at all (teacher, 15 December: it started the 24-question test): a short mixed practice instead
      later.addEventListener('click', function () {
        later.disabled = true; track('skip_test');
        if (onSkip) return onSkip();
        api('session/start', { mode: 'smart', length: 10, source: 'surprise' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
          .catch(function (e) { later.disabled = false; UI.toast(e.message); });
      });
      return [h('h2', null, 'Take the level test?'), sizes(true), later];
    }
    // a level of their own: two clear choices, and each button says what it starts (teacher's tester, 3 December: "Skip the test"
    // started 5 questions without saying so). The 5 questions are the first step of the path at that level.
    var lv = sl === 'C1' ? 'C1' : sl;
    var go = h('button', { type: 'button', class: 'test-size ts-medium pulse start-own' }, h('b', null, 'Start 5 questions at ' + lv));
    go.addEventListener('click', function () {
      go.disabled = true;
      api('path').then(function (p) {
        var st = p.steps.find(function (x) { return x.id === p.current; });
        if (st) startPathStep(go, st, true, 5); else location.hash = '#/practice';
      }).catch(fail);
    });
    var box = h('div');
    var testBtn = h('button', { type: 'button', class: 'test-size ts-quick' }, h('b', null, 'Take a level test'));
    testBtn.addEventListener('click', function () {
      box.replaceChildren(h('div', { class: 'small', style: 'margin-top:14px' }, 'How long a test?'), sizes(false));
    });
    box.appendChild(testBtn);
    return [h('h2', null, 'Where do you want to start?'), h('div', { class: 'test-sizes' }, go, box)];
  }

  // ───────── welcome back (teacher, 6 November) ─────────
  // A short greeting when the learner comes back: friendly, a joke, sometimes a little teasing or a little sad, never a lecture.
  // A2 learners get plain English (the tone is clear even if a word is new). The button only closes it; Home is where they choose.
  var WELCOME = {
    b: {
      second: ['Back already? Your brain clearly likes it here.', "Round two. The verbs were hoping you'd come back.", 'Hello again! Twice in one day, we feel special.', "Couldn't stay away, could you?"],
      third: ['Third time today. Are you training for the Grammar Olympics?', 'At this point the past simple should pay you rent.', "You again! We're running out of ways to say hello.", 'Another visit? The tenses are starting a fan club.'],
      nextday: ['Two days in a row. Look at you, building a habit.', 'Same time tomorrow? Your streak says yes.', "Back for more. Yesterday's you would be proud.", "Hello again! The grammar didn't go anywhere overnight."],
      long: ['Yesterday you did {min} minutes. Today, even 5 would make us happy.', '{min} minutes yesterday! Your brain deserves a coffee today.'],
      short: ['Yesterday was a quick hello. Today, maybe a proper chat?', "Yesterday: a quick visit. Today: let's stay a little longer?"],
      gap2: ['Two days off. The present perfect asked about you.', 'Nice to see you again. We kept your seat warm.', 'Hello! Two days felt like a long time here.'],
      gap3: ['{days} days! The prepositions were starting to worry.', "You're back! The articles missed you. Well, *the* articles did.", "{days} days without you. The question tags kept asking, didn't they?"],
      week: ['A whole week. We almost sent a search party.', "Long time no see. Let's shake off the dust with something easy.", "You're back! We left the light on for you."],
      weeks: ["We're not crying, you're crying. Welcome back.", "It's been a while. Shall we pretend nothing happened?", "Look who's here! The grammar has been waiting patiently."],
      month: ['A month! Your grammar has been waiting by the window.', "Welcome back! It's like you never left. Almost."],
    },
    a: {
      second: ['Hello again! Nice to see you twice today.', 'You are back! Great.'],
      third: ['Wow, three times today! Good work.', 'Hello again! You love English today.'],
      nextday: ['Hello again! Two days in a row. Good work.', 'Welcome back! You were here yesterday too.'],
      long: ['Yesterday you studied for {min} minutes. Great!'],
      short: ["Welcome back! Let's do a little more today."],
      gap2: ['Welcome back! We missed you.'],
      gap3: ['Welcome back! {days} days is a long time. We missed you.'],
      week: ['Welcome back! One week! We missed you.'],
      weeks: ["Welcome back! It's been a long time. Nice to see you."],
      month: ["Welcome back! It's been a month. We are happy to see you."],
    },
  };
  // The second line of the greeting: about coming back, habit and regularity only, never about tasks, topics or app features, no day
  // counts (teacher, 22 November). By the learner's rhythm (Stats::rhythm) and how soon they came back: next = the next day,
  // short = 2-4 days, long = 5 days or more. Nothing on a second visit the same day.
  var RHYTHM_LINE = {
    b: {
      daily: { next: ["Day after day. That's a habit now.", 'You keep showing up. That is what makes it work.', 'Another day, another little step. Steady wins.'],
        short: ['A few days off is fine. Your habit is still here.', 'Rest days are part of it. Good to have you back.'],
        long: ['You built a strong habit before. It comes back quickly.', 'Welcome back to your rhythm. It was only waiting.'] },
      few: { next: ['Two days in a row. Your rhythm is getting stronger.'],
        short: ["A few times a week, week after week. That's a rhythm that lasts.", 'Right on rhythm. Days off are part of the plan.', 'Regular practice works best. You are doing it right.'],
        long: ['Life gets busy. Your rhythm is easy to pick up again.', 'A longer break this time. Your rhythm will be back in no time.'] },
      weekly: { next: ['Back the next day? A bonus visit.'],
        short: ['Back on your rhythm. Regular practice works best.'],
        long: ['Right on time. Your rhythm works.', "You come back again and again. That's what counts."] },
      irregular: { next: ['Back again! A regular moment in your day makes it even easier.'],
        short: ['Good to see you again. Practice is easiest when it has its own moment in your day.', 'You came back. A favourite time of day can make it a habit.'],
        long: ['Welcome back. Everything you learned is still here.', 'Starting again is easy. Everything is still here.'] },
      'new': { next: ['You came back, and that is the hardest part.', 'Coming back is how a habit starts.'],
        short: ['You came back, and that is the hardest part.', 'Coming back is how a habit starts.'],
        long: ['Welcome back. Starting again is easy. Everything is still here.'] },
    },
    a: {
      daily: { next: ['Every day! This is a habit now.'], short: ['Some days off are OK. Your habit is still here.'], long: ['Your good habit comes back fast.'] },
      few: { next: ['Two days in a row. Good rhythm!'], short: ['Some days a week, every week. Very good.'], long: ['Life is busy. It is easy to start again.'] },
      weekly: { next: ['Back the next day? Great.'], short: ['Back again. Good rhythm.'], long: ['You come back every week. Very good.'] },
      irregular: { next: ['Back again! Try the same time every day.'], short: ['Nice to see you. Try one time of day for English.'], long: ['Welcome back. You still know everything you learned.'] },
      'new': { next: ['You came back. That is the most important step.'], short: ['You came back. That is the most important step.'], long: ['Welcome back. It is easy to start again.'] },
    },
  };
  function rhythmLine(set, rhythm, gap) {
    var r = RHYTHM_LINE[set][rhythm]; if (!r || !gap) return null;
    var list = r[gap === 1 ? 'next' : (gap <= 4 ? 'short' : 'long')]; if (!list || !list.length) return null;
    var i = Math.floor(Math.random() * list.length); return { text: list[i], key: rhythm + ':' + (gap === 1 ? 'next' : (gap <= 4 ? 'short' : 'long')) + i };
  }
  var WELCOME_ICON = { second: '👋', third: '🔥', nextday: '🌱', long: '☕', short: '🙂', gap2: '👋', gap3: '👋', week: '👋', weeks: '👋', month: '👋' };   // one picture for every line of the group: a chair fitted only one of them (teacher, 6 December)
  var WELCOME_BTN = { b: ['Happy to be back', "I'm ready", 'Challenge me', "Let's go", 'Continue'], a: ["I'm ready", "Let's go", 'Continue'] };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } return null; }
  // When: each time the app is opened, and each time it comes back from the background after 30 minutes or more (an app or a tab
  // left open, teacher, 6 November); never more often than every 3 hours; never in the middle of a practice (it waits for Home).
  var welcomeDue = (function () { try { return sessionStorage.getItem('ef_welcomed') !== '1'; } catch (e) { return true; } })();
  var hiddenAt = 0;
  function visitToday(day) {   // a visit = the app opened (not a reload of the same tab) or back after a break of 30 minutes or more
    var key = 'ef_visits_' + day, n = +store(key) || 0;
    var counted = false; try { counted = sessionStorage.getItem('ef_visit_counted') === day; sessionStorage.setItem('ef_visit_counted', day); } catch (e) {}
    if (!counted || welcomeBack.returned) { n++; store(key, String(n)); welcomeBack.returned = false; }
    return n;
  }
  function welcomeReturn() {   // the app or tab is back after a break
    welcomeDue = true; welcomeBack.returned = true;
    if ((location.hash || '#/home').indexOf('#/home') === 0 && state.user && state.user.role !== 'teacher') refreshDash().then(welcomeBack).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt >= 30 * 60000) welcomeReturn();
    hiddenAt = 0;
  });
  if (navigator.webdriver) { window.__efWelcomeReturn = welcomeReturn; window.__efSummary = function (s) { state.lastSummary = s; location.hash = '#/summary'; }; }   // for the browser tests only
  function welcomeBack(d) {
    if (!d || !d.visit || !d.totals.answers || !welcomeDue) return;
    if (document.querySelector('.modal-back')) return;   // another window is open: next time
    var day = d.week[d.week.length - 1].day, visits = visitToday(day);
    welcomeDue = false; try { sessionStorage.setItem('ef_welcomed', '1'); } catch (e) {}
    if (Date.now() - (+store('ef_welcome_at') || 0) < 3 * 3600000) return;   // not more often than every 3 hours
    var v = d.visit, kase = null;
    if (d.today.answers > 0 && visits >= 2) kase = visits === 2 ? 'second' : 'third';
    else if (d.today.answers === 0 && v.gap) {
      if (v.gap === 1) kase = v.yesterday.seconds >= 1200 ? 'long' : (v.yesterday.answers <= 2 ? 'short' : 'nextday');
      else if (v.gap === 2) kase = 'gap2'; else if (v.gap <= 4) kase = 'gap3'; else if (v.gap <= 13) kase = 'week'; else if (v.gap <= 29) kase = 'weeks'; else kase = 'month';
    }
    if (!kase) return;
    var lvl = learnerLevel(d), set = (!lvl || String(lvl).slice(0, 2) === 'A2') ? 'a' : 'b';
    var list = WELCOME[set][kase], i = Math.floor(Math.random() * list.length);
    var text = list[i].replace('{min}', String(Math.round(v.yesterday.seconds / 60))).replace('{days}', String(v.gap));
    var btns = WELCOME_BTN[set], label = btns[Math.floor(Math.random() * btns.length)];
    store('ef_welcome_at', String(Date.now()));
    var line = (kase === 'second' || kase === 'third') ? null : rhythmLine(set, v.rhythm, v.gap);
    track('welcome', kase + ':' + set + i + (line ? ' ' + line.key : ''));
    var ok = h('button', { class: 'btn block', type: 'button' }, label);
    var m = UI.modal(h('div', { class: 'welcome-back' }, h('div', { class: 'wb-icon', 'aria-hidden': 'true' }, WELCOME_ICON[kase]), h('p', { class: 'wb-text' }, UI.rich(text)),
      line ? h('p', { class: 'wb-rhythm' }, line.text) : null, ok));   // no day count in the greeting (teacher, 22 November: 'This week' counted the last 7 days, which made no sense on a Monday)
    ok.onclick = function () { track('welcome_ok', kase); m.close(); };
  }

  /** Neither a level of their own nor a level test (teacher, 1 December): a medium-long test without typing, from A2 up,
      different topics, the most common stumbling blocks first. It gives a level, so the next practice fits. */
  function startDiagnostic(btn) {
    if (btn) btn.disabled = true;
    api('session/start', { mode: 'placement', length: 24, source: 'diagnostic' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
      .catch(function (e) { if (btn) btn.disabled = false; UI.toast(e.message); });
  }
  function needsDiagnostic() {
    var u = state.user, d = state.dash;
    if (!u || u.role === 'teacher' || (u.self_level && u.self_level !== 'unknown')) return false;
    return !!d && !(d.placement && d.placement.report) && !(d.totals && d.totals.answers > 0);
  }
  function surpriseButton(cls, label) {
    var b = h('button', { class: cls, type: 'button', onclick: function () {
      if (needsDiagnostic()) { startDiagnostic(b); return; }
      b.disabled = true;
      api('session/start', { mode: 'smart', length: 12, source: 'surprise' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
        .catch(function (e) { b.disabled = false; UI.toast(e.message); });
    } }, icon('bolt'), label || 'Surprise me');
    return b;
  }

  /** "Second Chance": the learner's own open mistakes, each one met again as a similar question. */
  function comebackButton(cls, label, skills) {
    var b = h('button', { class: cls, type: 'button', onclick: function () {
      b.disabled = true;
      api('session/start', skills ? { mode: 'comeback', source: 'second_chance', skills: skills } : { mode: 'comeback', source: 'second_chance' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
        .catch(function (e) { b.disabled = false; UI.toast(e.message); });
    } }, icon('refresh'), label || 'Start');
    return b;
  }
  /** Second Chance takes up to 10 mistakes at a time, about 40 seconds each: the learner sees the finish line before starting. */
  function chanceLength(open) { var q = Math.min(10, open); return plural(q, 'question', 'questions') + ' · about ' + Math.max(1, Math.round(q * 0.7)) + ' min'; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  function stat(ic, v, k, cls) {
    return h('div', { class: 'card pad-s stat ' + (cls || '') }, h('div', { class: 'v' }, icon(ic), String(v)), h('div', { class: 'k' }, k));
  }

  function weekChart(week) {
    var max = Math.max.apply(null, week.map(function (w) { return w.seconds; }).concat([60]));
    var today = week[week.length - 1].day;
    return h('div', { class: 'bars', role: 'img', 'aria-label': 'Minutes practised in the last 7 days' }, week.map(function (w) {
      var dt = new Date(w.day + 'T12:00:00');
      return h('div', { class: 'b' }, h('div', { class: 'm' }, w.seconds ? String(Math.max(1, Math.round(w.seconds / 60))) : ''),
        h('div', { class: 'col' + (w.day === today ? ' is-today' : ''), style: 'height:' + Math.max(3, Math.round(70 * w.seconds / max)) + 'px' }),
        h('div', { class: 'd' }, dt.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2)));
    }));
  }

  /** Learners see three plain kinds of task instead of six thinking levels (teacher, 28 October): Recognise (levels 1-2), Use (3), Write (4-6). Teachers keep the six levels. */
  // by the kind of task, not the thinking level (a "choose the correct sentence" task is Recognise even when it is a level-5 task; teacher, 28 October)
  var CATS = [['Recognise', '👀', 'choose, match', 'recognise'], ['Use', '🧩', 'fill in, put in order', 'use'], ['Write', '✍️', 'correct, rewrite', 'write']];
  function catOf(kind) { return kind === 'mcq' || kind === 'match' ? CATS[0] : (kind === 'text' || kind === 'write' ? CATS[2] : CATS[1]); }
  function catBars(b) {
    return h('div', { class: 'cats' }, CATS.map(function (c) {
      var v = (b || {})[c[3]] || { n: 0, correct: 0 }, n = v.n, ok = v.correct;
      var p = n ? pct(ok, n) : null;
      return h('div', { class: 'cat' }, h('div', { class: 'cat-em', 'aria-hidden': 'true' }, c[1]), h('b', null, c[0]), h('small', null, c[2]),
        h('div', { class: 'ring', style: 'background:radial-gradient(var(--surface) 0 57%, transparent 58%), conic-gradient(var(--btn) 0 ' + (p || 0) + '%, var(--line) 0)' }, p === null ? '–' : p + '%'), h('small', null, n ? ok + '/' + n + ' correct' : 'Not checked'));
    }));
  }
  function bloomBars(b) {
    return h('div', { class: 'hbars' }, [1, 2, 3, 4, 5, 6].map(function (i) {
      var v = b[String(i)];
      return h('div', { class: 'hbar' }, h('span', { class: 'nm' }, bloomName(i)),
        h('div', { class: 'meter' }, h('i', { style: 'width:' + (v ? pct(v.correct, v.n) : 0) + '%' })),
        h('span', { class: 'vl' }, v ? pct(v.correct, v.n) + '%' : '–'));
    }));
  }

  /** My earlier practices on Home: the last three, each with its score; the whole list on its own page. */
  function recentCard(d, noWeek) {
    var wk = !noWeek && d && d.week && d.week.length ? weekDays(d.week) : null;
    var list = h('div', { class: 'hist-list' }, loading());
    api('history', undefined, { page: 0 }).then(function (r) {
      var rows = r.sessions.slice(0, 3).map(function (x) {
        return h('a', { class: 'hist-row', href: '#/history/' + x.id },
          h('div', null, h('b', null, histName(x)), h('div', { class: 'hist-when' }, histDate(x.at))),
          h('span', { class: 'hist-score' + (x.correct * 10 >= x.n * 7 ? ' ok' : '') }, x.correct + '/' + x.n));
      });
      list.replaceChildren.apply(list, rows.length ? rows : [h('p', { class: 'muted' }, 'No practice yet.')]);
    }).catch(function () { list.replaceChildren(); });
    return h('div', { class: 'card' }, h('div', { class: 'row between', style: 'align-items:baseline' }, h('h2', { style: 'margin:0' }, 'My progress'), h('a', { href: '#/history' }, 'See all')), wk, list);
  }

  /** The last 7 days at the top of My progress (teacher, 7 December, option B): a gold tick on the days practised,
   *  a cup of tea on the others, the day's short name under each, today with a dashed frame until something is done. */
  var TEA = '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3c0 1.5 1.2 1.5 1.2 3M11.5 3c0 1.5 1.2 1.5 1.2 3"/>';
  function wkIcon(path) { var x = document.createElement('span'); x.className = 'wk-ic'; x.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>'; return x; }
  function weekDays(week) {
    var today = week[week.length - 1].day, n = week.filter(function (w) { return w.answers > 0; }).length;
    return h('div', { class: 'wk' }, h('div', { class: 'wk-head' }, h('b', null, 'This week'), h('span', { class: 'muted small' }, n + ' of 7 days')),
      h('div', { class: 'wk-row' }, week.map(function (w) {
        var dt = new Date(w.day + 'T12:00:00'), done = w.answers > 0, isT = w.day === today, st = done ? 'done' : (isT ? 'open' : 'rest');
        // under each day only its short name, no minutes and no "rest" (teacher, 7 December); today in bold
        return h('div', { class: 'wk-day wk-' + st + (isT ? ' wk-today' : ''), title: dt.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' }) + (done ? ' · ' + Math.max(1, Math.round(w.seconds / 60)) + ' min' : '') },
          h('span', { class: 'wk-dot' }, done ? wkIcon('<path d="m5 12 5 5 9-10"/>') : st === 'rest' ? wkIcon(TEA) : null),
          h('span', { class: 'wk-lbl' }, dt.toLocaleDateString('en-GB', { weekday: 'short' }).slice(0, 2)));
      })));
  }

  /** "Your topics" on Home: fold-away areas, only the topics in reach, a link for the rest. */
  function topicsCard(d) {
    var holder = h('div');
    // the area practised last is open; the others stay folded until the learner opens them (and the choice is remembered)
    var latest = d.skills.slice().sort(function (a, b) { return b.last - a.last; })[0];
    var openArea = (latest && latest.last) ? latest.area : state.meta.areas[0].id;
    function draw() {
      var high = showHigh(), hidden = 0, saved = openAreas();   // hidden = topics too advanced for this learner, whether shown or not
      var areas = state.meta.areas.map(function (a) {
        var all = d.skills.filter(function (s) { return s.area === a.id; }).sort(byCard);
        var list = all.filter(function (s) { return high || inReach(s, d); });
        hidden += all.filter(function (s) { return !inReach(s, d); }).length;
        if (!list.length) return null;
        var started = list.filter(function (s) { return s.n > 0; }).length;
        var det = h('details', { class: 'area-fold', open: (a.id in saved) ? !!saved[a.id] : a.id === openArea },
          h('summary', null, h('span', { class: 'h3' }, a.label), h('span', { class: 'small muted' }, started + ' of ' + list.length + ' started')),
          h('div', { class: 'skillgrid' }, list.map(function (s) { return skillCard(s, d); })));
        det.addEventListener('toggle', function () { rememberArea(a.id, det.open); });
        return det;
      });
      holder.replaceChildren.apply(holder, areas.concat([highLink(hidden, high, draw)]));
    }
    draw();
    return holder;
  }

  /** The link under a topic list: show or hide the topics that are well above the learner's level. */
  function highLink(hidden, high, redraw) {
    if (!hidden) return null;   // nothing is too advanced: no link, so it never does nothing
    return h('p', { style: 'margin:14px 0 0' }, h('button', { type: 'button', class: 'linkbtn small', onclick: function () { setShowHigh(!high); redraw(); } },
      high ? 'Hide topics for higher levels' : 'Show topics for higher levels (' + hidden + ')'));
  }

  function skillCard(s, d) {
    var go = h('button', { class: 'btn ghost small', type: 'button', onclick: function () { startTopic(go, s, d); } }, 'Practise');
    return h('div', { class: 'skill' },
      h('div', { class: 'top' }, h('div', null, h('div', { class: 'name' }, s.label), h('div', { class: 'small muted' }, cardLevel(s))),
        s.level_est ? h('span', { class: 'pill dark', title: 'Your estimated level in this topic' }, '≈ ' + lv(s.level_est)) : h('span', { class: 'pill' }, s.n ? 'Started' : 'New')),
      s.n ? h('div', { class: 'meter green', 'aria-label': 'Progress', title: 'Progress in this topic' }, h('i', { style: 'width:' + Math.round(100 * (s.progress || 0)) + '%' })) : null,   // a green progress line, none before the first answer (teacher, 3 November)
      h('div', { class: 'row between' }, h('span', { class: 'small muted' }, s.n ? s.n + ' done · ' + s.accuracy + '% correct' : 'Not started'),
        h('span', { class: 'row', style: 'gap:10px;flex-wrap:nowrap' },
          h('button', { class: 'linkbtn small', type: 'button', title: 'Options', onclick: function () { state.prefill = { skills: [s.id], level: topicLevel(s, d) }; location.hash = '#/practice'; } }, 'Options'),
          go)));
  }

  // ───────── teacher: does slip-or-gap / locked-in work? numbers only ─────────
  /** Usage (teacher, 28 October; docs/USAGE.md): how learners start sessions and what they open and press. */
  var SOURCE_NAMES = { history: 'My earlier practices: Try it', advent_more: 'Advent: a few more for the door', placement: 'Level test', path: 'My learning path: a step', path_check: 'My learning path: quick check', surprise: 'Surprise me',
    second_chance: 'Second Chance', home_topic: 'Home: a topic', practice_page: 'Practice page: chosen topics', rule_card: 'Rule card: Practise button', reported: 'Card: tasks I reported, fixed', unknown: 'Practice (before 28 October)' };
  function viewUsage(days) {
    days = days || 30;
    api('teacher/usage', undefined, { days: days }).then(function (u) {
      function tbl(head, rows, empty) {
        return rows.length ? h('div', { class: 'tablewrap', style: 'border:0;border-radius:0' }, h('table', null, h('thead', null, h('tr', null, head.map(function (t, i) { return h('th', { class: i ? 'num' : null }, t); }))),
          h('tbody', null, rows))) : h('p', { class: 'empty' }, empty);
      }
      var maxS = Math.max.apply(null, [1].concat(u.sources.map(function (x) { return x.sessions; })));
      var srcRows = u.sources.map(function (x) {
        return h('tr', null, h('td', null, SOURCE_NAMES[x.source] || x.source, h('div', { class: 'usage-bar', style: 'width:' + Math.round(100 * x.sessions / maxS) + '%' })),
          h('td', { class: 'num' }, String(x.sessions)), h('td', { class: 'num' }, String(x.people)), h('td', { class: 'num' }, String(x.answers || 0)));
      });
      var evRows = u.events.map(function (x) {
        var det = x.detail ? (x.ev === 'rule_card' || x.ev === 'skip' || x.ev === 'report' || x.ev === 'path_step' ? (x.detail.indexOf('fb-') === 0 ? 'under a task: ' + (skillById(x.detail.slice(3)) || {}).label : x.detail.indexOf('task-') === 0 ? 'during a task (?): ' + (skillById(x.detail.slice(5)) || {}).label : x.detail.indexOf('recap-') === 0 ? 'shown after mistakes: ' + (skillById(x.detail.slice(6)) || {}).label : (skillById(x.detail) || {}).label || x.detail) : x.detail) : '';
        return h('tr', null, h('td', null, x.label, det ? h('div', { class: 'small muted' }, det) : null), h('td', { class: 'num' }, String(x.count)), h('td', { class: 'num' }, String(x.people)));
      });
      var cols = Object.keys(SOURCE_NAMES).filter(function (k) { return u.people.some(function (p) { return p.sources[k]; }); });
      var pRows = u.people.map(function (p) {
        return h('tr', null, h('td', null, h('a', { href: '#/teacher/student/' + p.id }, p.nickname)), cols.map(function (k) { return h('td', { class: 'num' }, p.sources[k] ? String(p.sources[k]) : '·'); }), h('td', { class: 'num' }, String(p.events)));
      });
      var pick = h('div', { class: 'switch-row' }, [7, 30, 90].map(function (d) {
        return h('button', { type: 'button', class: 'btn small ' + (d === days ? '' : 'ghost'), onclick: function () { viewUsage(d); } }, d + ' days');
      }));
      show(h('div', null,
        h('div', { class: 'row between', style: 'margin-bottom:14px;flex-wrap:wrap;gap:10px' }, h('div', null, h('div', { class: 'label' }, 'Teacher'), h('h1', { style: 'margin:0' }, 'Usage')),
          h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' }, pick, h('a', { class: 'btn ghost small', href: 'api.php?r=teacher/usage-export' }, 'Download CSV'))),
        h('p', { class: 'small muted' }, 'Students only, the last ' + days + ' days. Sessions started before 28 October have no start point, except the level test, Second Chance and Surprise me (known from the saved session).'),
        h('div', { class: 'card', style: 'padding:0;overflow:hidden;margin-bottom:16px' }, h('h2', { style: 'padding:18px 18px 0' }, 'How sessions are started'),
          tbl(['Started from', 'Sessions', 'Learners', 'Answers'], srcRows, 'No sessions yet.')),
        h('div', { class: 'card', style: 'padding:0;overflow:hidden;margin-bottom:16px' }, h('h2', { style: 'padding:18px 18px 0' }, 'What learners open and press'),
          tbl(['Action', 'Times', 'Learners'], evRows, 'Nothing logged yet. The log starts with this version.')),
        h('div', { class: 'card', style: 'padding:0;overflow:hidden;margin-bottom:16px' }, h('h2', { style: 'padding:18px 18px 0' }, 'Per learner: sessions by start point'),
          tbl(['Learner'].concat(cols.map(function (k) { return SOURCE_NAMES[k]; })).concat(['Actions']), pRows, 'No learners yet.')),
        u.advent && u.advent.length ? h('div', { class: 'card', style: 'margin-bottom:16px' }, h('h2', null, 'Advent calendar: who opened each door'),
          h('p', { class: 'small muted', style: 'margin:0 0 8px' }, 'Learners this year (test accounts left out). "Later" = opened after its day.'),
          h('div', { class: 'tablewrap' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Day'), h('th', null, 'Learners'), h('th', null, 'of them guests'), h('th', null, 'Later'))),
            h('tbody', null, u.advent.map(function (a) { return h('tr', null, h('td', null, a.day + ' Dec'), h('td', null, h('b', null, String(a.learners))), h('td', null, String(a.guests)), h('td', null, String(a.via_task))); }))))) : null,
        u.survey ? h('div', { class: 'card', style: 'margin-bottom:16px' }, h('h2', null, 'Mini survey'),
          h('p', { class: 'small muted' }, u.survey.answers + ' answers (' + u.survey.not_now + ' × Not now). How are you doing: ' + (u.survey.mood === null ? '–' : u.survey.mood + ' / 5') + ' · How is your grammar going: ' + (u.survey.grammar === null ? '–' : u.survey.grammar + ' / 5') + '.'),
          u.survey.comments.length ? h('ul', { class: 'clean' }, u.survey.comments.map(function (c) { return h('li', { style: 'margin-bottom:8px' }, h('span', { class: 'small muted' }, UI.fmtAgo(c.at) + ' · ' + (c.mood || '–') + '/' + (c.grammar || '–') + ' · '), c.text); })) : h('p', { class: 'empty' }, 'No comments yet.')) : null,
        h('div', { class: 'card', style: 'padding:0;overflow:hidden' }, h('h2', { style: 'padding:18px 18px 0' }, 'Opened but never started'),
          h('p', { class: 'small muted', style: 'padding:0 18px' }, 'Joined in these days and never began a session: the pages they opened, and where they stopped.'),
          tbl(['Learner', 'Joined', 'Pages opened', 'Stopped at'], (u.idle || []).map(function (x) {
            return h('tr', null, h('td', null, x.nickname, h('div', { class: 'small muted' }, x.account)), h('td', null, UI.fmtAgo(x.joined)),
              h('td', null, x.pages.length ? x.pages.join(', ') : '(no page logged)'), h('td', null, x.last_page || '–'));
          }), 'Nobody: everyone who joined started something.'))));
    }).catch(fail);
  }

  function viewEvidence() {
    api('teacher/evidence').then(function (e) {
      var p = e.probes, m = e.mistakes;
      function pct(a, b) { return b ? Math.round(100 * a / b) + '%' : '–'; }
      var enough = p.first_probes >= 5 || m.fixed >= 5;
      var sounds = [['right', 'Right'], ['wrong', 'Wrong'], ['fixed', 'Fixed'], ['tricky', 'Tricky'], ['locked', 'Locked in']];
      show(h('div', null,
        h('div', { class: 'row between', style: 'margin-bottom:14px' }, h('div', null, h('div', { class: 'label' }, 'Teacher'), h('h1', { style: 'margin:0' }, 'Learning evidence')),
          h('a', { class: 'small', href: '#/teacher' }, '← Students')),
        h('p', { class: 'small muted' }, 'Counts only, no names. Mistakes of the last 45 days. ' + (enough ? '' : 'Too few so far to say anything: the numbers fill in as learners miss and meet questions again.')),
        h('h2', null, 'A missed question, asked again'),
        h('div', { class: 'grid g4', style: 'margin-bottom:16px' },
          stat('refresh', p.first_probes, 'asked again'),
          stat('check', p.slips + ' · ' + pct(p.slips, p.first_probes), 'right: a slip'),
          stat('flag', p.gaps + ' · ' + pct(p.gaps, p.first_probes), 'missed again: a gap'),
          stat('target', p.angle_right + ' of ' + p.angle_probes, 'right after a gap, from other angles')),
        h('h2', null, 'Mistakes'),
        h('div', { class: 'grid g4', style: 'margin-bottom:16px' },
          stat('users', m.learners, 'learners'),
          stat('flag', m.open, 'open'),
          stat('check', m.fixed, 'fixed'),
          stat('flame', m.locked + ' · ' + pct(m.locked, m.fixed), 'locked in, of fixed')),
        h('p', { class: 'small muted' }, 'Locked in = right again on another day with a different question of that kind. Opened again after being fixed: ' + m.reopened + ' (' + pct(m.reopened, m.fixed) + ' of fixed).'),
        (e.topics && e.topics.length) ? h('div', { class: 'card', style: 'margin:16px 0' }, h('h2', { style: 'margin:0 0 8px' }, 'Where the gaps are'),
          h('ul', { class: 'clean' }, e.topics.map(function (t) { return h('li', { class: 'lvrow' }, h('span', null, t.label), h('span', { class: 'small muted nowrap' }, plural(t.gaps, 'gap', 'gaps') + ' in ' + t.probes + ' asked again')); }))) : null,
        h('div', { class: 'card', style: 'margin-top:16px' }, h('h2', { style: 'margin:0 0 8px' }, 'The sounds'),
          h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' }, sounds.map(function (x) { return h('button', { type: 'button', class: 'btn ghost small', onclick: function () { Sound.preview(x[0]); } }, x[1]); })),
          h('p', { class: 'small muted', style: 'margin:10px 0 0' }, 'Learners hear them only with sound on (Profile).'))));
    }).catch(fail);
  }

  // ───────── teacher: reported tasks ─────────
  var REPORT_FILTERS = [['open', 'Open'], ['fixed', 'Fixed'], ['dismissed', 'Not a problem'], ['all', 'All']];

  /** The task as the teacher needs to judge it: text, key, wrong options. */
  function promptNodes(q) { // instruction on one line, the sample sentence below in italics (as learners see it)
    var lines = String(q || '').split('\n'), last = lines.pop(), pre = lines.map(function (l) { return h('div', { class: 'q-dialog' }, l); });   // a mini dialogue first
    var m = PROMPT_SPLIT.exec(last || '');
    return pre.concat(m ? [h('span', null, UI.rich(UI.markForms(m[1])), ':'), h('br'), h('em', null, m[2])] : [last || '']);
  }

  function taskHead(t) {
    return h('div', null,
      h('div', { class: 'meta', style: 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px' },
        h('span', { class: 'pill dark' }, t.skill || '?'), t.level ? levelPill(t.level) : null, t.kind ? h('span', { class: 'pill' }, t.kind) : null, h('code', { class: 'taskid' }, t.id)),
      h('div', { style: 'font-weight:600;color:var(--text);margin-bottom:6px' }, promptNodes(t.q)),
      t.key ? h('div', { class: 'small muted' }, h('b', null, t.options ? 'Correct: ' : 'Accepted: '), t.key) : null,
      t.options ? h('div', { class: 'small muted' }, h('b', null, 'Wrong options: '), t.options.join('  |  ')) : null,
      t.why ? h('div', { class: 'small muted' }, h('b', null, 'Shown to learner: '), UI.rich(t.why)) : null,
      t.why_lv ? h('div', { class: 'small muted' }, h('b', null, 'Latvian: '), UI.rich(t.why_lv)) : null);
  }

  /** Who pressed report (teacher, 29 November): the learner's name, linked to their page; "guest" for a guest. */
  function reporterNodes(x) {
    if (!x.nickname) return h('span', { class: 'muted' }, x.who === 'guest' ? 'guest' : 'deleted learner');
    return h('span', null, x.user_id ? h('a', { href: '#/teacher/student/' + x.user_id }, h('b', null, x.nickname)) : h('b', null, x.nickname),
      x.full_name ? h('span', { class: 'muted' }, ' (' + x.full_name + ')') : null,
      x.who === 'guest' ? h('span', { class: 'pill', style: 'margin-left:6px' }, 'guest') : null);
  }

  function reportCard(g) {
    var st = g.status;
    function setStatus(status) {
      api('teacher/report-status', { item_id: g.task.id, status: status }).then(function (x) { state.user.reports_open = x.open; viewReports(); }).catch(function (e) { UI.toast(e.message); });
    }
    var det = h('details', { class: 'rep-list' }, h('summary', null, g.count + (g.count === 1 ? ' report' : ' reports') + (g.likes ? ' · 👍 ' + g.likes : '')),
      h('ul', null, g.reports.map(function (x) {
        return h('li', null, reporterNodes(x), ' · ', UI.fmtAgo(x.at),
          x.answer ? h('div', { class: 'small' }, 'Answered: “', x.answer, '” ', x.correct === 1 ? '(marked right)' : '(marked wrong)') : h('div', { class: 'small muted' }, 'Reported before answering (placement test), no answer given after.'),
          x.comment ? h('div', { class: 'small' }, '“', x.comment, '”') : null);
      })));
    var label = { 'new': 'New', seen: 'Seen', fixed: 'Fixed', dismissed: 'Not a problem' }[st] || st;
    return h('div', { class: 'card rep' },
      h('div', { class: 'row between', style: 'align-items:flex-start;flex-wrap:nowrap' }, taskHead(g.task), h('span', { class: 'pill ' + (st === 'new' ? 'pink' : (st === 'fixed' ? 'good' : '')), style: 'flex:none' }, label)),
      h('div', { class: 'small', style: 'margin-top:8px' }, h('b', null, 'Reported by: '),
        g.reports.map(function (x, i) { return [i ? ', ' : null, reporterNodes(x)]; })),
      det,
      g.corrected ? h('div', { class: 'rep-now' }, h('div', { class: 'small', style: 'margin-bottom:6px' }, h('b', null, 'Already corrected. '),
          g.corrected.same ? 'The task above is the corrected version. Press Mark fixed.' : 'The new version below is live. Press Mark fixed.'),
        g.corrected.same ? null : taskHead(g.corrected)) : null,
      (st === 'new' || st === 'seen') && !g.corrected ? h('div', { class: 'small muted', style: 'margin-top:8px' }, 'Paused: not shown to learners until you decide.') : null,
      h('div', { class: 'row', style: 'margin-top:12px' },
        (st === 'fixed' || st === 'dismissed')
          ? h('button', { class: 'btn ghost small', onclick: function () { setStatus('new'); } }, 'Reopen')
          : [h('button', { class: 'btn small', title: 'The task has been corrected (by you or in a new upload). It goes back to learners.', onclick: function () { setStatus('fixed'); } }, 'Mark fixed'),
             h('button', { class: 'btn ghost small', title: 'The task is right as it is. It goes back to learners unchanged.', onclick: function () { setStatus('dismissed'); } }, 'Not a problem'),
             st === 'new' ? h('button', { class: 'linkbtn small', title: 'You have read it and will decide later. The task stays paused.', onclick: function () { setStatus('seen'); } }, 'Mark as seen') : null]));
  }

  function viewReports() {
    var filter = state.repFilter || 'open';
    api('teacher/reports', undefined, { status: filter }).then(function (r) {
      state.user.reports_open = r.open; renderChrome('#/reports');
      var seg = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Show' }, REPORT_FILTERS.map(function (f) {
        return h('label', null, h('input', { type: 'radio', name: 'rf', value: f[0], checked: f[0] === filter, onchange: function () { state.repFilter = f[0]; viewReports(); } }), h('span', null, f[1]));
      }));
      // one block of plain text with every report on this tab, to paste into a chat with Claude (teacher, 28 October)
      var copyBtn = h('button', { type: 'button', class: 'btn small', disabled: !r.groups.length, onclick: function () {
        var txt = r.groups.map(function (g, i) {
          var t = g.task;
          return [(i + 1) + '. ' + t.id + ' · ' + (t.skill || '') + ' · ' + (t.level || '') + ' · ' + (t.kind || ''), 'Task: ' + (t.q || ''),
            t.key ? (t.options ? 'Correct: ' : 'Accepted: ') + t.key : null, t.options ? 'Wrong options: ' + t.options.join(' | ') : null,
            g.reports.map(function (x) { return '- ' + (x.answer ? 'Answered "' + x.answer + '" ' + (x.correct === 1 ? '(marked right)' : '(marked wrong)') : 'Reported before answering, no answer') + (x.comment ? ' Comment: "' + x.comment + '"' : ''); }).join('\n')].filter(Boolean).join('\n');
        }).join('\n\n');
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { UI.toast('Copied ' + plural(r.groups.length, 'report', 'reports') + '. Paste it into the chat.'); })
          .catch(function () { var ta = h('textarea', { style: 'width:100%;height:240px' }); ta.value = txt; UI.modal(h('div', null, h('h2', null, 'Copy this text'), ta)); ta.select(); });
      } }, 'Copy for Claude');
      var list = r.groups.length ? r.groups.map(reportCard)
        : [h('div', { class: 'card empty' }, 'Nothing here.')];
      var hard = r.hard.length ? [h('h2', { style: 'margin:28px 0 6px' }, 'Often answered wrongly'),
        h('p', { class: 'small muted' }, '70% or more wrong, at least 8 answers.'),
        r.hard.map(function (x) { return h('div', { class: 'card pad-s rep' }, taskHead(x.task), h('div', { class: 'small muted' }, x.pct + '% wrong · ' + x.n + ' answers')); })] : [];
      var liked = (r.liked || []).length ? [h('h2', { style: 'margin:28px 0 6px' }, 'Liked questions'),
        h('p', { class: 'small muted' }, 'Thumbs up from learners, most first.'),
        r.liked.map(function (x) { return h('div', { class: 'card pad-s rep' }, taskHead(x.task), h('div', { class: 'small muted' }, '👍 ' + x.n)); })] : [];
      show(h('div', null,
        h('div', { class: 'row between', style: 'margin-bottom:14px' }, h('div', null, h('div', { class: 'label' }, 'Teacher'), h('h1', { style: 'margin:0' }, 'Reported questions')),
          h('span', { class: 'row', style: 'gap:8px' }, copyBtn, h('a', { class: 'btn ghost small', href: 'api.php?r=teacher/reports-export' }, 'Download CSV'))),
        h('p', { class: 'small muted', style: 'margin:0 0 12px' }, h('b', null, 'Mark fixed'), ': the task is corrected · ', h('b', null, 'Not a problem'), ': the task is right · ', h('b', null, 'Mark as seen'), ': decide later (the task stays paused).'),
        h('div', { style: 'margin-bottom:16px' }, seg), list, hard, liked));
    }).catch(fail);
  }

  // ───────── teacher: add tasks from a spreadsheet ─────────
  var TASK_TABS = [['draft', 'Drafts'], ['approved', 'Approved'], ['retired', 'Retired']];

  /** All prepared draft files at once: check, then add (they arrive as drafts; "Approve all" on the Drafts tab publishes them). */
  function preparedCard() {
    var out = h('div');
    var check = h('button', { class: 'btn small', type: 'button' }, 'Check prepared questions');
    function sum(r) { return [r.ok + ' new', r.updated ? r.updated + ' updated' : null, r.same ? r.same + ' already there' : null, r.retired ? r.retired + (r.retired === 1 ? ' older version' : ' older versions') + (r.saved ? ' retired' : ' to retire') : null, r.bad ? r.bad + ' with problems' : null].filter(Boolean).join(' · '); }
    check.addEventListener('click', function () {
      check.disabled = true; check.textContent = 'Checking…';
      api('teacher/items-import-prepared', {}).then(function (r) {
        check.disabled = false; check.textContent = 'Check prepared questions';
        var add = (r.ok || r.updated || r.retired) ? h('button', { class: 'btn', type: 'button', onclick: function (e) {
          e.target.disabled = true; e.target.textContent = 'Adding…';
          api('teacher/items-import-prepared', { confirm: true }).then(function (x) { UI.toast(sum(x)); state.taskTab = 'draft'; viewTasks(); })
            .catch(function (er) { e.target.disabled = false; UI.toast(er.message); });
        } }, (r.ok || r.updated) ? 'Add all (' + (r.ok + r.updated) + ')' : 'Retire older versions (' + r.retired + ')') : h('p', { class: 'small muted' }, 'Everything is already added.');
        out.replaceChildren(h('p', null, h('b', null, sum(r))),
          h('details', null, h('summary', { class: 'small' }, r.files.length + ' files'), h('ul', { class: 'small' }, r.files.map(function (f) {
            return h('li', null, f.file + ': ' + sum(f), f.problems.length ? h('div', { class: 'err small' }, f.problems.join(' ')) : null);
          }))), h('div', { class: 'row', style: 'margin-top:10px' }, add));
      }).catch(function (e) { check.disabled = false; check.textContent = 'Check prepared questions'; UI.toast(e.message); });
    });
    return h('div', { class: 'card', style: 'margin-bottom:16px' }, h('h2', { style: 'margin:0 0 6px' }, 'Prepared questions'),
      h('p', { class: 'small muted', style: 'margin:0 0 10px' }, 'All question files that come with the app, in one go. New ones arrive as drafts; corrected ones are updated where they are.'), check, out);
  }

  function viewTasks() {
    api('teacher/items').then(function (r) {
      var tab = state.taskTab || (r.items.draft.length ? 'draft' : 'approved');
      var result = h('div');
      var file = h('input', { type: 'file', accept: '.csv,text/csv,text/plain', 'aria-label': 'Choose a CSV file' });

      function setStatus(ids, status) {
        api('teacher/items-status', { ids: ids, status: status }).then(function () { viewTasks(); }).catch(function (e) { UI.toast(e.message); });
      }

      function showCheck(csv, res) {
        var bad = res.rows.filter(function (x) { return !x.ok; }), warned = res.rows.filter(function (x) { return x.ok && x.warnings.length; });
        var upd = res.updated || 0, same = res.same || 0;
        var add = (res.ok || upd) ? h('button', { class: 'btn', type: 'button', onclick: function (e) {
          e.target.disabled = true;
          api('teacher/items-import', { csv: csv, confirm: true }).then(function (x) { UI.toast((x.ok ? x.ok + ' added as drafts' : '') + (x.ok && x.updated ? ', ' : '') + (x.updated ? x.updated + ' updated' : '')); state.taskTab = 'draft'; viewTasks(); })
            .catch(function (er) { e.target.disabled = false; UI.toast(er.message); });
        } }, (res.ok ? 'Add ' + res.ok + (res.ok === 1 ? ' question' : ' questions') + ' as drafts' : '') + (res.ok && upd ? ' and ' : '') + (upd ? (res.ok ? 'update ' : 'Update ') + upd : '')) : null;
        result.replaceChildren(h('div', { class: 'card', style: 'margin-bottom:16px' },
          h('h2', { style: 'margin:0 0 8px' }, [res.ok + ' new', upd ? upd + ' updated' : null, same ? same + ' already there' : null, res.bad ? res.bad + ' with problems' : null].filter(Boolean).join(' · ')),
          bad.length ? h('ul', { class: 'rep-list-plain' }, bad.map(function (x) { return h('li', { style: 'margin-bottom:8px' }, h('b', null, 'Row ' + x.line + ': '), (x.q || '').slice(0, 70), h('div', { class: 'err small', style: 'margin:2px 0 0' }, x.errors.join(' '))); })) : null,
          warned.length ? h('ul', { class: 'rep-list-plain' }, warned.map(function (x) { return h('li', { class: 'small muted', style: 'margin-bottom:6px' }, h('b', null, 'Row ' + x.line + ': '), x.warnings.join(' ')); })) : null,
          h('div', { class: 'row', style: 'margin-top:12px' }, add)));
      }

      file.addEventListener('change', function () {
        var f = file.files && file.files[0]; if (!f) return;
        var fr = new FileReader();
        fr.onload = function () {
          var csv = String(fr.result || '');
          api('teacher/items-import', { csv: csv }).then(function (res) { showCheck(csv, res); })
            .catch(function (e) { result.replaceChildren(h('div', { class: 'card err', role: 'alert' }, e.message)); });
        };
        fr.readAsText(f, 'UTF-8');
      });

      var seg = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Show' }, TASK_TABS.map(function (t) {
        return h('label', null, h('input', { type: 'radio', name: 'tt', value: t[0], checked: t[0] === tab, onchange: function () { state.taskTab = t[0]; viewTasks(); } }), h('span', null, t[1] + ' (' + r.items[t[0]].length + ')'));
      }));
      var list = r.items[tab].map(function (x) {
        var acts = tab === 'draft' ? [h('button', { class: 'btn small', onclick: function () { setStatus([x.id], 'approved'); } }, 'Approve'), h('button', { class: 'btn ghost small', onclick: function () { setStatus([x.id], 'retired'); } }, 'Retire')]
          : tab === 'approved' ? [h('button', { class: 'btn ghost small', onclick: function () { setStatus([x.id], 'draft'); } }, 'Back to draft'), h('button', { class: 'btn ghost small', onclick: function () { setStatus([x.id], 'retired'); } }, 'Retire')]
          : [h('button', { class: 'btn ghost small', onclick: function () { setStatus([x.id], 'draft'); } }, 'Back to draft')];
        return h('div', { class: 'card rep' }, taskHead({ id: x.id, skill: x.skill, level: x.level, kind: x.kind, q: x.q, key: x.key, options: x.options }), h('div', { class: 'row', style: 'margin-top:10px' }, acts));
      });
      var bulk = (tab === 'draft' && r.items.draft.length > 1) ? h('button', { class: 'btn small', style: 'margin-left:12px', onclick: function () { setStatus(r.items.draft.map(function (x) { return x.id; }), 'approved'); } }, 'Approve all ' + r.items.draft.length) : null;
      show(h('div', null,
        h('div', { class: 'row between', style: 'margin-bottom:14px' }, h('div', null, h('div', { class: 'label' }, 'Teacher'), h('h1', { style: 'margin:0' }, 'Questions')),
          h('a', { class: 'btn ghost small', href: 'api.php?r=teacher/items-template' }, 'Download template')),
        preparedCard(),
        h('div', { class: 'card', style: 'margin-bottom:16px' }, h('h2', { style: 'margin:0 0 10px' }, 'Add questions from a CSV file'), file,
          h('details', { style: 'margin-top:12px' }, h('summary', { class: 'small' }, 'Topic names'), h('ul', { class: 'small', style: 'columns:2;margin:8px 0 0' }, r.topics.map(function (t) { return h('li', null, t); })))),
        result,
        h('div', { style: 'margin:8px 0 14px' }, seg, bulk),
        list.length ? list : h('div', { class: 'card empty' }, 'Nothing here.')));
    }).catch(fail);
  }

  // ───────── test version notice ─────────
  /** Top left (teacher, 15 December): the main website's logo with a small ↗, so it is clear it leaves the app. No second "English Fever",
   *  no "Test version" pill. The app's own home is the Home tab. Without a website address the logo leads to Home. */
  function siteLogo(teacher) {
    var url = state.user.guest ? ((state.config && state.config.site_url) || dashboardUrl()) : dashboardUrl();
    // the logo files are copies in assets/ (the WordPress file by its address showed as a broken image, 15 December): dark logo on the
    // light theme, gold logo on the dark theme; if a file is missing, the words "English Fever" take its place, never a broken icon
    var fall = function (e) { var a = e.target.parentNode; if (a && !a.querySelector('.site-name')) { a.querySelectorAll('img').forEach(function (i) { i.remove(); }); a.insertBefore(h('span', { class: 'site-name' }, 'English Fever'), a.firstChild); } };
    var img = [h('img', { class: 'site-logo logo-on-light', src: (state.config && state.config.site_logo) || 'assets/site-logo-dark.png', alt: 'English Fever', width: '207', height: '50', onerror: fall }),
      h('img', { class: 'site-logo logo-on-dark', src: 'assets/site-logo-gold.png', alt: '', width: '206', height: '50', onerror: fall })];
    if (!url) return h('a', { class: 'brand brand-logo', href: teacher ? '#/teacher' : '#/home' }, img);
    return h('a', { class: 'brand brand-logo', href: url, target: '_blank', rel: 'noopener', title: state.user.guest ? 'englishfever.com (opens in a new tab)' : 'My dashboard on englishfever.com (opens in a new tab)' },
      img, h('span', { class: 'site-arrow', 'aria-hidden': 'true' }, '↗'));
  }
  function betaPill() { return h('span', { class: 'betapill', title: 'This is a test version: the questions are still being checked' }, h('span', { class: 'long' }, 'Test version'), h('span', { class: 'short' }, 'Test')); }
  // ───────── placement ─────────
  function viewPlacementIntro() {
    var sizes = [[12, 'Quick', 'about 5 minutes'], [24, 'Medium', 'about 10 minutes'], [40, 'Full', 'about 18 minutes']];
    var size = 24;
    var go = h('button', { class: 'btn', id: 'go' }, 'Start the test');
    var seg = h('div', { class: 'sizes', role: 'radiogroup', 'aria-label': 'Test length' }, sizes.map(function (z) {
      return h('label', { class: 'size' }, h('input', { type: 'radio', name: 'sz', value: String(z[0]), checked: z[0] === size, onchange: function () { size = z[0]; } }),
        h('span', null, h('b', null, z[1]), h('span', { class: 'muted' }, z[0] + ' questions'), h('span', { class: 'small muted' }, z[2])));
    }));
    show(h('div', { class: 'sess' }, h('div', { class: 'card' },
      h('div', { class: 'label' }, 'Placement test'), h('h1', null, 'Find your starting point'),
      h('p', null, 'The questions adapt to your answers.'), seg,
      h('div', { class: 'row', style: 'margin-top:16px' }, go, h('a', { class: 'btn ghost', href: '#/home' }, 'Not now')))));
    go.addEventListener('click', function () {
      this.disabled = true; this.setAttribute('aria-busy', 'true'); this.textContent = 'Starting…';   // the server can take a moment: say so
      api('session/start', { mode: 'placement', length: size, source: 'placement' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; }).catch(fail);
    });
  }

  // ───────── practice picker ─────────
  /** The Practice tab (target icon) = the learner's own progress on one screen (teacher, 16 December): This week with the reminder,
   *  My level (with the level test offered to those who never took it or took it long ago), My progress (the practices done)
   *  and My learning path (the next 3 steps, See more = up to 10 further). Topics are chosen on Grammar rules now. */
  function viewPractice() {
    if (state.user.role === 'teacher' || state.prefill) return viewPracticePicker();
    if (!state.dash) return refreshDash().then(viewPractice).catch(fail);
    var d = state.dash, started = d.totals && d.totals.answers > 0;
    var out = [h('div', { class: 'hello' }, h('div', null, h('div', { class: 'label' }, 'You'), h('h1', { style: 'margin:0' }, 'My progress')))];
    if (!started) {   // nothing answered yet: no empty charts, only where to begin
      out.push(h('div', { class: 'card' }, h('h2', { style: 'margin:0 0 6px' }, 'Your progress shows here'),
        h('p', { class: 'muted', style: 'margin:0 0 14px' }, 'After your first practice you will see your week, your level and your next steps.'),
        h('div', { class: 'row', style: 'gap:14px;align-items:center' }, h('a', { class: 'btn', href: '#/home' }, 'Start practice', icon('arrow')),
          h('a', { class: 'linkbtn', href: '#/placement' }, 'or find my level'))));
      var gb0 = state.user.guest ? guestBanner() : null; if (gb0) out.push(gb0);
      show(h('div', { class: 'sess progress-page' }, out)); return;
    }
    var tw = thisWeekCard(d); if (tw) out.push(tw);
    // My level, with the test offered when it was never taken, is from an older test version, or is due again
    var rep = d.placement && d.placement.report, pst = d.placement_status || {};
    var ls = levelScale(learnerLevel(d), rep), invite = null;
    if (!pst.has) invite = ['Check your level', 'Find your exact level. About 10 minutes.', 'Take the level test'];
    else if (pst.old || pst.can_retake) invite = ['Check your level again', pst.old ? 'The level test is more accurate now. About 10 minutes, new questions.' : 'Your last test was on ' + new Date(pst.at * 1000).toLocaleDateString() + '. See how far you have come.', 'Take the test'];
    out.push(h('div', { class: 'card pad-s', style: 'margin:16px 0' }, ls,
      invite ? h('div', { class: 'lvl-invite' }, h('div', null, h('b', null, invite[0]), h('div', { class: 'small muted' }, invite[1])),
        h('a', { class: 'btn small', href: '#/placement', onclick: function () { track('retake', 'progress'); } }, invite[2])) : null));
    out.push(recentCard(d, true));
    out.push(pathCard(true));
    var gb = state.user.guest ? guestBanner() : null; if (gb) out.push(gb);
    var ic = installCard(false); if (ic) out.push(ic);
    show(h('div', { class: 'sess progress-page' }, out));
  }
  function viewPracticePicker() {
    if (!state.dash) { var pf = state.prefill; return refreshDash().then(function () { state.prefill = pf; viewPracticePicker(); }).catch(fail); }
    var d = state.dash;
    var pre = state.prefill; state.prefill = null;
    var FULL = state.meta.full_levels, COUNT = state.meta.level_counts, SKC = state.meta.skill_counts || {};
    var LEVEL_NAMES = { A1: 'Elementary', A2: 'Pre-intermediate', B1: 'Intermediate', B2: 'Upper-intermediate', C1: 'Advanced', C2: 'Proficient' };
    function full(l) { return String(l || '').slice(0, 2); }
    // the level the learner gave counts until the answers say more (teacher's tester, 3 December: B1 chosen, Topics showed A2 after 10 answers)
    var sl = state.user && state.user.self_level, ln = d.level_now;
    var own = /^(A2|B1|B2|C1)$/.test(sl || '') && !(d.placement && d.placement.report) && (!ln || (ln.from === 'answers' && ln.n < 15)) ? sl : null;
    var guess = full(own || learnerLevel(d) || 'A2.1');   // My level (from the answers; the level test only as the start), so an old test that was too high does not decide (16 November)
    var levels = {}; levels[(pre && pre.level) ? full(pre.level) : (COUNT[guess] ? guess : 'A2')] = true;
    var selected = {};
    (pre ? pre.skills : []).forEach(function (s) { selected[s] = true; });
    var length = 10;
    var startBtn = h('button', { class: 'btn', type: 'button' }, 'Start');
    var err = h('div');
    var holder = h('div');

    function chosenLevels() { return FULL.filter(function (l) { return levels[l]; }); }
    function countAt(s) { return chosenLevels().reduce(function (n, l) { return n + ((SKC[s.id] || {})[l] || 0); }, 0); }
    function countAll(s) { return FULL.reduce(function (n, l) { return n + ((SKC[s.id] || {})[l] || 0); }, 0); }
    function shortLabel(s) { return s.label.replace(/\s*[(:].*$/, ''); }

    var openMap = {};   // areas start closed, except the ones with chosen topics
    function group(area) {
      // the New group shows new topics at every level (a C1 topic was hidden at the learner's B2; teacher, 4 November)
      var list = state.meta.skills.filter(function (s) { return area.id === '_new' ? (isNewTopic(s.id) && countAt(s) > 0) : (inArea(s, area.id) && countAt(s) > 0); }).sort(area.id === '_new' ? byNewest : byCard);
      if (!list.length) return null;
      var n = list.filter(function (s) { return selected[s.id]; }).length;
      var det = h('details', { class: 'picker-group', open: (area.id in openMap) ? openMap[area.id] : (n > 0 || area.id === '_new') },
        h('summary', null, h('span', { class: 'h3' }, area.label), h('span', { class: 'pill', style: 'margin-left:8px;' + (n ? '' : 'display:none') }, n + ' chosen')),
        h('div', { class: 'chipsel tilesel tilegrid', role: 'group', 'aria-label': area.label }, list.map(topicChoice)));
      det.addEventListener('toggle', function () { openMap[area.id] = det.open; });
      return det;
    }
    function topicChoice(s) {   // a topic tile that is ticked to practise it
          var inp = h('input', { type: 'checkbox', value: s.id, checked: !!selected[s.id], onchange: function () {
            selected[s.id] = inp.checked;
            if (inp.checked && countAt(s) === 0) {   // a new topic outside the chosen levels: choose its levels too
              FULL.forEach(function (l) { if ((SKC[s.id] || {})[l]) levels[l] = true; });
            }
            redrawLater();
          } });
          var rule = h('button', { type: 'button', class: 'ttile-rule', 'aria-label': 'Rule: ' + s.label, title: 'Rule', onclick: function (e) { e.preventDefault(); e.stopPropagation(); rulesModal(s.id); } }, '?');   // a quick look at the rule before practising
          // the badge says the level that will be practised: a B1 card topic with A2.2 tasks shows A2 when A2 is chosen (teacher's report, 27 November)
          var at = chosenLevels().filter(function (l) { return (SKC[s.id] || {})[l]; });
          var badge = at.length && at.indexOf(cardLevel(s)) < 0 ? at[0] : null;
          return h('label', null, inp, topicTile(s, null, badge), h('span', { class: 'ttile-check', 'aria-hidden': 'true' }, icon('check')), rule);
    }
    function newPointsGroup() {   // the New group: one tile per new grammar point; a tile opens its card, whose button starts that point
      var all = state.meta.new_points || [];
      // only the points of the chosen level (A2 / B1 / B2; a point's levels are A2.1, A2.2 …), closed until opened (teacher, 16 November)
      var ch = chosenLevels();
      var here = all.filter(function (p) { return (p.levels || []).some(function (l) { return ch.indexOf(full(l)) >= 0; }); });
      var topics = state.meta.skills.filter(function (s) { return isNewTopic(s.id) && countAt(s) > 0; }).sort(byNewest);   // new topics only at the chosen level: C1 topics only when C1 is chosen (teacher, 23 November)
      if (!here.length && !topics.length) return null;
      var det = h('details', { class: 'picker-group', open: ('_new' in openMap) ? openMap._new : false },
        h('summary', null, h('span', { class: 'h3' }, 'New'), h('span', { class: 'pill', style: 'margin-left:8px' }, String(here.length + topics.length))),
        topics.length ? h('div', { class: 'chipsel tilesel tilegrid', role: 'group', 'aria-label': 'New topics' }, topics.map(topicChoice)) : null,
        here.length ? h('div', { class: 'tilegrid' }, here.map(function (p) {
          return h('button', { type: 'button', class: 'ttile-btn', onclick: function () { pointModal(p); } }, pointTile(p, all.indexOf(p)));
        })) : null);
      det.addEventListener('toggle', function () { openMap._new = det.open; });
      return det;
    }
    // Topic search (teacher, 10 December): words from the topic name (English), every level, ticked like any topic tile
    var query = '';
    function fold(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9' -]+/g, ' '); }
    function matches(text, words) {
      var hay = ' ' + fold(text).replace(/\s+/g, ' ');
      return words.every(function (w) { return hay.indexOf(' ' + w) >= 0 || (w.length > 3 && hay.indexOf(w) >= 0); });
    }
    function searchResults() {
      var words = fold(query).split(/\s+/).filter(Boolean).map(function (w) { return w.length > 5 ? w.replace(/(ing|ed|es|s)$/, '') : w; });   // reported finds Reporting verbs too
      var all = state.meta.skills.filter(function (sk) { return countAll(sk) > 0; });
      // the topic's own name first; the name of its group (Nouns and articles) only when no topic name matches
      var list = all.filter(function (sk) { return matches([sk.label].concat((skillById(sk.id) || sk).aka || []).join(' '), words); });
      if (!list.length) list = all.filter(function (sk) { return matches((state.meta.areas.filter(function (a) { return a.id === sk.area; })[0] || {}).label || '', words); });
      list.sort(byCard);
      return h('div', { class: 'picker-group' }, h('h3', { style: 'margin:0 0 10px' }, list.length ? 'Topics found: ' + list.length : 'No topic found'),
        list.length ? h('div', { class: 'chipsel tilesel tilegrid', role: 'group', 'aria-label': 'Topics found' }, list.map(topicChoice))
          : h('p', { class: 'small muted', style: 'margin:0' }, 'Try one word, e.g. passive, conditional, article.'));
    }
    var search = h('input', { type: 'search', class: 'topic-search', 'aria-label': 'Find a topic', autocomplete: 'off', spellcheck: 'false',
      oninput: function () { query = search.value.trim(); redraw(); },
      onchange: function () { if (query) track('topic_search', query.slice(0, 40)); } });
    var timer = null;
    function redrawLater() { clearTimeout(timer); timer = setTimeout(redraw, 0); }
    function redraw() {
      // topics that have no questions at the chosen levels disappear (and are unticked)
      state.meta.skills.forEach(function (s) { if (selected[s.id] && countAt(s) === 0) delete selected[s.id]; });
      var ids = Object.keys(selected).filter(function (k) { return selected[k]; });
      startBtn.replaceChildren('Start');
      startBtn.disabled = chosenLevels().length === 0;
      var levelRow = h('div', { class: 'seg lvseg', role: 'group', 'aria-label': 'Level' }, FULL.filter(function (l) { return (COUNT[l] || 0) > 0; }).map(function (l) {   // only the levels that have questions (A2 to C1 now)
        var has = (COUNT[l] || 0) > 0;
        var inp = h('input', { type: 'checkbox', value: l, checked: !!levels[l], disabled: !has, onchange: function () { levels[l] = inp.checked; redraw(); } });
        return h('label', { class: has ? '' : 'off', title: has ? LEVEL_NAMES[l] : LEVEL_NAMES[l] + ': coming soon' }, inp, h('span', null, lvTop(l)));
      }));
      var topics = query ? searchResults() : h('div', { class: 'picker-group' }, h('div', null, [newPointsGroup()].concat(state.meta.areas.map(group))));
      // one row on top: the level and a dropdown with the number of questions (10 by default; 5, 15, 20), no word "Questions" (teacher, 10 December)
      var lenDrop = h('select', { class: 'ptop-len', 'aria-label': 'Number of questions', title: 'Number of questions', onchange: function (e) { length = +e.target.value; drawBar(); } },
        [5, 10, 15, 20].map(function (k) { return h('option', { value: String(k), selected: k === length }, String(k)); }));
      holder.replaceChildren(h('div', { class: 'picker-group ptop' }, levelRow, lenDrop), topics);
      drawBar();
    }
    // Start in a bar that stays at the bottom of the screen, with what is chosen (teacher, 10 December)
    var bar = h('div', { class: 'pbar' });
    function drawBar() {
      var n = Object.keys(selected).filter(function (k) { return selected[k]; }).length;
      var what = h('div', { class: 'pbar-what' }, h('b', null, n ? n + (n === 1 ? ' topic' : ' topics') : 'Mixed practice'),
        h('span', { class: 'small muted' }, chosenLevels().map(lvTop).join(', ') + ' · ' + length + ' questions'));
      bar.replaceChildren(what, startBtn);
    }
    startBtn.addEventListener('click', function () {
      startBtn.disabled = true; startBtn.setAttribute('aria-busy', 'true'); startBtn.textContent = 'Starting…';
      var ids = Object.keys(selected).filter(function (k) { return selected[k]; });
      api('session/start', { mode: 'practice', skills: ids, levels: chosenLevels(), length: length, source: 'practice_page' }).then(function (r) {
        state.sess = newSess(r.session, r.item); location.hash = '#/session';
      }).catch(function (e) { startBtn.disabled = false; startBtn.removeAttribute('aria-busy'); redraw(); err.replaceChildren(h('div', { class: 'err', role: 'alert' }, e.message)); });
    });
    redraw();
    var learner = state.user.role !== 'teacher', started = d.totals && d.totals.answers > 0;
    var above = learner && started ? homeCardsAbove(d) : [], below = learner && started ? homeCardsBelow(d) : [];
    show(h('div', { class: 'sess' }, above, h('div', { class: 'card' },
      // title, topic search, Surprise me in one row (teacher, 10 December)
      h('div', { class: 'row practice-head' }, h('h1', { style: 'margin:0' }, 'Practice'), h('div', { class: 'search-wrap' }, icon('search'), search), surpriseButton('btn small fn-surprise')),
      holder, err, bar), below));
  }
  /** What was on Home until 15 December comes to Practice as it was (teacher, stage 2): above the topics what starts a practice,
   *  below them the learner's level, the tip, the install card, This week and the earlier practices. */
  function homeCardsAbove(d) {
    var out = [], rep = d.placement && d.placement.report;
    var dn = pathDoneNote(); if (dn) out.push(dn);
    var pst = d.placement_status;
    if (pst && pst.has && pst.old) out.push(h('div', { class: 'card pad-s row between', style: 'margin-bottom:16px' },
      h('div', null, h('b', { style: 'color:var(--text)' }, 'Check your level again'),
        h('div', { class: 'small muted' }, 'The level test is more accurate now. About 10 minutes, new questions.')),
      h('a', { class: 'btn small', href: '#/placement', onclick: function () { track('retake', 'practice'); } }, 'Take the test')));
    var cb = d.comeback || { open: 0, fixed: 0 };
    if (cb.open > 0 || cb.review > 0) {
      var n = Math.min(10, cb.open + (cb.review || 0));
      out.push(h('div', { class: 'card pad-s fn-chance sc-home', style: 'margin-bottom:16px' },
        h('div', { class: 'row', style: 'flex-wrap:nowrap;gap:14px' },
          h('div', { class: 'sc-n', 'aria-hidden': 'true' }, String(cb.open || cb.review)),
          h('div', { style: 'flex:1' }, h('b', { style: 'color:var(--text)' }, 'Second Chance'),
            h('div', { class: 'small muted' }, (cb.open ? plural(cb.open, 'mistake', 'mistakes') + ' to fix' : plural(cb.review, 'earlier mistake', 'earlier mistakes') + ' to check again') + ' · ' + chanceLength(n))),
          comebackButton('btn small fn-chance', 'Start'))));
    }
    out.push(pathCard());
    return out;
  }
  function homeCardsBelow(d) {
    var out = [], rep = d.placement && d.placement.report;
    var ls = levelScale(learnerLevel(d), rep); if (ls) out.push(h('div', { class: 'card pad-s', style: 'margin:16px 0' }, ls));
    var tip = h('div');
    api('advent').then(function (a) { if (a && a.tip && !(a.advent && a.advent.today)) tip.replaceChildren(tipCard(a.tip)); }).catch(function () {});
    out.push(tip);
    var gb = state.user.guest ? guestBanner() : null; if (gb) out.push(gb);
    var ic = installCard(false); if (ic) out.push(ic);
    var tw = thisWeekCard(d); if (tw) out.push(tw);
    out.push(recentCard(d, true));
    return out;
  }

  // ───────── session ─────────
  // A blank grows with what is typed, so a long answer such as "has been being repaired" is always fully visible.
  var measure = document.createElement('canvas').getContext('2d');
  function fitBlank(inp) {
    var cs = getComputedStyle(inp), fs = parseFloat(cs.fontSize) || 16;
    measure.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    var pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
    inp.style.width = Math.ceil(Math.max(9.5 * fs, measure.measureText(inp.value).width + pad + 14)) + 'px';
  }
  function growBox(ta) { ta.style.height = 'auto'; ta.style.height = Math.max(ta.scrollHeight, 110) + 'px'; }

  // The tasks answered so far in this session are kept so the learner can look back at them (read-only: an answer is
  // already recorded and decides the next task). They survive a reload in the same tab and are gone when the tab closes.
  function histKey(id) { return 'ef_hist_' + id; }
  function loadHistory(id) { try { var v = JSON.parse(sessionStorage.getItem(histKey(id)) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function saveHistory(S) { try { sessionStorage.setItem(histKey(S.session.id), JSON.stringify(S.history)); } catch (e) {} }
  function clearHistories() { try { Object.keys(sessionStorage).forEach(function (k) { if (k.indexOf('ef_hist_') === 0) sessionStorage.removeItem(k); }); } catch (e) {} }
  /** curN: number of the task this object stands for (0-based); it does not change when the answer comes back. */
  function newSess(session, item, history) { return { session: session, item: item, curN: session.n, startedAt: Date.now(), result: null, last: null, history: history || loadHistory(session.id) }; }

  /** rv: number of an earlier task to look back at (read-only); none = the current task. */
  function viewSession(rv) {
    var S = state.sess;
    if (!S) { return api('session/resume').then(function (r) { if (r.resume) { state.sess = newSess(r.resume.session, r.resume.item); viewSession(); } else location.hash = '#/home'; }).catch(fail); }
    var H = S.history || (S.history = []);
    var entry = function (n) { return H.filter(function (e) { return e.n === n; })[0] || null; };
    var rev = (rv === undefined || rv === null) ? null : entry(rv);   // an earlier task, looked at again
    if (rev) track('review');
    var reviewing = !!rev;
    var answeredNow = !reviewing && !!S.last && !!entry(S.curN);       // the current task, already answered, feedback still on screen
    if (answeredNow) rev = entry(S.curN);
    var at = rev ? rev.n : S.curN;                                   // number of the task on screen (0-based)
    var it = rev ? rev.item : S.item, ses = S.session;
    var answerGetter, canSubmit = function () { return false; };
    var submit = h('button', { class: 'btn checkbtn', disabled: true }, 'Check');
    var skipBtn = h('button', { type: 'button', class: 'btn ghost skipbtn' }, ses.mode === 'placement' ? "I don't know" : 'Skip');   // the level test too (teacher, 1 December)   // "I don't know": no guessing, no XP; the topic comes back in Second Chance (teacher, 27 October)
    var area = h('div');
    var qEl = h('div', { class: 'q' });
    var inputs = [];
    var chosen = null;
    var board = null; // a drag-and-drop board (word order, matching or word-bank gap)

    function ready() { submit.disabled = !canSubmit(); }

    // "Rewrite in the past: I have to get up early." -> the instruction, then the sample sentence on its own line in italics
    var SPLIT = PROMPT_SPLIT;
    var promptSplit = SPLIT.exec(it.q || '');
    if (!promptSplit && it.kind === 'gap') {   // every gap task has an instruction line, like the other task types
      var lead = /^((?:Use|Complete|Write|Put|Choose|Add)\b[^.?!_]*)[.]\s+(.*___.*)$/.exec(it.q || '');   // "Use the present simple. My sister ___ here." -> the first sentence is the instruction
      promptSplit = lead ? [it.q, lead[1], lead[2]] : [it.q, 'Complete the sentence', it.q];
    }
    var promptSample = promptSplit ? promptSplit[2] : (it.q || '');
    function setPrompt(el, text) { // plain prompt text, with the instruction split off when there is one
      // a mini dialogue (teacher, 14 November): every speaker on a new line, then the instruction on the last line
      var lines = String(text || '').split('\n');
      if (lines.length > 1) { text = lines.pop(); lines.forEach(function (l) { el.appendChild(h('div', { class: 'q-dialog' }, l)); }); }
      var m = SPLIT.exec(text || '');
      if (!m) { el.textContent = text; return; }
      el.appendChild(h('span', { class: 'q-instr' }, UI.rich(UI.markForms(m[1])), ':')); el.appendChild(h('br')); el.appendChild(h('em', { class: 'q-sample' }, m[2]));
    }

    if (it.kind === 'mcq') {
      setPrompt(qEl, it.q);
      var wrap = h('div', { class: 'opts', role: 'radiogroup', 'aria-label': 'Answer options' });
      it.options.forEach(function (o, i) {
        var inp = h('input', { type: 'radio', name: 'opt', value: o, id: 'o' + i, onchange: function () { chosen = o; ready(); } });
        wrap.appendChild(h('label', { class: 'opt', for: 'o' + i, 'data-opt': o }, inp, h('span', { class: 'mark' }), h('span', null, o)));
      });
      area.appendChild(wrap);
      answerGetter = function () { return chosen; };
      canSubmit = function () { return chosen !== null; };
    } else if (it.kind === 'order' || it.kind === 'match' || (it.kind === 'gap' && it.bank)) {
      if (it.kind === 'order') { setPrompt(qEl, it.q); board = DnD.order(it.tokens, ready, it.need && it.need < it.tokens.length ? it.need : 0); if (it.need && it.need < it.tokens.length) area.appendChild(h('p', { class: 'small muted dnd-hint', style: 'margin:0 0 10px' }, 'Not all the words are needed.')); }
      else if (it.kind === 'match') { setPrompt(qEl, it.q); board = DnD.match(it.lefts, it.rights, ready); }
      else { board = DnD.bankGap(promptSample, it.bank, ready); qEl = board.sentence;
        if (promptSplit) { // instruction line, then the sentence (with its gaps) in italics
          var smp = h('em', { class: 'q-sample' }); while (qEl.firstChild) smp.appendChild(qEl.firstChild);
          qEl.appendChild(h('span', { class: 'q-instr' }, UI.rich(UI.markForms(promptSplit[1])), ':')); qEl.appendChild(h('br')); qEl.appendChild(smp);
        } area.appendChild(h('p', { class: 'small muted dnd-hint', style: 'margin:0 0 10px' }, 'Tap or drag the words into the gaps.', (it.bank || []).some(function (w) { return String(w).trim() === '—'; }) ? ' The card — means no word.' : '')); }   // the dash card explained (teacher, 16 November, tester's report)
      area.appendChild(board.el);
      requestAnimationFrame(function () { if (board.el.offsetHeight) board.el.style.minHeight = board.el.offsetHeight + 'px'; });   // the board keeps its first height, so the Check button does not move while cards are placed
      answerGetter = board.answer; canSubmit = board.complete;
    } else if (it.kind === 'gap') {
      var parts = promptSample.split('___');
      var sampleEl = promptSplit ? h('em', { class: 'q-sample' }) : qEl;
      if (promptSplit) { qEl.appendChild(h('span', { class: 'q-instr' }, UI.rich(UI.markForms(promptSplit[1])), ':')); qEl.appendChild(h('br')); qEl.appendChild(sampleEl); }
      parts.forEach(function (p, i) {
        sampleEl.appendChild(document.createTextNode(p));
        if (i < parts.length - 1) {
          var inp = h('input', { type: 'text', class: 'blank', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Answer ' + (i + 1), oninput: function (e) { fitBlank(e.target); ready(); } });
          inputs.push(inp); sampleEl.appendChild(inp);
        }
      });
      answerGetter = function () { return inputs.map(function (i) { return i.value; }); };
      canSubmit = function () { return inputs.every(function (i) { return i.value.trim() !== ''; }); };
    } else if (it.kind === 'text') {
      setPrompt(qEl, it.q);
      var t = h('textarea', { rows: '2', class: 'type-in', autocomplete: 'off', autocapitalize: 'sentences', spellcheck: 'false', placeholder: 'Type your answer', 'aria-label': 'Your answer', oninput: function (e) { growBox(e.target); ready(); } });
      inputs.push(t); area.appendChild(t);
      if (/^Correct the mistake/i.test(it.q || '')) area.appendChild(h('div', { class: 'small muted hint-under' }, 'You can write only the corrected words'));   // the grader accepts both (teacher, 12 November, H.3)
      answerGetter = function () { return t.value; };
      canSubmit = function () { return t.value.trim() !== ''; };
    } else {
      setPrompt(qEl, it.q);
      var ta = h('textarea', { class: 'write', placeholder: 'Write your answer here', 'aria-label': 'Your answer', spellcheck: 'true', oninput: function (e) { growBox(e.target); ready(); } });
      inputs.push(ta); area.appendChild(ta);
      answerGetter = function () { return ta.value; };
      canSubmit = function () { return ta.value.trim().split(/\s+/).length >= 2; };
    }

    inputs.forEach(function (i) {
      if (i.tagName === 'INPUT' || i.tagName === 'TEXTAREA') i.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (canSubmit()) doSubmit(); } });
    });

    var feedback = h('div', { 'aria-live': 'polite' });
    var taskStart = Date.now();

    function doSubmit(skip) {
      if (skip !== true && !canSubmit()) return;
      if (submit.disabled && skip !== true) return;
      submit.disabled = true; skipBtn.disabled = true;
      var ans = skip === true ? (it.kind === 'mcq' || it.kind === 'text' || it.kind === 'write' ? '' : []) : answerGetter();
      if (skip === true) track('skip', it.skill);
      var fbMs = state.fbMs || 0; state.fbMs = 0;
      api('session/answer', { session_id: ses.id, item_id: it.id, answer: ans, skip: skip === true, time_ms: Date.now() - taskStart, fb_ms: fbMs, card: cardOpened }).then(function (r) {
        S.wasFixing = !!(S.session.fixrow && S.session.fixrow.fixing);   // to know when the fix part starts
        S.session = r.session; S.last = r; state.todaySeconds = state.todaySeconds;
        S.history = H.filter(function (e) { return e.n !== at; }).concat([{ n: at, item: it, ans: ans, result: r.result }]); H = S.history; saveHistory(S);
        lock(); showFeedback(r, ans); drawDots(); drawPrev();
        Sound.play(r.result.locked ? 'locked' : r.result.fixed ? 'fixed' : r.result.gap ? 'tricky' : r.result.correct ? 'right' : ((r.result.near || it.kind === 'write') ? 'almost' : 'wrong'));
        if (r.done) S.summary = r.summary;
      }).catch(function (e) {
        submit.disabled = !canSubmit(); skipBtn.disabled = false;
        if (e.status === 409) { api('session/resume').then(function (x) { if (x.resume) { state.sess = newSess(x.resume.session, x.resume.item); viewSession(); } else { location.hash = '#/home'; } }); return; }
        feedback.replaceChildren(h('div', { class: 'err', role: 'alert' }, e.message));
      });
    }
    submit.addEventListener('click', function () { doSubmit(); });
    skipBtn.addEventListener('click', function () { doSubmit(true); });

    function lock() {
      inputs.forEach(function (i) { i.disabled = true; i.readOnly = true; });
      area.querySelectorAll('.dnd-hint').forEach(function (x) { x.remove(); });   // the drag hint is not needed once the answer is checked
      area.querySelectorAll('input[type=radio]').forEach(function (r) { r.disabled = true; });
      if (board) board.lock();
      var bar = submit.parentNode; submit.remove(); skipBtn.remove(); if (bar && bar.classList && bar.classList.contains('actbar')) bar.remove();
    }

    function showFeedback(r, ans) {
      var res = r.result;
      if (it.kind === 'mcq') {
        var wrap = area.querySelector('.opts'); wrap.classList.add('locked');
        wrap.querySelectorAll('.opt').forEach(function (l) {
          var o = l.getAttribute('data-opt');
          if (o === res.show) l.classList.add('right'); else if (o === chosen) l.classList.add('wrong');
        });
      }
      if (board && !res.skipped) board.mark(it.kind === 'match' ? res.marks : res.correct);
      drawFeedback(r, ans, true);
      var prog = document.getElementById('prog');
      if (prog) prog.style.width = Math.min(100, Math.round(100 * ses.n / ses.length)) + '%';
    }

    // The explanation can be shown in English or Latvian. The learner's choice is remembered.
    var openRuleNext = false;   // a flag was pressed: show the rule open in the new language
    function drawFeedback(r, ans, first) {
      var res = r.result;
      var hasLv = !!res.why_lv;
      var lv = hasLv && state.user.lang === 'lv';
      var good = res.correct;
      var cheers = lv ? ['Pareizi!', 'Labi izdarīts!', 'Jā, tieši tā!', 'Lieliski!', 'Tieši tā!'] : ['Correct!', 'Well done!', 'Yes, that is right!', 'Good job!', 'Exactly right!'];
      var fb = h('div', { class: 'feedback ' + (good ? 'good' : 'bad') });
      metaTags.hidden = false;   // the answer is in: now the topic may be named
      var tips = (good && res.notes) ? res.notes : [];
      // rule reminder = a question-mark button and the flags beside it: a flag opens the rule (and the whole explanation) in that language (teacher, 27 October)
      fb.appendChild(h('h3', { class: res.skipped ? 'skipped' : null }, icon(good ? 'check' : res.skipped ? 'arrow' : 'cross'), res.skipped ? (lv ? (ses.mode === 'placement' ? 'Nekas – lūk, atbilde' : 'Izlaists – lūk, atbilde') : (ses.mode === 'placement' ? 'No problem – here is the answer' : 'Skipped – here is the answer')) : it.kind === 'write' ? (good ? (lv ? 'Vajadzīgā forma ir' : 'The form you need is there') : (lv ? 'Pārbaudi uzdevuma prasības' : 'Check the task rules')) : (good ? (tips.length ? (lv ? 'Pareizi – ar nelielu rakstības padomu' : 'Correct – with a small spelling tip') : cheers[lastCheer = (lastCheer === null ? Math.floor(Math.random() * cheers.length) : lastCheer)]) : (res.near ? (lv ? 'Gandrīz – pārbaudi vienu vārdu' : 'Almost – one word to check') : (lv ? 'Ne gluži' : 'Not quite'))),
        res.xp ? h('span', { class: 'pill xp xp-' + (res.xp >= 20 ? 4 : res.xp >= 14 ? 3 : res.xp >= 10 ? 2 : 1) + (first && res.correct ? ' xp-pop' : ''), style: 'margin-left:auto' }, '+' + res.xp + ' XP') : null,
        hasLv ? cardFlags(function () { drawFeedback(r, ans, false); }) : null));   // the explanation in English or Latvian during the task (teacher, 12 December)
      if (first && res.xp && res.correct && !reviewing) xpFly(res.xp);

      if (first && !reviewing) state.wrongRun = good ? 0 : (state.wrongRun || 0) + (res.skipped ? 0 : 1);
      if (!good && !res.skipped && ses.mode !== 'placement' && (state.wrongRun || 0) >= 3) {   // three mistakes in a row: point to the rule card (teacher, 3 November)
        fb.appendChild(h('p', { class: 'stuck' }, lv ? 'Grūti? Pirms nākamā atver ' : 'Stuck? Open ', h('b', { class: 'stuck-q' }, '?'), lv ? ' uzdevuma augšā.' : ' at the top of the next task.'));
      }
      if (res.fixed && ses.comeback) fb.appendChild(h('p', { class: 'fixed-line' }, icon('check'), h('b', null, lv ? 'Agrāka kļūda šajā tēmā izskatās izlabota.' : 'An earlier mistake on this topic looks fixed.')));   // only in Second Chance, where fixing is the point (teacher, 15 November)
      if (good && (it.kind === 'text' || it.kind === 'gap')) fb.appendChild(h('p', { class: 'submitted-answer' }, h('b', null, lv ? 'Tava atbilde: ' : 'Your answer: '), Array.isArray(ans) ? ans.join(' / ') : String(ans || '')));
      var cmp = (!good && !res.skipped && (it.kind === 'text' || it.kind === 'order') && typeof res.show === 'string')
        ? wordDiff(it.kind === 'order' ? (ans || []).join(' ') : String(ans || ''), res.show) : null;   // your sentence and the right one, the different words marked (teacher, 27 October)
      if (cmp) fb.appendChild(h('div', { class: 'compare' },
        h('div', { class: 'cmp-row' }, h('span', { class: 'cmp-mark bad', 'aria-hidden': 'true' }, '✗'), h('span', { class: 'sr' }, lv ? 'Tava atbilde: ' : 'Your answer: '), h('span', null, cmp[0])),
        h('div', { class: 'cmp-row' }, h('span', { class: 'cmp-mark good', 'aria-hidden': 'true' }, '✓'), h('span', { class: 'sr' }, lv ? 'Pareizi: ' : 'Correct: '), h('span', null, cmp[1]))));
      // the whole sentence with the right words in it, every time (teacher, 14 December, from learner feedback): a gap or a one-gap
      // choice task showed only the missing word; now the learner reads the full correct sentence, and after a mistake their own above it
      var fullOk = (it.kind === 'gap' || it.kind === 'mcq') && typeof res.show === 'string' && res.show ? fillBlanks(it.q, splitAns(res.show), 'ins') : null;
      var fullMine = fullOk && !good && !res.skipped ? fillBlanks(it.q, it.kind === 'gap' ? (Array.isArray(ans) ? ans : [ans]) : splitAns(chosen || ''), 'del') : null;
      if (fullOk) fb.appendChild(h('div', { class: 'compare full-sentence' },
        fullMine ? h('div', { class: 'cmp-row' }, h('span', { class: 'cmp-mark bad', 'aria-hidden': 'true' }, '✗'), h('span', { class: 'sr' }, lv ? 'Tava atbilde: ' : 'Your answer: '), h('span', null, fullMine)) : null,
        h('div', { class: 'cmp-row' }, h('span', { class: 'cmp-mark good', 'aria-hidden': 'true' }, '✓'), h('span', { class: 'sr' }, lv ? 'Pareizi: ' : 'Correct: '), h('span', null, fullOk))));
      if (!fullOk && !good && !res.skipped && it.kind === 'mcq' && chosen) fb.appendChild(h('p', null, h('b', null, lv ? 'Tu izvēlējies: ' : 'You chose: '), h('span', { class: 'mine' }, chosen)));
      if (!good && !res.skipped && ((it.kind === 'gap' && !fullMine) || (it.kind === 'text' && !cmp))) {
        var given = Array.isArray(ans) ? ans.join(' / ') : ans;
        fb.appendChild(h('p', null, h('b', null, lv ? 'Tu uzrakstīji: ' : 'You wrote: '), h('span', { class: 'mine' }, given)));
      }
      if (!good && !res.skipped && it.kind === 'order' && !cmp) fb.appendChild(h('p', null, h('b', null, lv ? 'Tava secība: ' : 'Your order: '), h('span', { class: 'mine' }, (ans || []).join(' '))));
      var spec = lv && res.specific_lv ? res.specific_lv : res.specific;
      var altWhy = (good && res.alt && spec) ? spec : null; if (altWhy) spec = null;   // the learner wrote the second correct form: its own explanation replaces the general one (teacher, 6 November)
      if (spec) fb.appendChild(h('p', null, h('b', null, lv ? 'Padoms: ' : 'Tip: '), UI.rich(spec)));
      if (tips.length) fb.appendChild(h('p', null, h('b', null, 'Small tips: '), tips.join(' ')));
      var why = altWhy || (lv ? res.why_lv : res.why);
      if (it.kind === 'write') {
        fb.appendChild(h('p', { class: 'small' }, res.ai_checked ? (lv ? 'Tavu teikumu pārbaudīja AI. Salīdzini ar piemēru.' : 'Your sentence was checked by AI. Compare it with the model.')
          : (lv ? 'Šī pārbaude redz tikai vajadzīgo formu. Salīdzini savu atbildi ar piemēru.' : 'This only checks the form you need. Compare your answer with the model.')));
        fb.appendChild(h('div', { class: 'ans' }, h('b', null, lv ? 'Piemēra atbilde: ' : 'Model answer: '), res.show));
        fb.appendChild(h('p', null, UI.rich(why)));
      } else {
        if (it.kind === 'match') {
          if (!good && res.pairs) fb.appendChild(h('div', { class: 'ans' }, h('b', null, lv ? 'Pareizi: ' : 'Correct pairs: '),
            h('ul', { class: 'pairs' }, res.pairs.map(function (p) { return h('li', null, p[0], ' → ', h('b', null, p[1])); }))));
        } else if ((!good || it.kind !== 'mcq') && !cmp && !(fullOk && !(good && it.kind === 'gap')) && !(good && (it.kind === 'gap' || it.kind === 'text') && String(Array.isArray(ans) ? ans.join(' / ') : ans).trim().toLowerCase() === String(res.show).trim().toLowerCase())) {
          var findWrong = it.kind === 'mcq' && /^Which sentence (is NOT correct|has a mistake)\?/.test(it.q || '');   // the answer is the faulty sentence: do not call it "correct"
          fb.appendChild(h('div', { class: 'ans' }, h('b', null, good ? (altWhy || it.kind === 'gap' || it.kind === 'text' ? (lv ? 'Iespējams arī: ' : 'Also possible: ') : (lv ? 'Atbilde: ' : 'Answer: ')) : findWrong ? (lv ? 'Nepareizais teikums: ' : 'The wrong sentence: ') : (lv ? 'Pareizā atbilde: ' : 'Correct answer: ')), good || findWrong ? res.show : h('span', { class: 'right-ans' }, res.show)));
        }
        fb.appendChild(h('p', null, h('b', null, lv ? 'Kāpēc: ' : 'Why: '), UI.rich(why)));
      }
      fb.appendChild(funLine(good, res.skipped));   // instead of the rule and the flags: the ? is already on the task (teacher, 5 November)

      var nextText = r.done ? 'See my results' : 'Continue';   // the long button turns into Continue in the same place (teacher, 5 November)
      var nextBtn = h('button', { class: 'btn block nextbtn', onclick: function () { next(r); } }, nextText);
      if (reviewing) {   // looking back at an earlier task: move between answered tasks or go back to where we were
        var older = olderOf(at), newer = H.filter(function (e) { return e.n > at; }).sort(function (a, b) { return a.n - b.n; })[0];
        if (ses.mode !== 'placement') fb.appendChild(h('div', { class: 'rate-wrap' }, rateRow()));   // 👍 / 👎 also on a task looked at again (tester, 22 November: after Continue the 👎 was gone)
        fb.appendChild(h('div', { class: 'nextrow' },
          h('span', { class: 'row', style: 'gap:8px' },
            older ? h('button', { class: 'btn ghost small', onclick: function () { viewSession(older.n); } }, '‹ Previous') : null,
            newer ? h('button', { class: 'btn ghost small', onclick: function () { viewSession(newer.n); } }, 'Next ›') : null),
          h('button', { class: 'btn', onclick: function () { viewSession(); } }, S.last ? 'Back to question ' + (S.curN + 1) + ' feedback' : 'Back to question ' + (S.curN + 1), icon('arrow'))));
        var wasOpenR = feedback.querySelector('details.rule[open]');
        feedback.replaceChildren(fb);
        if (wasOpenR) { var dr = fb.querySelector('details.rule'); if (dr) dr.open = true; }
        return;
      }
      var adaptNote = null;   // "Next: a bit harder / easier" is now part of the fun line above
      // one screen (teacher, 30 October): the feedback is a panel at the bottom; its text scrolls inside, Next and the rating always show
      var body = h('div', { class: 'fb-body' }); while (fb.firstChild) body.appendChild(fb.firstChild);
      fb.classList.add('sheet');
      fb.append(body, h('div', { class: 'fb-foot' }, h('div', { class: 'nextrow' }, rateRow(), nextBtn), adaptNote));
      var wasOpen = feedback.querySelector('details.rule[open]');
      var spacer = h('div', { class: 'fb-spacer', 'aria-hidden': 'true' });
      feedback.replaceChildren(spacer, fb);
      requestAnimationFrame(function () {   // room under the task for the panel, and the task back in view
        spacer.style.height = (fb.offsetHeight + 12) + 'px';
        if (!first) return;
        var card = feedback.closest('.card') || feedback.parentNode;
        var marked = card.querySelector('.opt.bad, .opt.good, .opt.right, .opt.wrong') || card.querySelector('.q');
        var room = window.innerHeight - fb.offsetHeight - 8;   // the space above the panel
        var top = card.getBoundingClientRect().top - 8, low = 0;
        card.querySelectorAll('.opt').forEach(function (o) { if (/\b(good|bad|right|wrong)\b/.test(o.className)) low = Math.max(low, o.getBoundingClientRect().bottom); });
        var q = card.querySelector('.q'), area = q && q.nextElementSibling;   // typed and drag tasks: the answer area itself
        if (!low && area && !area.contains(feedback)) low = area.getBoundingClientRect().bottom;
        if (!low && marked) low = marked.getBoundingClientRect().bottom;
        var by = Math.min(top, Math.max(0, low - room));   // the marked answers just above the panel, but never the question out of view
        if (Math.abs(by) > 4) window.scrollTo({ top: window.scrollY + by });
      });
      if (wasOpen || openRuleNext) { var d = fb.querySelector('details.rule'); if (d) d.open = true; }
      openRuleNext = false;
      if (first) { nextBtn.focus(); fbShownAt = Date.now(); }
    }
    var lastCheer = null;
    var fbShownAt = 0;
    var cardOpened = false;   // the learner opened the rule card before answering this task

    function next(r) {
      if (fbShownAt) { state.fbMs = Date.now() - fbShownAt; fbShownAt = 0; }   // how long the feedback was read (research, teacher 1 November)
      if (r.done) { if (r.summary && state.sess) r.summary.pathStep = state.sess.pathStep; state.sess = null; state.lastSummary = r.summary; Sound.play((r.summary && r.summary.fixed) ? 'fixed' : 'done'); go('#/summary'); return; }
      state.sess = newSess(r.session, r.next, S.history);
      var fr = r.session.fixrow;
      if (fr && fr.fixing && !S.wasFixing) { popRow(fr, viewSession); return; }   // after the last main question: the wrong ones move to the end of the row
      viewSession();
      // after more mistakes in a C1 point and no fitting task: a short look at the rule card, then the tasks go on (teacher, 24 November)
      if (r.next && r.next.recap && skillById(r.next.recap)) rulesModal(r.next.recap, true, state.user.lang === 'lv' ? 'Īsi atkārtosim likumu, tad turpināsim ar uzdevumiem.' : 'A quick look at the rule, then back to the tasks.');
    }

    function olderOf(n) { return H.filter(function (e) { return e.n < n; }).sort(function (a, b) { return b.n - a.n; })[0] || null; }
    var dotsEl = h('div', { class: 'dots', role: 'group', 'aria-label': 'Questions in this session' });
    function drawDots() {

      var items = [];
      var fr = ses.fixrow && ses.fixrow.fixing ? ses.fixrow : null, moved = {};   // fixing: the wrong ones have moved to the end of the row (teacher, 16 December)
      if (fr) fr.fix.forEach(function (f) { moved[f.n] = true; });
      for (var i = 0; i < ses.length; i++) {
        if (moved[i]) continue;
        (function (i) {
          var e = entry(i), on = i === at, isCur = i === S.curN, sk = e && e.result.skipped;
          var label = 'Question ' + (i + 1) + (e ? (sk ? ', skipped' : e.result.correct ? ', correct' : ', not correct') + (on ? ', shown now' : ', look back') : (isCur ? ', the question you are on' : ', not done yet'));
          items.push(h('button', { type: 'button', class: 'dot' + (e ? (sk ? ' skip' : e.result.correct ? ' good' : ' bad') : '') + (on ? ' now' : ''), 'aria-label': label, title: 'Question ' + (i + 1), 'aria-current': on ? 'step' : null, disabled: !e && !isCur,
            onclick: function () { if (isCur) { if (reviewing) viewSession(); } else if (e) viewSession(i); } }, String(i + 1)));
        })(i);
      }
      if (fr) fr.fix.forEach(function (f) {   // the mistakes at the end of the row, each with its own number
        var tries = f.at.filter(function (n) { return entry(n); }), last = tries.length ? tries[tries.length - 1] : null;
        var isCur = f.cur, on = isCur ? at === S.curN : (last !== null && at === last);
        var cls = f.st === 'fixed' ? ' fixed' : f.st === 'tomorrow' ? ' tom' : f.st === 'skipped' ? ' skip' : ' bad';
        items.push(h('button', { type: 'button', class: 'dot' + cls + (on ? ' now' : ''), 'aria-label': 'Question ' + (f.n + 1) + ' again' + (f.st === 'fixed' ? ', fixed' : f.st === 'tomorrow' ? ', comes back tomorrow' : ''),
          'aria-current': on ? 'step' : null, disabled: !isCur && last === null,
          onclick: function () { if (isCur) { if (reviewing) viewSession(); } else if (last !== null) viewSession(last); } }, String(f.n + 1)));
      });
      dotsEl.replaceChildren.apply(dotsEl, items);
    }
    var prevSlot = h('span');
    function drawPrev() {
      var o = olderOf(at);
      prevSlot.replaceChildren(o ? h('button', { class: 'linkbtn small', onclick: function () { viewSession(o.n); } }, '‹ Previous') : null);
    }

    /** Was this question OK? 👍 = a like; 👎 opens the reasons and a comment box, and sends a report (teacher, 30 October). */
    var RATE_REASONS = [['unclear', 'Unclear'], ['ambiguous', 'More than one answer fits'], ['my_answer', 'My answer was right'], ['key_wrong', 'The answer shown is wrong'], ['explanation', 'The explanation is confusing']];
    function rateRow() {
      var box = h('div', { class: 'rate' });
      function thanks(t) { box.replaceChildren(h('span', { class: 'rate-q' }, icon('check'), ' ', t)); }
      if (state.reported[it.id]) { thanks('Thanks for your feedback.'); return box; }
      if (state.liked[it.id]) { thanks('Thanks!'); return box; }
      var up = h('button', { type: 'button', class: 'rate-b', 'aria-label': 'Good question', title: 'Good question' }, '👍');
      var down = h('button', { type: 'button', class: 'rate-b', 'aria-label': 'Something is wrong', title: 'Something is wrong' }, '👎');
      up.addEventListener('click', function () {
        up.disabled = down.disabled = true;
        api('like', { item_id: it.id }).then(function () { state.liked[it.id] = true; thanks('Thanks!'); })
          .catch(function (e) { up.disabled = down.disabled = false; UI.toast(e.message); });
      });
      down.addEventListener('click', function () {
        var reason = '';
        var foot = box.closest('.fb-foot') || box.parentNode;   // the panel under a fresh answer, or the row of a task looked at again
        var continueButton = foot.querySelector('.nextbtn');
        var sent = false;
        function unlockContinue() {}
        var chips = RATE_REASONS.map(function (x) {
          var c = h('button', { type: 'button', class: 'chip rate-c', 'aria-pressed': 'false' }, x[1]);
          c.addEventListener('click', function () { reason = reason === x[0] ? '' : x[0]; chips.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); }); if (reason) c.setAttribute('aria-pressed', 'true'); });
          return c;
        });
        var ta = h('textarea', { class: 'rate-t', rows: 2, maxlength: 400, placeholder: 'What is wrong? It is sent when you press Continue.', 'aria-label': 'Comment' });
        var cancel = h('button', { type: 'button', class: 'btn ghost small' }, 'Cancel');
        var panel = h('div', { class: 'rate-p' }, h('div', { class: 'rate-cs' }, chips), ta, h('div', { class: 'row', style: 'gap:8px' }, cancel));
        cancel.addEventListener('click', function () { sent = true; panel.remove(); box.hidden = false; });
        // no Send button (teacher, 12 December): what the learner chose or wrote goes when they press Continue
        function sendNow() {
          if (sent || (!reason && !ta.value.trim())) return;
          sent = true;
          track('report', it.skill);
          state.reported[it.id] = true;
          api('report', { item_id: it.id, reason: reason, comment: ta.value }).then(function () { thanks('Thanks for your feedback.'); }).catch(function (e) { UI.toast(e.message); });
        }
        if (continueButton) continueButton.addEventListener('click', sendNow, true);
        window.addEventListener('hashchange', sendNow, { once: true });
        // looking back there is no Continue: any button that leaves this task (Previous, Next, Back to question, a dot) sends it (16 December: it was lost)
        var scope = box.closest('.sess') || document;
        scope.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (b && !panel.contains(b) && !sent) sendNow(); }, true);
        box.hidden = true;
        foot.insertBefore(panel, foot.firstChild);
        var sp = foot.parentNode && foot.parentNode.parentNode && foot.parentNode.parentNode.querySelector('.fb-spacer'); if (sp) sp.style.height = (foot.parentNode.offsetHeight + 12) + 'px';
        ta.focus();
      });
      box.append(h('span', { class: 'rate-q' }, 'Was this question OK?'), up, down);
      return box;
    }

    // "Report a problem": a small link on the placement test (no feedback there)
    function reportedDone() { reportBtn.disabled = true; reportBtn.replaceChildren(icon('check'), h('span', null, 'Reported')); }
    function sendReport() {
      reportBtn.disabled = true;
      track('report', it.skill);
      api('report', { item_id: it.id }).then(function () { state.reported[it.id] = true; reportedDone(); UI.toast('Reported. Thank you!'); })
        .catch(function (e) { reportBtn.disabled = false; UI.toast(e.message); });
    }
    var reportBtn = h('button', { type: 'button', class: 'linkbtn report-link', title: 'Report this question', onclick: sendReport },
      icon('flag'), h('span', null, 'Report'));
    if (state.reported[it.id]) reportedDone();
    var taskIdEl = state.user.role === 'teacher' ? h('span', { class: 'small muted taskid', title: 'Task ID' }, it.id) : null;

    var phaseLabel = ses.mode === 'placement' ? 'Placement test' : (ses.bonus ? 'Bonus · double XP' : (ses.comeback ? 'Second Chance' : 'Practice'));
    if (ses.mode !== 'placement' && it.practice_context === 'review') phaseLabel += (ses.skills && ses.skills.length > 1 ? ' · Review · mixed topics' : ' · Review');
    if (ses.mode !== 'placement' && it.practice_context === 'stretch') phaseLabel += ' · Next step';
    var done = ses.n;
    // The topic, level and kind of task are shown only after the answer, with the explanation: before it, a label like "Present simple"
    // gives the form away (teacher, 11 November). Teachers always see them.
    var metaTags = h('span', { class: 'meta-tags' }, h('span', { class: 'pill dark', title: it.skill_label }, String(it.skill_label || '').replace(/\s*[(:].*$/, '')), ses.mode === 'placement' ? null : levelPill(it.level),   // no level or thinking-level labels in the test: they can worry a learner (teacher, 27 October)
      ses.mode === 'placement' ? null : h('span', { class: 'pill' }, catOf(it.kind)[1] + ' ' + catOf(it.kind)[0]));
    metaTags.hidden = !(rev || state.user.role === 'teacher');
    drawDots(); drawPrev();
    show(h('div', { class: 'sess' + (ses.comeback ? ' mode-chance' : '') },
      h('div', { class: 'sess-top' }, h('span', null, phaseLabel, h('span', { class: 'sr' }, ' · Question ' + (at + 1) + ' of ' + ses.length), reviewing ? ' · looking back' : ''),   // the dots show the count (teacher, 5 November)
        h('span', { class: 'row', style: 'gap:16px;flex-wrap:nowrap' }, prevSlot, soundButton(), h('button', { type: 'button', class: 'quitbtn', 'aria-label': 'Quit', title: 'Quit (your answers are saved)', onclick: function () { stopSession(ses); } }, icon('cross'), h('span', null, 'Quit')))),   // a clear ✕ to stop at any moment (teacher, 14 December, learner feedback)
      h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(ses.length), 'aria-valuenow': String(done) }, h('i', { id: 'prog', style: 'width:' + Math.min(100, Math.round(100 * done / ses.length)) + '%' })),
      dotsEl,
      h('div', { class: 'card task' },
        h('h1', { class: 'sr' }, 'Question ' + (at + 1)),
        h('div', { class: 'meta' }, metaTags, taskIdEl, ses.mode === 'placement' ? reportBtn : null,
          ses.mode === 'placement' ? null : h('button', { type: 'button', class: 'task-rule', 'aria-label': 'Rule card', title: 'Rule card', onclick: function () { cardOpened = true; var np = (state.meta.new_points || []).find(function (p) { return p.id === it.point; }); if (np) pointModal(np, true); else rulesModal(it.skill, true); } }, '?')),   // the rule card during a task (teacher, 2 November); noted with the answer for the research   // elsewhere 👍 / 👎 under the feedback (teacher, 30 October)
        it.talk && window.Cast ? Cast.talk(it.talk.who, it.talk.says) : null, qEl, area, h('div', { class: 'actbar' }, rev ? h('span') : skipBtn, submit), feedback)));   // Skip under the left thumb, Check under the right (teacher, 5 November)
    if (rev) {   // an answered task: put the answer back, lock it and show the feedback again
      var a = rev.ans;
      if (it.kind === 'mcq') area.querySelectorAll('input[type=radio]').forEach(function (r) { if (r.value === a) { r.checked = true; chosen = a; } });
      else if (board) board.set(a);
      else if (it.kind === 'gap') inputs.forEach(function (inp, i) { inp.value = (a && a[i]) || ''; fitBlank(inp); });
      else if (inputs[0]) { inputs[0].value = a || ''; if (it.kind === 'write' || it.kind === 'text') growBox(inputs[0]); }
      lock(); showFeedback(answeredNow ? S.last : { result: rev.result, done: false }, a);
      return;
    }
    var first = inputs[0] || (area.querySelector('input[type=radio]'));
    if (first && it.kind !== 'mcq') first.focus();
  }

  function stopSession(ses) {
    var none = !(state.sess && state.sess.history && state.sess.history.length) && !(ses.n > 0);   // nothing answered: no 0/0 result to save
    var m = UI.modal(h('div', null, h('h2', null, 'Quit now?'), h('p', null, none ? 'You have not answered anything yet.' : 'Save this result, or quit without saving it.'),
      h('div', { class: 'row' }, none ? null : h('button', { class: 'btn', id: 'yes' }, 'Quit and see result'), h('button', { class: none ? 'btn' : 'btn ghost', id: 'drop' }, 'Quit without saving'), h('button', { class: 'btn ghost', id: 'no' }, 'Keep going'))));
    m.el.querySelector('#no').onclick = m.close;
    // Quit without saving (teacher, 15 December: quitting often saved a 0/0 result): no result page, back to Home
    m.el.querySelector('#drop').onclick = function () {
      m.close();
      track('quit', 'discard');
      api('session/discard', { session_id: ses.id }).then(function () { state.sess = null; try { localStorage.removeItem('ef_pathstep'); } catch (e) {} go('#/home'); }).catch(fail);
    };
    if (none) return;
    m.el.querySelector('#yes').onclick = function () {
      m.close();
      track('quit', String(ses.mode || ''));
      api('session/quit', { session_id: ses.id }).then(function (r) {
        if (r.summary && state.sess) r.summary.pathStep = state.sess.pathStep; state.sess = null; state.lastSummary = r.summary; go('#/summary');
      }).catch(fail);
    };
  }

  /** Word-by-word comparison: the words that differ are marked in your answer (red) and in the right one (green). */
  /** "had / would" → ['had', 'would'] (two gaps); one answer stays whole. */
  function splitAns(s) { return String(s).split(' / '); }
  /**
   * The task sentence with its gaps filled in, the filled words marked (cls 'ins' right, 'del' the learner's), or null when the task
   * has no gap or the words do not match the gaps. The instruction before the sentence and the hint in brackets at the end go.
   */
  function fillBlanks(q, words, cls) {
    var t = String(q || '').replace(/^(Choose the correct (option|form|word)|Complete( the sentences?)?|Which words fit[^:]*|Use [^:]*|Make a [^:]*|Ask about [^:]*)\s*[:.]\s*/i, '');
    t = t.replace(/\s*\((?:[^()]*\/[^()]*|[a-z' ]{1,30})\)\s*([.?!]?)\s*$/i, '$1');   // the hint: (not / like), (start)
    var parts = t.split(/_{2,}/);
    if (parts.length < 2 || parts.length - 1 !== words.length) return null;
    var out = [];
    parts.forEach(function (p, i) {
      if (p) out.push(UI.rich ? UI.rich(p) : p);
      if (i < words.length) out.push(h('mark', { class: cls }, String(words[i] || '').trim() || '…'));
    });
    return out;
  }

  function wordDiff(a, b) {
    var A = a.trim().split(/\s+/).filter(Boolean), B = b.trim().split(/\s+/).filter(Boolean);
    var n = function (w) { return w.toLowerCase().replace(/[^a-z0-9'’]/g, ''); };
    var L = A.map(function () { return new Array(B.length + 1).fill(0); }); L.push(new Array(B.length + 1).fill(0));
    for (var i = A.length - 1; i >= 0; i--) for (var j = B.length - 1; j >= 0; j--) L[i][j] = n(A[i]) === n(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var keepA = {}, keepB = {}; i = 0; j = 0;
    while (i < A.length && j < B.length) { if (n(A[i]) === n(B[j])) { keepA[i++] = keepB[j++] = true; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    var out = function (W, keep, cls) { var r = []; W.forEach(function (w, k) { if (k) r.push(' '); r.push(keep[k] ? w : h('mark', { class: cls }, w)); }); return r; };
    return [out(A, keepA, 'del'), out(B, keepB, 'ins')];
  }

  /** A short line under the explanation that changes every time: praise when right, a smile when wrong, and where the next task goes (teacher, 5 November). */
  var FUN = {   // in English only, for everyone (teacher, 5 November)
    good: ['Nailed it! 🎯', 'Your grammar is on fire 🔥', 'Smooth as butter 🧈', 'Brain 1, grammar 0 🧠', 'Teacher would be proud 😎', 'That\'s the one! ✨', 'Look at you go! 🚀', 'Easy peasy 🍋'],
    bad: ['Oops! Happens to the best of us 🙃', 'Mistake = learning in progress 🛠️', 'Plot twist! The next one is yours 🎬', 'Even the English trip over this one 🇬🇧', 'No stress, grammar is tricky 🐢', 'Oops! Now you\'ll never forget it 🐘', 'Your brain is warming up ☕', 'Close call! Shake it off 🐕'],
    skip: ['Now you know it 💡'],
  };
  var funLast = -1;
  function funLine(good, skipped) {
    var list = FUN[skipped ? 'skip' : good ? 'good' : 'bad'];
    var i = Math.floor(Math.random() * list.length); if (list.length > 1 && i === funLast) i = (i + 1) % list.length; funLast = i;
    // no "Next one is a bit harder / easier" until the task difficulties are measured from real answers (teacher, 17 December)
    return h('p', { class: 'fun-line' }, list[i]);
  }

  function ruleDetails(skillId, open, lv, flags) {
    var s = skillById(skillId); if (!s) return h('span');
    var name = (lv && s.rule_lv ? 'Atgādinājums: ' : 'Rule reminder: ') + s.label;
    return h('details', { class: 'rule' + (flags && flags.length ? ' flagged' : ''), open: false, ontoggle: function () { if (this.open) track('rule_card', 'fb-' + skillId); } },
      h('summary', { 'aria-label': name, title: name }, h('span', { class: 'rule-q', 'aria-hidden': 'true' }, '?'), flags && flags.length ? h('span', { class: 'langswitch' }, flags) : null), ruleCard(s, lv));
  }

  /** "Negative: *don't / doesn't* + base verb: *I don't work.*" -> a label, the pattern as blocks (forms in gold, slots in grey) and the example below.
      A line without "+" stays a plain line. (UDL: the pattern can be seen, not only read; teacher, 28 October) */
  function formulaRow(x) {
    var t = String(x || '');
    if (t.indexOf(' + ') < 0) return h('div', { class: 'f-row f-plain' }, UI.rich(t));
    var label = '', example = '';
    var c = t.indexOf(': ');
    if (c > 0 && t.slice(0, c).indexOf(' + ') < 0) { label = t.slice(0, c); t = t.slice(c + 2); }
    var c2 = t.lastIndexOf(': ');
    if (c2 > 0 && t.slice(c2 + 2).indexOf(' + ') < 0) { example = t.slice(c2 + 2); t = t.slice(0, c2); }
    t = t.replace(/[.]$/, '');
    var parts = t.split(' + '), blocks = [];
    parts.forEach(function (p, i) {
      if (i) blocks.push(h('span', { class: 'f-plus', 'aria-hidden': 'true' }, '+'));
      var form = /^\*[^*]+\*$/.test(p.trim()) || /\*/.test(p);
      blocks.push(h('span', { class: 'f-blk' + (form ? ' f-form' : ''), }, UI.rich(p.trim().replace(/^\*([^*]+)\*$/, '$1'))));
    });
    return h('div', { class: 'f-row' }, label ? h('div', { class: 'f-label' }, UI.rich(label)) : null, h('div', { class: 'f-blocks' }, blocks),
      example ? h('div', { class: 'f-ex' }, '→ ', UI.rich(example)) : null);
  }
  /** New card layout (teacher, 28 October; authoring/cards2.py): [[x]] = the part of the form to notice, *x* = italics. */
  function hl(t) {
    var frag = document.createDocumentFragment();
    String(t || '').split(/\[\[|\]\]/).forEach(function (part, i) {
      if (!part) return;
      if (i % 2) { var b = document.createElement('b'); b.className = 'hl'; b.textContent = part; frag.appendChild(b); }
      else frag.appendChild(nounHl(part, function (x) { return UI.rich(x); }));
    });
    return frag;
  }
  /** {{word}} = the key noun of a sentence (e.g. the subject that decides the verb), marked apart from the green form (teacher, 23 November). */
  function nounHl(t, plain) {
    var frag = document.createDocumentFragment();
    String(t || '').split(/\{\{|\}\}/).forEach(function (part, i) {
      if (!part) return;
      if (i % 2) { var s = document.createElement('span'); s.className = 'hl-noun'; s.textContent = part; frag.appendChild(s); }
      else frag.appendChild(plain(part));
    });
    return frag;
  }
  function richHl(t) {   // **key word** in bold (the meaning a rule turns on; teacher, 2 November, as test-english does), the rest as richHl1
    var out = document.createDocumentFragment();
    String(t || '').split('**').forEach(function (seg, j) {
      if (!seg) return;
      if (j % 2) { var b = document.createElement('b'); b.className = 'rc-key'; b.appendChild(richHl1(seg)); out.appendChild(b); } else out.appendChild(richHl1(seg));
    });
    return out;
  }
  function richHl1(t) {   // italics around a highlight: *I [[do]].* -> the whole sentence in italics, "do" coloured
    var out = document.createDocumentFragment();
    String(t || '').split('*').forEach(function (part, i) {
      if (!part) return;
      if (i % 2) { var em = document.createElement('em'); var kw = isKw(part); if (kw) em.className = 'kw'; em.appendChild(hl(kw ? part.replace(/-/g, '\u2011') : part)); out.appendChild(em); } else out.appendChild(hl(part));
    });
    return out;
  }
  /** A key word or ending inside an explanation (*to*, *-ing*, *since*, *the most*), not an example sentence: marked apart from the explanation text (teacher, 17 December). */
  function isKw(t) {
    t = String(t).trim();
    if (!t || t.indexOf('[[') >= 0 || t.indexOf('{{') >= 0 || /[.?!]$/.test(t)) return false;
    return t.split(/\s*[,;\/]\s*/).every(function (x) { return x.split(/\s+/).length <= 3; });
  }
  var TL_X = { repeat: [18, 36, 54, 72, 90, 108], experience: [26, 46], recent: [70], point: [36], future: [100] };
  function timeline(kind, lv) {   // a small picture of the meaning: past - now - future
    var NS = 'http://www.w3.org/2000/svg';
    function el(n, a) { var e = document.createElementNS(NS, n); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; }
    var svg = el('svg', { viewBox: '0 0 124 40', class: 'tl', 'aria-hidden': 'true' });
    svg.appendChild(el('line', { x1: 6, y1: 22, x2: 118, y2: 22, class: 'tl-axis' }));
    svg.appendChild(el('line', { x1: 80, y1: 12, x2: 80, y2: 30, class: 'tl-now' }));
    var t = el('text', { x: 80, y: 39, 'text-anchor': 'middle', class: 'tl-lbl' }); t.textContent = lv ? 'tagad' : 'now'; svg.appendChild(t);
    if (kind === 'always') svg.appendChild(el('line', { x1: 8, y1: 22, x2: 116, y2: 22, class: 'tl-bar' }));
    if (kind === 'upto') { svg.appendChild(el('line', { x1: 22, y1: 22, x2: 74, y2: 22, class: 'tl-bar' })); svg.appendChild(el('path', { d: 'M72 16 L80 22 L72 28 Z', class: 'tl-head' })); }
    if (kind === 'now') svg.appendChild(el('circle', { cx: 80, cy: 22, r: 5, class: 'tl-head' }));
    if (kind === 'pastperfect') {   // the earlier past action (past perfect) and the later one (past simple): Murphy, Unit 15
      [[30, 'tl-x'], [58, 'tl-x']].forEach(function (p) { svg.appendChild(el('path', { d: 'M' + (p[0] - 4) + ' 18 L' + (p[0] + 4) + ' 26 M' + (p[0] + 4) + ' 18 L' + (p[0] - 4) + ' 26', class: p[1] })); });
      var a = el('text', { x: 30, y: 12, 'text-anchor': 'middle', class: 'tl-lbl' }); a.textContent = '1'; svg.appendChild(a);
      var b2 = el('text', { x: 58, y: 12, 'text-anchor': 'middle', class: 'tl-lbl' }); b2.textContent = '2'; svg.appendChild(b2);
    }
    if (kind === 'pcont') {   // started before, still going on at that moment in the past (Murphy, Unit 6)
      svg.appendChild(el('line', { x1: 20, y1: 22, x2: 62, y2: 22, class: 'tl-bar' }));
      svg.appendChild(el('line', { x1: 42, y1: 13, x2: 42, y2: 31, class: 'tl-now' }));
    }
    if (kind === 'ppcont') {   // an activity that went on up to a moment in the past (Murphy, Unit 16)
      svg.appendChild(el('line', { x1: 14, y1: 22, x2: 52, y2: 22, class: 'tl-bar' }));
      svg.appendChild(el('path', { d: 'M54 18 L62 26 M62 18 L54 26', class: 'tl-x' }));
    }
    if (kind === 'around') svg.appendChild(el('line', { x1: 62, y1: 22, x2: 98, y2: 22, class: 'tl-bar' }));   // a temporary situation around now
    if (kind === 'plan' || kind === 'decide_now') {   // going to: decided before; will: decided now (Murphy, Units 22-23)
      var from = kind === 'plan' ? 40 : 80;
      svg.appendChild(el('circle', { cx: from, cy: 22, r: 4, class: 'tl-head' }));
      svg.appendChild(el('path', { d: 'M' + from + ' 16 Q ' + ((from + 104) / 2) + ' 2 104 16', class: 'tl-x' }));
      svg.appendChild(el('path', { d: 'M' + 100 + ' 18 L' + 108 + ' 26 M' + 108 + ' 18 L' + 100 + ' 26', class: 'tl-x' }));
    }
    (TL_X[kind] || []).forEach(function (x) { svg.appendChild(el('path', { d: 'M' + (x - 4) + ' 18 L' + (x + 4) + ' 26 M' + (x + 4) + ' 18 L' + (x - 4) + ' 26', class: 'tl-x' })); });
    return svg;
  }
  function cellRich(c) {   // "description || example": the example on its own line, in italics; " ;; " = one more position with its own example (teacher, 28 October)
    var segs = String(c).split(' ;; ');
    return h('span', null, segs.map(function (seg, k) {
      var i = seg.indexOf('|| ');
      if (i < 0) return h('span', { class: 'rc-desc' }, richHl(seg));
      var d = seg.slice(0, i).trim();
      return h('span', { class: 'rc-seg' + (k ? ' more' : '') }, d ? h('span', { class: 'rc-desc' }, richHl(d)) : null, h('span', { class: 'rc-eg' }, richHl(seg.slice(i + 3))));
    }));
  }
  function cellHl(c) {   // a form-table cell; " ;; " = one more line
    var segs = String(c).split(' ;; ');
    return segs.length < 2 ? hl(c) : h('span', null, segs.map(function (x) { return h('span', { class: 'rc-line' }, hl(x)); }));
  }
  function badHl(t) {   // the wrong part of a wrong sentence: red and underlined, the rest plain
    var frag = document.createDocumentFragment();
    String(t || '').split(/\[\[|\]\]/).forEach(function (part, i) {
      if (!part) return;
      if (i % 2) { var b = document.createElement('b'); b.className = 'bad-hl'; b.textContent = part; frag.appendChild(b); } else frag.appendChild(nounHl(part, function (x) { return document.createTextNode(x); }));
    });
    return frag;
  }
  function ruleCard2(v, lv, watch) {
    var parts = [];
    var T = lv ? { form: 'Kā to veido', rule: 'Noteikums', bad: 'Biežākās kļūdas', use: 'Kad to lieto', watch: 'Uzmanies' } : { form: 'How to make it', rule: 'The rule', bad: 'Typical mistakes', use: 'When we use it', watch: 'Watch out' };
    if (v.key) {   // the one thing to remember, first; one point per line (teacher, 17 December)
      var pts = String(v.key).split(/;\s+|(?<=[.?!])\s+(?=[*A-ZĀČĒĢĪĶĻŅŠŪŽ])/).map(function (x) { x = x.replace(/[.;]\s*$/, '').trim(); return x.charAt(0).toUpperCase() + x.slice(1); }).filter(Boolean);
      parts.push(pts.length > 1 ? h('ul', { class: 'rc-main' }, pts.map(function (x) { return h('li', null, richHl(x)); })) : h('p', { class: 'rc-main' }, richHl(v.key)));
    }
    var ruleCols = v.choice && /^(form|forma|examples?|piemēri|piemērs|when|kad|meaning|nozīme)$/i.test(String(v.choice.cols[0]).trim());   // a table of rules, not of forms
    parts.push(h('h3', { class: 'rc-h' }, v.head || (ruleCols ? T.rule : T.form)));
    if (v.table) {
      parts.push(h('div', { class: 'rc-scroll rc-wide' + (v.table.plain ? ' rc-keep' : '') }, h('table', { class: 'rc-table' + (v.table.plain ? ' rc-plain' : '') },
        h('thead', null, h('tr', null, h('th', null, ''), v.table.cols.map(function (c, i) { return h('th', { class: 'c' + i }, c); }))),
        h('tbody', null, v.table.rows.map(function (r) {
          return h('tr', null, h('th', { scope: 'row' }, richHl(r[0])), r.slice(1).map(function (c, i) { return h('td', { class: 'c' + i }, cellHl(c)); }));
        })))));
      parts.push(h('div', { class: 'rc-stack' + (v.table.plain ? ' rc-plain' : '') }, v.table.cols.map(function (c, i) {   // the same table for a phone: one block per column
        return h('div', { class: 'rc-col c' + i }, h('div', { class: 'rc-col-h' }, c), v.table.rows.map(function (r) {
          return h('div', { class: 'rc-col-r' }, h('span', { class: 'who' }, richHl(r[0])), h('span', null, cellHl(r[i + 1])));
        }));
      })));
      if (v.table.short) parts.push(h('p', { class: 'rc-note' }, richHl(v.table.short)));
    }
    if (v.choice) {
      var plainLen = function (c) { return String(c).replace(/\[\[|\]\]|\*|\{\{|\}\}/g, '').split(/ ;; |\|\| /).reduce(function (m, x) { return Math.max(m, x.trim().length); }, 0); };
      var keep = v.choice.stack !== 'rows' && v.choice.cols.length <= 2 && v.choice.cols.every(function (c) { return String(c).length <= 15; }) && v.choice.rows.every(function (r) { return r.slice(1).every(function (c) { return plainLen(c) <= 40; }); });   // short cells: the side-by-side table also on a phone (teacher, 17 December)
      parts.push(h('div', { class: 'rc-scroll rc-wide' + (keep ? ' rc-keep' : '') }, h('table', { class: 'rc-table rc-choice' },
        h('thead', null, h('tr', null, h('th', null, ''), v.choice.cols.map(function (c) { return h('th', { class: 'big' }, c); }))),
        h('tbody', null, v.choice.rows.map(function (r) {
          return h('tr', null, h('th', { scope: 'row' }, richHl(r[0])), r.slice(1).map(function (c) { return h('td', null, cellRich(c)); }));
        })))));
      if (keep) { /* no stacked copy */ } else if (v.choice.stack === 'rows') {   // phone: one block per row, the form and its example together (teacher, 2 November); a row without a label goes on with the group above
        var groups = [];
        v.choice.rows.forEach(function (r) {
          if (r[0] || !groups.length) groups.push({ label: r[0], rows: [] });
          groups[groups.length - 1].rows.push(r);
        });
        parts.push(h('div', { class: 'rc-stack' }, groups.map(function (g) {
          return h('div', { class: 'rc-col' }, g.label ? h('div', { class: 'rc-col-h big' }, richHl(g.label)) : null, g.rows.map(function (r) {
            return h('div', { class: 'rc-row-b' }, r.slice(1).map(function (c, i) { return h('div', { class: i ? 'rc-row-eg' : 'rc-row-d' }, cellRich(c)); }));
          }));
        })));
      } else parts.push(h('div', { class: 'rc-stack rc-ch' }, v.choice.cols.map(function (c, i) {
        return h('div', { class: 'rc-col' }, h('div', { class: 'rc-col-h big' }, c), v.choice.rows.filter(function (r) { return String(r[i + 1] || '').trim(); }).map(function (r) {   // an empty cell is no row on a phone
          return h('div', { class: 'rc-col-r' }, h('span', { class: 'who' }, richHl(r[0])), h('span', null, cellRich(r[i + 1])));
        }));
      })));
      if (v.choice.note) parts.push(h('p', { class: 'rc-note' }, richHl(v.choice.note)));
    }
    if (v.uses && v.uses.length) {
      parts.push(h('h3', { class: 'rc-h' }, T.use));
      v.uses.forEach(function (u) {
        parts.push(h('div', { class: 'rc-use' },
          h('div', { class: 'rc-use-top' }, h('div', null, h('b', { class: 'rc-use-t' }, richHl(u.t)),
            u.s && u.s.length ? h('div', { class: 'rc-sig' }, u.s.map(function (x) { return h('span', { class: 'chip' }, x); })) : null),
            u.tl ? timeline(u.tl, lv) : null),
          h('ul', { class: 'rc-ex' }, (u.ex || []).map(function (x) {   // "✗ ..." = a wrong example, in red
            if (x.indexOf('✗ ') === 0) return h('li', { class: 'rc-ex-bad' }, h('span', { class: 'mk', 'aria-label': lv ? 'nepareizi' : 'wrong' }, '✗ '), h('em', null, badHl(x.slice(2))));
            var sp = /^([AB]): /.exec(x);   // a dialogue: the speaker as a label (teacher, 29 October)
            if (sp) return h('li', { class: 'rc-dlg' }, h('b', { class: 'rc-sp' }, sp[1] + ':'), ' ', h('em', null, hl(x.slice(3))));
            return h('li', null, h('em', null, hl(x)));
          }))));
      });
    }
    if (v.mistakes && v.mistakes.length) {
      parts.push(h('h3', { class: 'rc-h' }, T.bad));
      parts.push(h('div', { class: 'rc-bad' }, v.mistakes.map(function (m) {
        var marked = m[0].indexOf('[[') >= 0;   // the changed words are marked: no strike-through, only those words coloured
        return h('div', { class: 'rc-pair' + (marked ? ' marked' : '') }, h('span', { class: 'no' }, h('span', { class: 'mk', 'aria-label': lv ? 'nepareizi' : 'wrong' }, '✗'), marked ? h('em', null, badHl(m[0])) : h('s', null, m[0])),
          h('span', { class: 'yes' }, h('span', { class: 'mk', 'aria-label': lv ? 'pareizi' : 'right' }, '✓'), marked ? h('em', null, hl(m[1])) : m[1]),
          m[2] ? h('span', { class: 'rc-why' }, richHl(m[2])) : null);   // why Latvian speakers make this mistake
      })));
    }
    if (watch && watch.length) parts.push(h('div', { class: 'watch' }, h('b', null, '⚠ ', T.watch), h('ol', null, watch.map(function (x) { return h('li', null, richHl(x)); }))));
    if (v.rel && v.rel.length && state.meta) {   // related topics open their own card; at the end, above the practice button (teacher, 17 December)
      var relGroup = function (k, label) {
        var items = v.rel.filter(function (r) { return !k || r.k === k; }).map(function (r) { return skillById(r.id); }).filter(Boolean)
          .map(function (sk, i) { return [sk, i]; }).sort(function (a, b) { var x = (a[0].levels || [''])[0] || '', y = (b[0].levels || [''])[0] || ''; return x < y ? -1 : x > y ? 1 : a[1] - b[1]; }).map(function (p) { return p[0]; });   // easiest first
        if (!items.length) return null;
        return h('span', { class: 'rc-rel-g' }, h('span', { class: 'rc-rel-l' }, label), items.map(function (sk) {
          var lvl = (sk.levels && sk.levels[0] || '').slice(0, 2);
          return h('a', { class: 'rc-rel-a', href: '#', onclick: function (e) { e.preventDefault(); openRuleLink(sk.id, lv); } }, sk.label.split(/[:(]/)[0].trim(), lvl ? h('span', { class: 'rc-rel-lvl' }, lvl) : null);
        }));
      };
      parts.push(h('div', { class: 'rc-rel' }, relGroup(null, lv ? 'Saistītās tēmas:' : 'Related topics:')));
    }
    return h('div', { class: 'rulecard rc2' }, parts);
  }
  function ruleCard(s, lv) {
    var r = lv && s.rule_lv ? s.rule_lv : s.rule, l = lv && s.rule_lv;
    if (r.v2) return ruleCard2(r.v2, !!l, r.watch);
    return h('div', { class: 'rulecard' },
      h('b', { style: 'color:var(--text)' }, l ? 'Kā to veido' : 'How to make it'), h('div', { class: 'formulas' }, r.form.map(formulaRow)),
      h('b', { style: 'color:var(--text)' }, l ? 'Kad to lieto' : 'When we use it'), h('ul', null, r.use.map(function (x) { return h('li', null, UI.rich(x)); })),
      r.watch && r.watch.length ? h('div', { class: 'watch' }, h('b', null, '⚠ ', l ? 'Uzmanies' : 'Watch out'), h('ol', null, r.watch.map(function (x) { return h('li', null, UI.rich(x)); }))) : null,
      h('p', { class: 'small' }, h('b', null, l ? 'Signālvārdi: ' : 'Signal words: '), UI.rich(r.signals)),
      h('div', { class: 'ex' }, h('b', null, l ? 'Piemērs: ' : 'Example: '), UI.rich(s.rule.example)));
  }

  // ───────── summary ─────────
  function fixNowOffer(s, n) {
    track('fix_now', 'offer');
    var ok = h('button', { type: 'button', class: 'btn fix-ok' }, 'Fix now', icon('arrow'));
    var later = h('button', { type: 'button', class: 'btn ghost' }, 'Later');
    var m = UI.modal(h('div', { class: 'fixnow' },
      h('div', { class: 'fixnow-ic', 'aria-hidden': 'true' }, icon('refresh')),
      h('h2', null, "Let's fix these right away"),
      h('p', null, (n === 1 ? 'You made 1 mistake.' : 'You made ' + n + ' mistakes.') + ' Try similar questions now: ', h('b', null, '+5 XP'), ' for each one you fix.'),
      h('div', { class: 'row fixnow-btns' }, later, ok)));   // Later on the left like Skip, the forward button on the right (teacher, 15 December)
    later.addEventListener('click', function () { track('fix_now', 'later'); m.close(); });
    ok.addEventListener('click', function () {
      ok.disabled = true; track('fix_now', 'ok');
      api('session/start', { source: 'fix_now', from: s.session_id }).then(function (r) { m.close(); state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
        .catch(function (e) { m.close(); UI.toast(e.message); });
    });
  }

  /** After the main questions (teacher, 16 December): the row of dots, the wrong ones pop like bubbles and come up again at the end; no words. */
  function popRow(fr, then) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var step = reduce ? 0.05 : 0.35, dots = [], k = 0, done = false;
    fr.main.forEach(function (m) {
      var d = h('span', { class: 'dot' + (m.r === 's' ? ' skip' : m.r === 'g' ? ' good' : ' bad pop'), 'aria-hidden': 'true' }, String(m.n + 1));
      if (m.r === 'r') { d.style.animationDelay = (0.3 + step * k) + 's'; setTimeout(function () { Sound.play('pop'); }, (300 + step * 1000 * k)); k++; }
      dots.push(d);
    });
    var t0 = 0.3 + step * k + (reduce ? 0 : 0.25);
    fr.fix.forEach(function (f, i) {
      var d = h('span', { class: 'dot bad born', 'aria-hidden': 'true' }, String(f.n + 1));
      d.style.animationDelay = (t0 + step * i) + 's';
      setTimeout(function () { Sound.play('pop'); }, (t0 + step * i) * 1000);
      dots.push(d);
    });
    var go = function () { if (done) return; done = true; then(); };
    var row = h('div', { class: 'dots poprow', role: 'img', 'aria-label': fr.fix.length === 1 ? 'One question comes back at the end' : fr.fix.length + ' questions come back at the end' }, dots);
    show(h('div', { class: 'popscreen', onclick: go }, row));
    setTimeout(go, (t0 + step * fr.fix.length) * 1000 + (reduce ? 400 : 900));
  }

  /** The row of dots in the summary: right, skipped, and the mistakes at the end (fixed, or back tomorrow). */
  function fixRowCard(s) {
    var fr = s.fixrow; if (!fr || !fr.main.length) return null;
    var moved = {}; fr.fix.forEach(function (f) { moved[f.n] = true; });
    var dots = [];
    fr.main.forEach(function (m) { if (!moved[m.n]) dots.push(h('span', { class: 'dot' + (m.r === 's' ? ' skip' : ' good'), 'aria-hidden': 'true' }, String(m.n + 1))); });
    fr.fix.forEach(function (f) { dots.push(h('span', { class: 'dot' + (f.st === 'fixed' ? ' fixed' : f.st === 'skipped' ? ' skip' : ' tom'), 'aria-hidden': 'true' }, String(f.n + 1))); });
    var skipped = fr.main.filter(function (m) { return m.r === 's'; }).length + fr.fix.filter(function (f) { return f.st === 'skipped'; }).length;
    var back = null;
    if (skipped && s.session_id) back = h('button', { type: 'button', class: 'btn ghost small', onclick: function () {
      back.disabled = true; track('skipped', 'back');
      api('session/start', { source: 'skipped', from: s.session_id }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
        .catch(function (e) { back.disabled = false; UI.toast(e.message); });
    } }, 'Back to skipped (' + skipped + ')');
    return h('div', { class: 'fixrow-card' }, h('div', { class: 'dots' }, dots), back);
  }

  function viewSummary() {
    var s = state.lastSummary;
    if (!s) { location.hash = '#/home'; return; }
    if (s.mode === 'placement') return summaryPlacement(s);   // the level test result is shown first, undisturbed: the invitation to make an account comes after a practice (teacher, 11 November)
    var advUnlock = (s.advent_doors || []).length || (s.advent_door && s.advent_door.open);
    // "Let's fix these right away" (teacher, 12 December): after a practice with mistakes (not the level test, not Second Chance itself),
    // a popup with OK / Later; OK starts a short Second Chance with only these mistakes, +5 XP for each one fixed. Both answers are counted.
    var wrongNow = (s.wrong_list || []).filter(function (w) { return w.given && !w.skipped; }).length;   // skipped tasks are not offered (the popup said 1 mistake, OK found none; teacher, 15 December)
    var offerFix = wrongNow > 0 && !s.comeback && !advUnlock && s.session_id && !s.fixrow;   // fixed already at the end of the row (teacher, 16 December)
    if (offerFix) setTimeout(function () { if (location.hash === '#/summary') fixNowOffer(s, wrongNow); }, 600);
    else if (!advUnlock) setTimeout(function () { if (location.hash === '#/summary') guestInvite(false); }, 700);   // the door popup comes first (teacher, 2 December)
    var nodes = [], advNodes = [];
    // a practice that unlocks a door (the door's own practice or any other, teacher 2 December): a popup, then the learner opens it in the calendar
    var unlockedNow = (s.advent_doors || []).concat(s.advent_door && s.advent_door.open ? [s.advent_door] : []);
    if (s.advent_door && !s.advent_door.open) {
      var ad = s.advent_door, again = null;
      again = h('button', { type: 'button', class: 'btn small', onclick: function () {
        again.disabled = true;
        api('session/start', { source: 'advent', day: ad.day }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
          .catch(function (e) { again.disabled = false; UI.toast(e.message); });
      } }, 'Try again');
      advNodes.push(h('div', { class: 'card pad-s cal-card', style: 'margin-bottom:16px' }, h('div', { class: 'row between', style: 'flex-wrap:nowrap;gap:12px' },
        h('div', null, h('b', { class: 'cal-title' }, 'Door ' + ad.day + ' is still locked'),
          h('div', { class: 'small cal-line' }, 'You got ' + ad.correct + ' of 10 right. You need ' + ad.pass + '.')), again)));
    }
    // Advent: what the last 10 answers still need, and "Do 3 more" (teacher, 6 December)
    if (!unlockedNow.length && !s.advent_door && s.advent_left && s.advent_left.need > 0) {
      var al = s.advent_left, more = null;
      more = h('button', { type: 'button', class: 'btn small', style: 'white-space:nowrap', onclick: function () {
        more.disabled = true;
        api('session/start', { mode: 'practice', skills: al.skills || [], level: al.level, length: al.need, source: 'advent_more' }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
          .catch(function (e) { more.disabled = false; UI.toast(e.message); });
      } }, 'Do ' + al.need + ' more');
      var alLine = al.answers >= al.len ? 'Your last ' + al.len + ' answers: ' + al.correct + ' right. You need ' + al.pass + '.'
        : 'Answers so far: ' + al.answers + ', ' + al.correct + ' right. ' + al.pass + ' of ' + al.len + ' right open the door.';
      advNodes.push(h('div', { class: 'card pad-s cal-card', style: 'margin-bottom:16px' }, h('div', { class: 'row between', style: 'flex-wrap:nowrap;gap:12px' },
        h('div', null, h('b', { class: 'cal-title' }, (al.today ? "Today's door" : 'Door ' + al.day) + ': almost there'),
          h('div', { class: 'small cal-line' }, alLine)), more)));
    }
    // every door up to today is already open or unlocked: this practice could not open one, so say why (teacher, 15 December)
    if (!unlockedNow.length && !s.advent_door && s.advent_left && s.advent_left.all_done) {
      var wt = s.advent_left.waiting || [];
      var wtBtn = wt.length ? h('button', { type: 'button', class: 'btn small', style: 'white-space:nowrap', onclick: function () { state.goAdvent = true; location.hash = '#/home'; } }, 'Open calendar') : null;
      advNodes.push(h('div', { class: 'card pad-s cal-card', style: 'margin-bottom:16px' }, h('div', { class: 'row between', style: 'flex-wrap:nowrap;gap:12px' },
        h('div', null, h('b', { class: 'cal-title' }, wt.length ? (wt.length === 1 ? 'Door ' + wt[0] + ' is waiting for you' : 'Doors ' + wt.join(', ') + ' are waiting for you') : 'All doors up to today are open'),
          h('div', { class: 'small cal-line' }, wt.length ? (wt.length === 1 ? 'You unlocked it earlier. Open it in the Advent calendar.' : 'You unlocked them earlier. Open them in the Advent calendar.') : (s.advent_left.last ? 'You opened the whole calendar. Well done!' : 'A new door opens tomorrow.'))), wtBtn)));
    }
    if (unlockedNow.length) {
      var days = unlockedNow.map(function (d) { return d.day; });
      var doorWord = days.length === 1 ? 'door ' + days[0] : 'doors ' + days.join(' and ');
      var toCal = function () { state.goAdvent = true; location.hash = '#/home'; };
      var calCard;
      advNodes.push(calCard = h('div', { class: 'card pad-s cal-card', style: 'margin-bottom:16px' }, h('div', { class: 'row between', style: 'flex-wrap:nowrap;gap:12px' },
        h('div', null, h('b', { class: 'cal-title' }, 'You unlocked ' + doorWord + '!'),
          h('div', { class: 'small cal-line' }, 'Open it in the Advent calendar.')),
        h('button', { type: 'button', class: 'btn small', style: 'white-space:nowrap', onclick: toCal }, 'Advent calendar'))));
      // "Congratulations" as a notice at the bottom that leaves the result free (teacher's tester, 3 December: the popup covered it)
      if (!s.adventShown) {
        s.adventShown = true;
        setTimeout(function () {
          if (location.hash !== '#/summary') return;
          var old = document.querySelector('.cal-notice'); if (old) old.remove();
          // only one message (teacher, 12 December: the notice sat right on top of the green card that says the same):
          // the notice shows only while the green card is off screen, and goes when the card comes into view
          var seen = function () { if (!calCard || !calCard.isConnected) return false; var r = calCard.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; };
          if (seen()) return;
          var note = h('div', { class: 'cal-notice', role: 'status' },
            h('span', { class: 'cal-notice-pic' }, icon('unlock')),
            h('div', { class: 'cal-notice-txt' }, h('b', null, 'Congratulations!'), h('span', null, ' You have unlocked ' + doorWord + '.')),
            h('button', { type: 'button', class: 'btn small', onclick: function () { note.remove(); toCal(); } }, 'Advent calendar'),
            h('button', { type: 'button', class: 'cal-notice-x', 'aria-label': 'Close', onclick: function () { note.remove(); } }, '×'));
          document.body.appendChild(note);
          var onScroll = function () { if (seen()) { note.remove(); window.removeEventListener('scroll', onScroll); } };
          window.addEventListener('scroll', onScroll, { passive: true });
          window.addEventListener('hashchange', function rm() { note.remove(); window.removeEventListener('scroll', onScroll); window.removeEventListener('hashchange', rm); });
        }, 600);
      }
    }
    var fixed = s.fixed || 0;
    var headline = s.comeback
      ? (fixed ? 'Great job! ' + plural(fixed, 'mistake', 'mistakes') + ' fixed.' : (s.accuracy === 100 ? 'Great job! Checked again and still right.' : 'Good try. Keep practising these.'))
      : (s.accuracy >= 80 ? 'Great work!' : (s.accuracy >= 50 ? 'Good effort!' : 'Keep going – this is how you learn.'));
    // real progress only: topics where this session went clearly better than the learner's recent history
    var better = (s.by_skill || []).filter(function (k) { var now = pct(k.correct, k.n); return k.prev_accuracy !== null && k.prev_accuracy !== undefined && k.n >= 3 && now >= k.prev_accuracy + 10; });
    var wins = [];
    // no 'earlier mistake looks fixed' line in the summary (teacher, 15 November)
    better.forEach(function (k) { wins.push(h('li', null, icon('up'), k.label + ': ' + k.prev_accuracy + '% → ' + pct(k.correct, k.n) + '%')); });
    if (s.fixed_total && s.fixed_total > fixed) wins.push(h('li', null, icon('flame'), 'Fixed so far: ' + s.fixed_total));
    var fixedList = (s.fixed_list || []).length ? h('details', { class: 'fixed-list' }, h('summary', null, 'Fixed today: ' + s.fixed_list.length),   // which mistakes (teacher, 16 November)
      h('ul', { class: 'clean' }, s.fixed_list.map(function (f) { return h('li', null, h('span', { class: 'small muted' }, f.skill + ': '), UI.rich(f.text)); }))) : null;
    // what to repeat comes first (teacher's tester, 3 December: "Still to fix: 1" did not say it was one mistake to practise again)
    var here = s.comeback ? 0 : (s.open_here || 0), other = Math.max(0, (s.open_after || 0) - here), repeatBox = null;
    if (!s.bonus && (here || s.open_after)) {
      var practised = (s.by_skill || []).map(function (k) { return k.id; }), one = practised.length === 1;
      repeatBox = h('div', { class: 'repeat-box' },
        here ? h('div', null,
          // "Practise this rule again" is gone: the "Let's fix these right away" popup does it (teacher, 12 December)
          h('div', { class: 'small muted' }, (here === 1 ? 'One mistake' : here + ' mistakes') + (one ? ' on this rule ' : ' on these rules ') + (here === 1 ? 'waits' : 'wait') + ' in Second Chance.')) : null,
        other ? h('p', { class: 'row', style: 'gap:12px;margin:' + (here ? '12px' : '0') + ' 0 0' },
          h('span', { class: 'small muted' }, (here ? 'Other topics: ' : 'Mistakes still to fix: ') + plural(other, 'mistake', 'mistakes') + ' in Second Chance.'),
          comebackButton('btn small ghost fn-chance', 'Second Chance')) : null);
    }
    nodes.push(h('div', { class: 'card', style: 'margin-bottom:16px' },
      h('div', { class: 'label' }, s.comeback ? 'Second Chance' : 'Practice finished'), h('h1', null, headline),
      fixRowCard(s),
      repeatBox,
      h('p', { class: 'quip' }, quip(s.accuracy)),
      wins.length ? h('ul', { class: 'clean wins' }, wins) : null,
      fixedList,
      (s.comeback || fixed) ? h('p', { class: 'today' }, h('b', null, 'Today: '), plural(fixed, 'mistake', 'mistakes') + ' fixed', s.locked ? ', ' + s.locked + ' checked again' : '', s.next_topic ? [' · ', h('b', null, 'Next time: '), s.next_topic] : (s.open_after ? ' · more mistakes are waiting' : s.review_due ? ' · another earlier mistake is ready to check again' : ' · no open mistakes right now')) : null,
      s.bonus ? bonusCard(s) : null,
      h('div', { class: 'grid g3' },
        h('div', null, h('div', { class: 'big' }, s.correct + '/' + s.n), h('div', { class: 'muted small' }, 'correct')),
        h('div', null, (function () { var b = h('div', { class: 'big xp-count' }, '+' + s.xp); countUp(b, s.xp); return b; })(), h('div', { class: 'muted small' }, 'XP points')),
        h('div', null, h('div', { class: 'big' }, s.accuracy + '%'), h('div', { class: 'muted small' }, 'accuracy')))));
    var ps = s.pathStep;
    if (!ps) try { var q = JSON.parse(localStorage.getItem('ef_pathstep') || 'null'); if (q && q.sid == s.session_id) ps = q.step; } catch (e) {}
    state.lastPathStep = ps || null;
    if (ps && s.n >= 5) markDoneToday(ps);   // Home then offers the next step, as "Next topic" below does (teacher, 15 December)   // Home shows "Step N done! Next: …" once (teacher, 12 December)
    // the wrong answers of this practice, to look at again (teacher's tester, 3 December)
    var wl = s.wrong_list || [];
    if (wl.length) {
      var lvw = state.user.lang === 'lv';
      nodes.push(h('details', { class: 'card wrong-review', style: 'margin-bottom:16px' },
        h('summary', null, h('b', null, 'Your wrong answers (' + wl.length + ')'), h('span', { class: 'small muted' }, wl.length === 1 ? ' · look at it again' : ' · look at them again')),
        h('ol', { class: 'wrong-list' }, wl.map(function (w) {
          return h('li', null, h('div', { class: 'wl-q' }, UI.rich(w.q)),
            h('div', { class: 'wl-given' }, h('span', { class: 'small muted' }, 'You: '), w.given ? UI.rich(w.given) : h('i', null, 'skipped')),
            h('div', { class: 'wl-show' }, h('span', { class: 'small muted' }, 'Answer: '), UI.rich(w.show)),
            (lvw && w.why_lv) || w.why ? h('div', { class: 'wl-why small' }, UI.rich(lvw && w.why_lv ? w.why_lv : w.why)) : null);
        }))));
    }
    nodes = nodes.concat(advNodes);   // the Advent card after the result, not over it (teacher's tester, 3 December)
    if (!s.comeback) nodes.push(nextActions(s, ps));   // one clear choice (teacher, 3 November): try again / try harder / next topic
    nodes.push(h('div', { class: 'card summary-cheer' }, funLine(s.accuracy >= 80, false, 'same')));
    nodes.push(reminderCard());
    nodes.push(h('div', { class: 'row' }, homeLink()));
    show(h('div', { class: 'sess summary', style: 'max-width:860px' }, nodes));
  }

  /** A short, light line about the result (teacher, 3 November: earned dopamine and a bit of humour). */
  function quip(acc) {
    // "Flawless" only for a result with no mistakes (teacher's tester, 3 December: it showed at 18/20)
    var L = acc >= 100 ? ['Flawless. Suspiciously flawless.', 'Not a single mistake. Your grammar is showing off.', 'That was a grammar victory lap.']
      : acc >= 90 ? ['Murphy would be proud.', 'Very nearly perfect. Look at the one or two that got away.', 'Strong work. Just a couple to look at again.']
      : acc >= 75 ? ['Solid work. Your brain did push-ups.', 'Nearly perfect. Nearly is the fun part.', 'Good stuff. A few rules are still negotiating.']
      : acc >= 50 ? ['Halfway there, and halfway is a real place.', 'Mistakes today, muscles tomorrow.', 'Your brain is rewiring. It makes a little noise.']
      : ['Tough round. That is how brains grow.', 'Every mistake here is one you will not make later.', 'Grammar 1, you 0. Rematch?'];
    return L[Math.floor(Math.random() * L.length)];
  }

  /** What next after a practice (teacher, 3 November): one topic under 75% → Try again (same level); one topic at 75%+ → Try harder
      (the next level of that topic, if it has tasks) or Next topic; a mixed session → Next topic only. Next topic = My learning path. */
  /** Steps practised today (a step session to the end), so Home and the summary agree on what comes next (teacher, 15 December). */
  function doneToday() {
    try { var v = JSON.parse(localStorage.getItem('ef_donesteps') || 'null'); return v && v.day === new Date().toDateString() ? v.ids : []; } catch (e) { return []; }
  }
  function markDoneToday(id) {
    try { var ids = doneToday(); if (ids.indexOf(id) < 0) ids.push(id); localStorage.setItem('ef_donesteps', JSON.stringify({ day: new Date().toDateString(), ids: ids })); } catch (e) {}
  }
  /** The step to offer: the recommended one, or, if it was practised today, the next open one after it (as "Next topic" in the summary). */
  function nextStep(p, also) {
    var steps = p.steps || [], skip = doneToday().concat(also ? [also] : []);
    var st = steps.find(function (x) { return x.id === p.current; });
    if (st && skip.indexOf(st.id) >= 0) st = steps.slice(steps.indexOf(st) + 1).find(function (x) { return !x.done && x.status !== 'likely' && skip.indexOf(x.id) < 0; }) || st;
    return st || null;
  }
  function nextActions(s, doneStep) {
    var card = h('div', { class: 'card next-act', style: 'margin-bottom:16px' }, h('h2', null, 'What next?'));
    var one = (s.skills || []).length === 1 ? s.skills[0] : null, sk = one ? skillById(one) : null;
    var btns = [];
    function go(btn, skills, levels, src) {
      btn.disabled = true;
      api('session/start', { mode: 'practice', skills: skills, levels: levels, length: 10, source: src }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
        .catch(function (e) { btn.disabled = false; UI.toast(e.message); });
    }
    if (sk && s.accuracy < 75) {
      var again = h('button', { type: 'button', class: 'btn' }, 'Try again', icon('arrow'));
      again.addEventListener('click', function () { track('next', 'again'); go(again, [one], [s.level], 'summary'); });
      btns.push(again);
    } else if (sk && s.accuracy >= 75) {
      var lvls = sk.levels || [], up = lvls[lvls.indexOf(s.level) + 1];
      if (up) {
        var harder = h('button', { type: 'button', class: 'btn' + '' }, 'Try harder', icon('up'));
        harder.addEventListener('click', function () { track('next', 'harder'); go(harder, [one], [up], 'summary'); });
        btns.push(harder);
      }
    }
    var nextSlot = h('span');
    btns.push(nextSlot);
    card.append(h('div', { class: 'row', style: 'gap:10px;flex-wrap:wrap' }, btns));
    api('path').then(function (p) {   // Next topic: the recommended step; if that is the step just practised, the next open one
      var ids = p.steps.map(function (x) { return x.id; });
      var nx = p.steps.find(function (x) { return x.id === p.current; });
      if (nx && nx.id === doneStep) nx = p.steps.slice(ids.indexOf(doneStep) + 1).find(function (x) { return !x.done && x.status !== 'likely'; }) || null;
      else if (nx) nx = nextStep(p, doneStep);   // the same choice Home makes
      if (!nx) { if (btns.length === 1) card.remove(); return; }
      var b = h('button', { type: 'button', class: btns.length > 1 ? 'btn ghost' : 'btn' }, 'Next topic: ' + nx.label, icon('arrow'));
      b.addEventListener('click', function () { track('next', 'topic'); startPathStep(b, nx); });
      nextSlot.replaceWith(b);
    }).catch(function () { nextSlot.remove(); if (btns.length === 1) card.remove(); });
    return card;
  }

  /** After Second Chance: 1 or 2 optional bonus questions for double XP (teacher's rule). Skipping is fine and says so. */
  function bonusCard(s) {
    var card = h('div', { class: 'card pad-s fn-bonus', style: 'margin:12px 0' });
    var go = h('button', { class: 'btn small', type: 'button' }, 'Try it');
    var no = h('button', { class: 'btn ghost small', type: 'button' }, 'Enough for today');
    go.addEventListener('click', function () {
      go.disabled = no.disabled = true; go.textContent = 'Starting…';
      track('bonus');
      api('session/bonus', { session_id: s.session_id }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
        .catch(function (e) { go.disabled = no.disabled = false; go.textContent = 'Try it'; UI.toast(e.message); });
    });
    no.addEventListener('click', function () { card.replaceChildren(h('b', { style: 'color:var(--text)' }, 'Done for today – well done!')); });
    card.append(h('div', { class: 'row between', style: 'gap:12px' },
      h('div', null, h('b', { style: 'color:var(--text)' }, 'Bonus: ' + plural(s.bonus, 'question', 'questions')), h('div', { class: 'small muted' }, 'Double XP')),
      h('span', { class: 'row', style: 'gap:8px' }, go, no)));
    return card;
  }

  function summaryPlacement(s) { show(h('div', { class: 'sess', style: 'max-width:860px' }, placementReport(s, true))); }

  function placementReport(s, fresh) {
    var nodes = [];
    var found = String(lv(s.overall_level)).slice(0, 2);   // the result as a big level on a dark card, the ladder under it, one gold button (teacher, 28 October)
    nodes.push(h('div', { class: 'card focus hero-card', style: 'margin-bottom:16px' },
      h('div', { class: 'hero-cheer' }, fresh ? 'Placement test finished' : 'Placement result'),
      h('div', { class: 'lvbig' }, lvTop(s.overall_level), h('small', null, 'your level')),
      (s.ladder && s.ladder.length) ? h('div', { class: 'ladder' }, s.ladder.map(function (l) { return h('span', { class: l.level === found ? 'on' : '' }, lvTop(l.level), h('b', null, l.correct + '/' + l.n)); })) : null,
      firstStep(s, fresh),
      h('div', { class: 'hero-stats' }, h('span', null, icon('check'), h('b', null, s.correct + ' / ' + s.n), ' correct')),
      (s.sure === 'rough' && s.n < 20) ? h('p', { class: 'small muted' }, 'A short test gives a rough level. The Full test is more exact.') : h('p', { class: 'small muted' }, 'A guide, not an exam grade.'),
      s.overall_level === 'C1.2' ? h('p', { class: 'small muted' }, 'This is the top level in the app.') : null,
      (s.overall_level === 'A2.1' && !s.basics) ? h('p', { class: 'small muted' }, 'A2 is the first level here. Ask your teacher about easier material.') : null));
    // what the learner already knows, and where we start (teacher, 12 November, S3 A)
    var strong = s.strong || [], start = (s.gaps || []).slice(0, 2);
    if (strong.length || start.length) nodes.push(h('div', { class: 'card', style: 'margin-bottom:16px' },
      strong.length ? h('div', null, h('h2', { style: 'margin:0 0 6px' }, 'You already know'),
        h('ul', { class: 'knowlist' }, strong.map(function (t) { return h('li', null, icon('check'), ' ', t.label, h('span', { class: 'small muted' }, ' · ' + lv(t.level))); }))) : null,
      start.length ? h('div', { style: strong.length ? 'margin-top:12px' : '' }, h('h2', { style: 'margin:0 0 6px' }, 'We start with'),
        h('ul', { class: 'knowlist' }, start.map(function (t) { return h('li', null, t.label, h('span', { class: 'small muted' }, ' · ' + lv(t.level))); }))) : null));
    var ng = s.gaps.length;
    if (s.basics) nodes.push(h('div', { class: 'card', style: 'margin-bottom:16px' }, h('div', { class: 'row between' },
      h('div', null, h('h2', { style: 'margin:0 0 4px' }, 'Start with A2 basics'), h('div', { class: 'small muted' }, 'Build the foundations first.')),
      h('button', { class: 'btn', onclick: function () { state.prefill = { skills: [], level: 'A2.1' }; location.hash = '#/practice'; } }, 'Practise A2'))));
    var weak = s.gaps.map(function (g) { return g.label; });
    var atLevel = s.n - s.correct - (s.parked || 0);   // missed above the level found: kept for later, not offered now
    var parkedNote = s.parked ? h('div', { class: 'small muted' }, plural(s.parked, 'harder question', 'harder questions') + ' you missed will come back when you practise that level.') : null;
    if (fresh && s.open_after && atLevel > 0) {
      nodes.push(h('div', { class: 'card fn-chance', style: 'margin-bottom:16px' }, h('div', { class: 'row between' },
        h('div', null, h('b', { style: 'color:var(--text)' }, plural(atLevel, 'mistake', 'mistakes') + ' at your level'), parkedNote,
          weak.length ? h('div', { class: 'small muted' }, 'Topics: ' + weak.join(', ') + '. A few questions cannot show a real gap; Second Chance does.') : null),
        comebackButton('btn small fn-chance', 'Second Chance'))));
    } else if (!s.basics && !(fresh && start.length)) {   // the start list above already says what comes next
      nodes.push(h('div', { class: 'card', style: 'margin-bottom:16px' }, h('h2', null, s.n > s.correct ? 'Keep building on your result' : 'All answers correct!'), h('p', { class: 'muted' }, s.n > s.correct ? (fresh ? 'Some answers were missed. Practice will help check which topics need another look.' : 'This is your saved test result. Open Second Chance on Home to see what needs checking now.') : 'Nothing was missed.'), parkedNote,
        h('a', { class: 'btn', href: '#/practice' }, 'Practise')));
    }
    if (!fresh) { var rt = retakeCard(); if (rt) nodes.push(rt); }
    nodes.push(h('div', { class: 'card summary-cheer' }, funLine(s.accuracy >= 80, false, 'same')));
    nodes.push(h('div', { class: 'row', style: 'margin-top:16px' }, homeLink()));
    return nodes;
  }

  /** Taking the level test again (teacher, 16 November): an old test (an earlier version, often too high) can be retaken at once,
   *  a new one after two weeks; each time with tasks the learner has not met. */
  function retakeCard() {
    var ps = state.dash && state.dash.placement_status;
    if (!ps || !ps.has) return null;
    var when = ps.retake_at ? new Date(ps.retake_at * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'long' }) : '';
    return h('div', { class: 'card', style: 'margin-bottom:16px' }, h('div', { class: 'row between' },
      h('div', null, h('h2', { style: 'margin:0 0 4px' }, 'Take the level test again'),
        h('div', { class: 'small muted' }, ps.old ? 'This result comes from an earlier version of the test, which often gave a level that was too high.'
          : (ps.can_retake ? 'New questions each time.' : 'You can take it again on ' + when + '. New questions each time.'))),
      ps.can_retake ? h('a', { class: 'btn', href: '#/placement', onclick: function () { track('retake', ps.old ? 'old' : 'due'); } }, 'Start the test') : null));
  }

  /** After the level test the first training is about a topic missed in the test (teacher, 12 November, S4 A): the explanation, then new sentences. */
  function firstStep(s, fresh) {
    var g = fresh && s.gaps && s.gaps[0];
    if (!g) return h('a', { class: 'btn', href: '#/practice', style: 'margin-top:4px' }, 'Start practising', icon('arrow'));
    var lvs = { A2: ['A2.1', 'A2.2'], B1: ['B1.1', 'B1.2'], B2: ['B2.1', 'B2.2'], C1: ['C1.1', 'C1.2'] }[g.level] || [s.overall_level];
    var b = h('button', { class: 'btn', style: 'margin-top:4px' }, 'Start with ' + g.label, icon('arrow'));
    var go = function () {
      track('first_step', g.id);
      api('session/start', { mode: 'practice', skills: [g.id], levels: lvs, length: 5, source: 'path', first_step: true })
        .then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; }).catch(fail);
    };
    b.addEventListener('click', function () {
      var m = s.first_mistake;
      if (!m) { b.disabled = true; go(); return; }
      // first the learner's own mistake: what they wrote, the right answer, why; then new sentences on the same topic (S4 A)
      var useLv = state.user.lang === 'lv' && m.why_lv;
      show(h('div', { class: 'sess', style: 'max-width:720px' },
        h('div', { class: 'card focus' },
          h('div', { class: 'label' }, g.label),
          h('h2', { style: 'margin:4px 0 12px' }, 'Your mistake in the test'),
          h('p', { class: 'q' }, UI.rich(m.q)),
          h('p', null, h('span', { class: 'small muted' }, 'You wrote: '), h('s', null, m.given || '—')),
          h('p', null, h('span', { class: 'small muted' }, 'Right answer: '), h('b', null, m.show)),
          h('div', { class: 'why' }, UI.rich(useLv ? m.why_lv : m.why)),
          h('button', { class: 'btn block', style: 'margin-top:16px', onclick: function (e) { e.currentTarget.disabled = true; go(); } }, 'Now try new sentences', icon('arrow')))));
    });
    return b;
  }

  function showPlacementReport(rep) { state.lastSummary = rep; show(h('div', { class: 'sess', style: 'max-width:860px' }, placementReport(rep, false))); }

  // ───────── rules ─────────
  // Topic tiles (teacher, 27 October): a short, funny sentence per topic, the form in gold; the same tiles on Rules and Practice
  var TILE_LINES = {
    present_simple: 'My cat **ignores** me every morning.', present_continuous: "I**'m not procrastinating**. I**'m researching**.",
    past_simple: 'I **fell asleep** during the meeting.', past_continuous: 'At 3 a.m. I **was** still **scrolling**.',
    present_perfect: "I**'ve eaten** all the biscuits. Sorry.", present_perfect_continuous: "I**'ve been learning** this grammar rule all week.",
    past_perfect: 'By midnight, the cake **had disappeared**.', future: "I**'m going to** start my diet on Monday.",
    present_simple_passive: 'Most emails **are written** by AI now.', past_simple_passive: 'My password **was changed** by my cat.',
    present_continuous_passive: 'You **are being watched**. By your smartwatch.', present_perfect_passive: 'The coffee machine **has been fixed**! Finally.',
    future_passive: 'The cake **will be eaten** by midnight.', modal_verbs: "You **should** go to bed. It's 2 a.m.",
    comparison: 'My phone knows me **better than** I do.', cond_zero: 'If I **open** Instagram, I **lose** an hour.',
    cond_first: 'If I **say** "five minutes", it**\'ll** be an hour.', cond_second: "If I **had** a euro for every typo, I**'d** be rich.",
    cond_third: 'If you **had told** me it was a video call, I **would have brushed** my hair.', cond_mixed: 'If I **had bought** Bitcoin in 2010, I **would be** rich now.',
    cond_advanced: 'I **wish** AI **could** tidy my desk.', rep_statements: 'He said he **would call** me.',
    rep_questions: 'He asked where the coffee **was**.', rep_verbs: 'The AI **refused** to write my essay. Rude.',
    ind_polite: 'Could you tell me where the cake **is**?', ind_advanced: "I don't know **what to say**.",
    used_to: 'I **used to** read books. Now I read comments.', articles: '**An** elephant walked into **a** café.',
    quantity: "There's **not enough** coffee in this world.", relative_clauses: 'I have a friend **who** talks to plants.',
    time_clauses: "I'll call you **when** I **wake up**.", adv_present: "I **love** my job. I**'m** just not **loving** this Monday.", adv_past: "I **had planned** a healthy dinner. Then I **walked** past the bakery.", adv_perfect: "It's only Tuesday, and I**'ve** already **spent** my weekly budget.", adv_will: "My laptop **won't** switch on. It **will** always do this before a deadline.", adv_can: "The diet starts on Monday. Today I **might as well** finish the cake.", adv_subj: "My cat **insists** that breakfast **be** served at five.", adv_agree: "The number of unread emails **has** reached 2,000. Each of them **says** 'urgent'.", adv_prep: "This is the meeting **in which** nothing was decided.", adv_part: "**Having eaten** the whole pizza, I started my diet.", adv_order: "**Never have I** regretted a nap.", active_passive: "The cookies **were eaten**. Nobody **ate** them, of course.", adv_art_one: "I'll be ready in **a** minute. Not **one** minute, obviously.", adv_art_gen: "I don't drink coffee. I'll have **a** coffee, though.", adv_art_names: "My cat thinks he's **a** Picasso. The walls disagree.", adv_art_time: "I go to work **by** bike. Well, **by** bus. OK, **by** car.", question_tags: "You love grammar, **don't you**?",
    subject_object_q: '**Who** ate my sandwich?', verb_patterns: 'I enjoy **doing** nothing.',
    more_modals: 'I **might** go to the gym tomorrow.', passive_modals: 'Some meetings **should be replaced** by emails.',
    causative: 'I **had** my CV **written** by AI. Oops.', two_objects: 'Give **me** the chocolate.',
    adj_ed_ing: "It's **confusing**. Even AI is **confused**.", adj_order: 'I wear my **comfortable old grey woollen** jumper to every video call.',
    adverbs: 'My colleague **hardly ever** works.', so_such: 'It was **such** a long meeting.',
    indefinite_pronouns: "I've got **nothing** to wear. Again.", dep_prepositions: "I'm good **at** sleeping.",
    agreement: 'Nobody **reads** the instructions.', irregular_plurals: '**Men** work hard. **Women** spend harder.',
    prep_time_place: 'See you **on** Friday **at** 8.',
    aux_verbs: '**Are** you listening? **Did** you hear me? **Have** you fallen asleep?',
    there_is: "**There's** a spider in the bath. **There are** two now.", too_to: "It's **too cold to** get up. My bed is warm **enough to** stay in.",
    should_have: "I **should have stopped** at one biscuit. Or two.",
    each_every: "**Every** guest **gets** a key. It rained **all** day.", prep_move: "She ran **into** the room and **across** the hall.",
    have_past: "I **had** a plan. **Did** I **have** a good plan? No, I **didn't**.", have_got: "**Have** you **got** a minute? No? **Do** you **have** a second?", cmp_ppc: "I**'ve been eating** biscuits all day. I**'ve eaten** twelve.", cmp_pres: "I **'m eating** salad today. I usually **eat** chocolate.", cmp_ps_pc: 'I **was eating** chocolate when my diet **started**.', cmp_pp_ps: "I**'ve been** to Paris. I **saw** the airport.",
    narrative: 'The party **had** already **finished** when I **arrived** in my best shirt.', narrative_b2: "He **was** out of breath. He**'d been running**.",
    articles_b1: '**The** rich get richer. **The** cat gets **the** sofa.',
    conj_basic: "I'm on a diet, **but** I eat cake **because** it's Monday.", conj_linkers: '**Although** I set three alarms, I woke up late **because of** my cat.',
    conj_clauses: 'I bought a treadmill **so that** I **could** dry my clothes on it.',
    conj_b2: 'I keep a spare charger at work **in case** my phone dies. **As a result**, my phone never dies.',
    unreal_time: "**It's high time** I **cleaned** my desk. But **I'd rather** you **didn't** watch."
  };
  function posterText(t) {   // **form** -> gold bold; the rest plain text (no markup from data becomes elements)
    return String(t || '').split('**').map(function (part, i) { return i % 2 ? h('b', null, part) : document.createTextNode(part); });
  }
  function topicTile(s, extra, badge) {
    var ai = state.meta.skills.findIndex(function (k) { return k.id === s.id; });   // each tile its own colour, like a poster wall
    return h('span', { class: 'ttile' + (extra ? ' ' + extra : '') },
      h('span', { class: 'ttile-art pat' + (Math.max(0, ai) % 8) }, h('span', { class: 'ttile-lv' }, badge || cardLevel(s)), h('span', { class: 'ttile-line' }, posterText(TILE_LINES[s.id] || s.label))),
      h('span', { class: 'ttile-nm' }, s.label.replace(/\s*[(:].*$/, '')),   // no "New" label on the tile: the New group says it (teacher, 3 November)
      tileProgress(s));
  }
  /** A new grammar point's tile (the New group): its level, its name and a "New" label. */
  function pointTile(p, i) {
    var a = lv(p.levels[0]), b = lv(p.levels[p.levels.length - 1]);
    return h('span', { class: 'ttile' },
      h('span', { class: 'ttile-art pat' + (i % 8) }, h('span', { class: 'ttile-lv' }, a === b ? a : a + '–' + b), h('span', { class: 'ttile-line' }, posterText(p.poster || p.label))),
      h('span', { class: 'ttile-nm' }, p.label));   // the New group says it is new (as for the topic tiles)
  }
  /** A new point's own card, with a button that practises only that point (source new_point). */
  /** The language flags in the top right corner of a rule card (teacher, 16 November): a flag shows the card in that language. */
  /** "+12 XP" rises from the feedback and the session XP counts up (teacher, 12 December: show the XP being added). */
  function xpFly(n) {
    var el = h('div', { class: 'xp-fly', 'aria-hidden': 'true' }, '+' + n + ' XP');
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1400);
  }
  /** A number counting up from 0 (the XP on the results page). */
  function countUp(el, to, ms) {
    var t0 = null; ms = ms || 900;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = '+' + to; return; }
    function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = '+' + Math.round(to * e); if (k < 1) requestAnimationFrame(step); else el.classList.add('xp-done'); }
    el.textContent = '+0'; setTimeout(function () { requestAnimationFrame(step); }, 350);
  }
  function cardFlags(reopen) {
    var lv = state.user.lang === 'lv';
    function flag(code) {
      var on = (code === 'lv') === lv;
      return h('button', { type: 'button', class: 'langbtn ' + code + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', 'aria-label': code === 'lv' ? 'Latviski' : 'English', title: code === 'lv' ? 'Latviski' : 'English', onclick: function () {
        if (on) return; state.user.lang = code; track('lang', code); api('account/profile', { lang: code }).catch(function () {}); reopen();
      } });
    }
    return h('span', { class: 'langswitch card-flags' }, flag('lv'), flag('en'));
  }
  /** The round close cross at the top right of a rule card popup (teacher, 16 December); the language flags sit left of it. */
  function cardClose(m) {
    return h('button', { type: 'button', class: 'card-x', 'aria-label': 'Close', title: 'Close', onclick: function () { m.close(); } }, '\u00d7');
  }
  function pointModal(p, inTask) {
    track('rule_card', (inTask ? 'task-point-' : 'point-') + p.id);
    var go = inTask ? h('span') : h('button', { class: 'btn', type: 'button' }, 'Practise', icon('arrow')), errBox = h('div');
    var m = UI.modal(h('div', null, h('div', { class: 'card-head' }, h('h2', null, h('span', { class: 'pill new-pill' }, 'New'), ' ', p.label), h('span', { class: 'card-tools' }, cardFlags(function () { m.close(); pointModal(p, inTask); }), cardClose({ close: function () { m.close(); } }))), ruleCard(p, state.user.lang === 'lv'), errBox,
      h('div', { class: 'row', style: 'margin-top:14px;gap:10px' }, go, h('button', { class: 'btn ghost', id: 'c' }, inTask ? 'Back to the task' : 'Close'))));
    m.el.classList.add('modal-wide');
    m.el.querySelector('#c').onclick = m.close;
    if (!inTask) go.onclick = function () {
      go.disabled = true;
      api('session/start', { mode: 'practice', point: p.id, skills: [p.skill], levels: p.levels, length: 10, source: 'new_point' }).then(function (r) {
        m.close(); state.sess = newSess(r.session, r.item); location.hash = '#/session';
      }).catch(function (e) { go.disabled = false; errBox.replaceChildren(h('div', { class: 'err', role: 'alert' }, e.message)); });
    };
  }
  /** The thin green line under a topic tile: progress in the topic; nothing for a topic not practised yet (teacher, 3 November). */
  function tileProgress(s) {
    var row = state.dash && state.dash.skills.find(function (k) { return k.id === s.id; });
    if (!row || !row.n) return null;
    return h('span', { class: 'ttile-prog', 'aria-label': 'Progress' }, h('i', { style: 'width:' + Math.max(4, Math.round(100 * (row.progress || 0))) + '%' }));
  }

  /** Grammar rules = the rule cards and the topic picker in one page (teacher, 16 December): a topic search, the levels All / A2 / B1 …,
   *  every area as a row that slides sideways (like an audiobook app), each tile with its level, a "?" button that opens the rule
   *  and the learner's progress line. Tapping a tile chooses it (a gold frame); a bar at the bottom shows the choice, the number
   *  of questions (5-20, 10 by default) and Start. "?" never chooses the tile. */
  function viewRules() {
    if (!state.dash && state.user.role !== 'teacher') return refreshDash().then(viewRules).catch(fail);   // the progress lines on the tiles
    var lv = state.user.lang === 'lv';
    var R = state.rulesPick || (state.rulesPick = { level: 'All', selected: {}, length: 10, query: '' });
    function flagBtn(code) {   // the same flags as under the feedback, no words: the language of the rule cards
      var on = (code === 'lv') === lv;
      return h('button', { type: 'button', class: 'langbtn ' + code + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', 'aria-label': code === 'lv' ? 'Latviski' : 'English', title: code === 'lv' ? 'Latviski' : 'English', onclick: function () {
        if (on) return; state.user.lang = code; track('lang', code); api('account/profile', { lang: code }).catch(function () {}); viewRules();
      } });
    }
    var toggle = h('span', { class: 'langswitch' }, flagBtn('lv'), flagBtn('en'));
    var FULL = state.meta.full_levels, SKC = state.meta.skill_counts || {};
    function fullOf(l) { return String(l || '').slice(0, 2); }
    var LVS = ['A2', 'B1', 'B2', 'C1'].filter(function (l) { return state.meta.skills.some(function (s) { return (SKC[s.id] || {})[l]; }); });
    if (R.level !== 'All' && LVS.indexOf(R.level) < 0) R.level = 'All';
    function chosenLevels() { return R.level === 'All' ? FULL.filter(function (l) { return LVS.indexOf(l) >= 0; }) : [R.level]; }
    function countAt(s) { return chosenLevels().reduce(function (n, l) { return n + ((SKC[s.id] || {})[l] || 0); }, 0); }
    function fold(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9' -]+/g, ' '); }
    function matches(text, words) {
      var hay = ' ' + fold(text).replace(/\s+/g, ' ');
      return words.every(function (w) { return hay.indexOf(' ' + w) >= 0 || (w.length > 3 && hay.indexOf(w) >= 0); });
    }
    var body = h('div'), bar = h('div', { class: 'rbar', hidden: true });
    function tile(s) {   // a topic tile: tap = choose; "?" = the rule
      var on = !!R.selected[s.id];
      var at = chosenLevels().filter(function (l) { return (SKC[s.id] || {})[l]; });
      var badge = R.level !== 'All' && at.length && at.indexOf(cardLevel(s)) < 0 ? at[0] : null;   // the level that will be practised
      var rule = h('button', { type: 'button', class: 'rtile-rule', 'aria-label': (lv ? 'Likums: ' : 'Rule: ') + s.label, title: lv ? 'Lasīt likumu' : 'Read the rule',
        onclick: function (e) { e.preventDefault(); e.stopPropagation(); rulesModal(s.id); } }, '?');
      var b = h('div', { class: 'rtile' + (on ? ' on' : ''), role: 'checkbox', tabindex: '0', 'aria-checked': on ? 'true' : 'false', 'aria-label': s.label },
        topicTile(s, null, badge), rule);
      function flip() { R.selected[s.id] = !R.selected[s.id]; if (!R.selected[s.id]) delete R.selected[s.id]; b.classList.toggle('on', !!R.selected[s.id]); b.setAttribute('aria-checked', R.selected[s.id] ? 'true' : 'false'); track('rules_pick', s.id); drawBar(); }
      b.addEventListener('click', flip);
      b.addEventListener('keydown', function (e) { if (e.target === b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); flip(); } });
      return b;
    }
    function row(title, items) {
      if (!items.length) return null;
      return h('section', { class: 'rrow' }, h('h2', null, title), h('div', { class: 'rslider' }, items));
    }
    function draw() {
      var words = fold(R.query).split(/\s+/).filter(Boolean).map(function (w) { return w.length > 5 ? w.replace(/(ing|ed|es|s)$/, '') : w; });
      var skills = state.meta.skills.filter(function (s) { return countAt(s) > 0; });
      var out = [];
      if (words.length) {   // the search looks in every area of the chosen level(s): topic names first, then the area names
        var found = skills.filter(function (sk) { return matches([sk.label].concat((skillById(sk.id) || sk).aka || []).join(' '), words); });
        if (!found.length) found = skills.filter(function (sk) { return matches((state.meta.areas.filter(function (a) { return a.id === sk.area; })[0] || {}).label || '', words); });
        found.sort(byCard);
        out.push(found.length ? row((lv ? 'Atrastas tēmas: ' : 'Topics found: ') + found.length, found.map(tile))
          : h('p', { class: 'muted', style: 'margin:18px 0' }, 'No topic found. Try one word, e.g. passive, conditional, article.'));
      } else {
        var ch = chosenLevels();
        var pts = (state.meta.new_points || []).filter(function (p) { return (p.levels || []).some(function (l) { return ch.indexOf(fullOf(l)) >= 0; }); });
        if (state.user.admin && R.newSets && R.newSets.length) out.push(newSetsRow(R.newSets));   // only the teacher who adds tasks (18 December)
        var newOnes = skills.filter(function (s) { return isNewTopic(s.id); }).sort(byNewest);
        out.push(row('New', newOnes.map(tile).concat(pts.map(function (p) {
          var all = state.meta.new_points || [];
          return h('button', { type: 'button', class: 'ttile-btn', onclick: function () { pointModal(p); } }, pointTile(p, all.indexOf(p)));
        }))));
        state.meta.areas.forEach(function (a) {
          out.push(row(a.label, skills.filter(function (s) { return inArea(s, a.id); }).sort(byCard).map(tile)));
        });
      }
      body.replaceChildren.apply(body, out.filter(Boolean));
      drawBar();
    }
    function newSetsRow(sets) {   // "New sets to check" (teacher, 18 December): tap a set = try its tasks as a learner does
      var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return h('section', { class: 'rrow nset-row' }, h('h2', null, 'New sets to check'),
        h('p', { class: 'small muted nset-note' }, 'Only you see this. Tap a set to try its tasks as a learner does. Your answers do not count.'),
        h('div', { class: 'rslider' }, sets.map(function (x, i) {
          var sk = skillById(x.skill), d = new Date(x.added * 1000), done = x.tried >= x.n;
          var b = h('button', { type: 'button', class: 'ttile-btn nset' + (done ? ' done' : ''), 'aria-label': 'Try the new set: ' + (sk ? sk.label : x.skill) + ', ' + String(x.level).slice(0, 2) },
            h('span', { class: 'ttile' },
              h('span', { class: 'ttile-art pat' + ((i + 2) % 8) }, h('span', { class: 'ttile-lv' }, String(x.level).slice(0, 2)), h('span', { class: 'ttile-line' }, h('b', null, x.n === 1 ? '1 new task' : x.n + ' new tasks'))),
              h('span', { class: 'ttile-nm' }, (sk ? sk.label : x.skill).replace(/\s*[(:].*$/, ''),
                h('span', { class: 'nset-sub' }, (done ? '✓ ' : '') + d.getDate() + ' ' + MON[d.getMonth()] + ' · ' + (done ? 'checked' : x.tried + ' of ' + x.n + ' tried')))));
          b.addEventListener('click', function () {
            b.disabled = true;
            api('session/start', { source: 'new_set', set: x.key }).then(function (r) { R.newSets = null; state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
              .catch(function (e) { b.disabled = false; UI.toast(e.message || 'Please try again.'); });
          });
          return b;
        })));
    }
    if (state.user.admin && !R.newSets) api('teacher/new-sets').then(function (r) { R.newSets = r.sets || []; if (R.newSets.length && !R.query) draw(); }).catch(function () {});
    var lenDrop = h('select', { class: 'ptop-len', 'aria-label': 'Number of questions', title: 'Number of questions', onchange: function (e) { R.length = +e.target.value; } },
      [5, 10, 15, 20].map(function (k) { return h('option', { value: String(k), selected: k === R.length }, String(k)); }));
    var startBtn = h('button', { class: 'btn', type: 'button' }, 'Start', icon('arrow'));
    function drawBar() {
      var ids = Object.keys(R.selected);
      bar.hidden = !ids.length;
      if (!ids.length) return;
      var names = ids.map(function (id) { var s = skillById(id); return s ? s.label.replace(/\s*[(:].*$/, '') : id; });
      bar.replaceChildren(h('div', { class: 'pbar-what' }, h('b', null, ids.length === 1 ? '1 topic' : ids.length + ' topics'), h('span', { class: 'small muted' }, names.join(' + '))), lenDrop, startBtn);
    }
    startBtn.addEventListener('click', function () {
      var ids = Object.keys(R.selected); if (!ids.length) return;
      // the levels: the chosen one, or (All) every level where these topics have questions
      var lvls = R.level !== 'All' ? [R.level] : FULL.filter(function (l) { return ids.some(function (id) { return (SKC[id] || {})[l]; }); });
      startBtn.disabled = true; startBtn.setAttribute('aria-busy', 'true');
      api('session/start', { mode: 'practice', skills: ids, levels: lvls, length: R.length, source: 'practice_page' }).then(function (r) {
        R.selected = {}; state.sess = newSess(r.session, r.item); location.hash = '#/session';
      }).catch(function (e) { startBtn.disabled = false; startBtn.removeAttribute('aria-busy'); UI.toast(e.message); });
    });
    var search = h('input', { type: 'search', class: 'topic-search', 'aria-label': 'Find a topic', placeholder: 'Search a topic, e.g. "used to"', autocomplete: 'off', spellcheck: 'false', value: R.query,
      oninput: function () { R.query = search.value.trim(); draw(); },
      onchange: function () { if (R.query) track('topic_search', R.query.slice(0, 40)); } });
    var levelRow = h('div', { class: 'seg lvseg', role: 'radiogroup', 'aria-label': 'Level' }, ['All'].concat(LVS).map(function (l) {
      var inp = h('input', { type: 'radio', name: 'rules-level', value: l, checked: l === R.level, onchange: function () { R.level = l; track('rules_level', l); draw(); } });
      return h('label', null, inp, h('span', null, l));
    }));
    draw();
    show(h('div', { class: 'rpage' }, h('div', { class: 'hello' }, h('div', null, h('div', { class: 'label' }, 'Practice'), h('h1', { style: 'margin:0' }, 'Grammar rules')), toggle),
      h('div', { class: 'search-wrap' }, icon('search'), search), levelRow,
      h('p', { class: 'small muted rhint' }, lv ? 'Pieskaries kartītēm, lai izvēlētos tēmas. ? atver likumu.' : 'Tap cards to choose topics. ? opens the rule.'),
      body, bar));
  }
  function openRuleLink(id, lv) {   // a related topic link on a rule card
    if (document.body.getAttribute('data-embed') === 'card') { location.href = 'card.html?' + (lv ? 'lang=lv&' : '') + 't=' + id + '#/card/' + id; return; }
    if (state.ruleModal) state.ruleModal.close();
    rulesModal(id, false);
  }
  function rulesModal(id, inTask, note) {
    var s = skillById(id);
    track('rule_card', note ? 'recap-' + id : inTask ? 'task-' + id : id);   // recap: shown by the app after mistakes (24 November)
    var go = inTask ? null : h('button', { class: 'btn', type: 'button' }, 'Practise', icon('arrow'));   // straight from the rule to the tasks (teacher, 28 October); not from inside a task
    var m = UI.modal(h('div', null, h('div', { class: 'card-head' }, h('h2', null, s.label), h('span', { class: 'card-tools' }, cardFlags(function () { m.close(); rulesModal(id, inTask, note); }), cardClose({ close: function () { m.close(); } }))), note ? h('p', { class: 'recap-note' }, note) : null, inTask ? null : lessonCodes(s.id), ruleCard(s, state.user.lang === 'lv'),
      h('div', { class: 'row', style: 'margin-top:14px;gap:10px' }, go, h('button', { class: 'btn ghost', id: 'c' }, inTask ? 'Back to the task' : 'Close'))));
    state.ruleModal = m;
    m.el.classList.add('modal-wide');   // room for the form table
    m.el.querySelector('#c').onclick = m.close;
    if (go) go.onclick = function () { var dash = state.dash; startTopic(go, Object.assign({}, s, (dash && dash.skills || []).find(function (k) { return k.id === s.id; }) || {}), dash, 'rule_card'); m.close(); };
  }

  /** Teachers: the shortcode lines that put this card into a Tutor LMS lesson, each with a copy button (teacher, 27 November). */
  function lessonCodes(id) {
    if (!state.user || state.user.role !== 'teacher') return null;
    var lines = [['lv', 'LV'], ['en', 'EN']].map(function (x) { return [x[1], '[ef_rule_card topic="' + id + '" lang="' + x[0] + '"]']; });
    if (state.user.lang !== 'lv') lines.reverse();   // the card's own language first
    return h('div', { class: 'lesson-codes' }, h('div', { class: 'small muted' }, 'For a Tutor LMS lesson:'),
      lines.map(function (l) {
        var code = h('code', null, l[1]);
        var tip = h('span', { class: 'copied-tip', role: 'status', hidden: true }, 'Copied!'), timer;   // a small bubble over the icon (teacher, 27 November)
        return h('div', { class: 'lesson-code' }, h('span', { class: 'pill' }, l[0]), code,
          h('span', { class: 'copy-wrap' }, tip, h('button', { type: 'button', class: 'linkbtn small copy-code', 'aria-label': 'Copy ' + l[0] + ' code', title: 'Copy', onclick: function () {
            (navigator.clipboard ? navigator.clipboard.writeText(l[1]) : Promise.reject()).then(function () { tip.hidden = false; clearTimeout(timer); timer = setTimeout(function () { tip.hidden = true; }, 1500); })
              .catch(function () { var r = document.createRange(); r.selectNodeContents(code); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); UI.toast('Press Ctrl+C to copy.'); });
          } }, icon('copy'))));
      }));
  }

  /** #/topic/<id>: a link from a lesson page (the rule card shortcode in Tutor LMS, teacher, 27 November) starts ten tasks of that topic. */
  function viewTopicLink(parts) {
    var s = skillById(parts[1]);
    if (!s) { location.hash = '#/practice'; return; }
    refreshDash().then(function (d) {
      var btn = h('button', { class: 'btn', type: 'button' }, 'Practise', icon('arrow'));
      show(h('div', { class: 'card', style: 'max-width:520px;margin:24px auto;text-align:center' }, h('h2', null, s.label), h('p', { class: 'muted' }, 'Ten tasks of this topic.'), btn));
      btn.onclick = function () { startTopic(btn, Object.assign({}, s, (d && d.skills || []).find(function (k) { return k.id === s.id; }) || {}), d, 'lesson_link'); };
      btn.click();   // start straight away; the button stays for a slow connection or an error
    }).catch(fail);
  }

  /** card.html#/card/<id>?lang=lv: one rule card alone, for an iframe in a lesson page (shortcode [ef_rule_card] of the WordPress plugin;
   *  teacher, 27 November). The card is the app's own, so a corrected card shows in the lesson at once. Its button opens the topic's practice. */
  function embedCard() {
    var id = (location.hash.replace(/^#\/?/, '').split('/')[1] || '').replace(/[^a-z0-9_]/g, '');
    var lvMode = /(^|[?&])lang=lv(&|$)/.test(location.search);
    // light or dark like the lesson page, not like the device (teacher, 27 November): light until the page says otherwise
    // (the plugin looks at the page's background and sends {ef_theme}); ?theme=dark also works
    function setTheme(t) { if (t === 'dark' || t === 'light') document.documentElement.setAttribute('data-theme', t); }
    var qt = /(^|[?&])theme=(dark|light)(&|$)/.exec(location.search); setTheme(qt ? qt[2] : 'light');
    window.addEventListener('message', function (e) { if (e.source === window.parent && e.data && e.data.ef_theme) setTheme(e.data.ef_theme); });
    Promise.all([api('config'), api('meta')]).then(function (r) {
      state.config = r[0]; state.meta = r[1];
      var s = skillById(id);
      if (!s) { root.replaceChildren(h('p', { class: 'muted', style: 'padding:16px' }, 'Unknown topic: ' + id)); return post(); }
      var site = (state.config.site_url || '').replace(/\/+$/, '');
      var href = site ? site + '/?ef_practice=open&ef_topic=' + encodeURIComponent(s.id) : './#/topic/' + encodeURIComponent(s.id);   // through the website: a logged-in student is signed in on the way
      root.replaceChildren(h('div', { class: 'card embed-card' },
        h('div', { class: 'card-head' }, h('h2', null, s.label)),
        ruleCard(s, lvMode),
        h('div', { class: 'row', style: 'margin-top:14px' }, h('a', { class: 'btn', href: href, target: '_blank', rel: 'noopener' }, lvMode ? 'Pildīt uzdevumus' : 'Start practice', icon('arrow')))));
      post();
      if (window.ResizeObserver) new ResizeObserver(post).observe(document.body);
    }).catch(function (e) { root.replaceChildren(h('p', { style: 'padding:16px' }, e.message)); post(); });
    function post() { try { window.parent.postMessage({ ef_card: id, height: Math.ceil(root.getBoundingClientRect().bottom + window.scrollY) }, '*'); } catch (e) {} }
  }

  /** Leaderboard avatar: with a mood, a small emoji sits on it and a tap shows the saying in a bubble. */
  document.addEventListener('click', function (e) {   // a tap anywhere else closes an open mood bubble
    if (e.target.closest && e.target.closest('.mood-av')) return;
    document.querySelectorAll('.mood-pop').forEach(function (p) { p.hidden = true; });
    document.querySelectorAll('.lb-row.pop-open').forEach(function (r) { r.classList.remove('pop-open'); });
  });
  function moodAvatar(x) {
    var av = UI.avatar(x.avatar, x.nickname, 30);
    var m = x.mood && MOODS[x.mood];
    if (!m) return av;
    var pop = h('span', { class: 'mood-pop', role: 'status', hidden: true }, m[0] + ' ' + m[1]);
    var btn = h('button', { type: 'button', class: 'mood-av', 'aria-label': x.nickname + ': ' + m[1], 'aria-expanded': 'false', onclick: function (e) {
      e.stopPropagation();
      var open = pop.hidden;
      document.querySelectorAll('.mood-pop').forEach(function (p) { p.hidden = true; });
      document.querySelectorAll('.mood-av').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      document.querySelectorAll('.lb-row.pop-open').forEach(function (r) { r.classList.remove('pop-open'); });
      pop.hidden = !open; btn.setAttribute('aria-expanded', String(open));
      var row = btn.closest('.lb-row'); if (row && open) row.classList.add('pop-open');   // above the next rows
    } }, av, h('span', { class: 'mood-dot', 'aria-hidden': 'true' }, m[0]));
    return h('span', { class: 'mood-wrap' }, btn, pop);
  }




  // ───────── leaderboard ─────────
  /** An SVG element built from parts (not from a markup string: the security test allows that only for the icon and avatar tables). */
  function sv(tag, attrs, kids) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { el.appendChild(c); });
    return el;
  }

  // ───────── my earlier practices (teacher, 6 December: a learner could not check afterwards how many were right) ─────────
  var HIST_NAMES = { practice_page: 'Practice', path: 'My learning path', path_check: 'Quick check', path_review: 'Review', surprise: 'Practise now',
    second_chance: 'Second Chance', reported: 'Corrected tasks', advent: 'Advent door', advent_more: 'Advent: a few more', history: 'Try it', placement: 'Level test',
    home_topic: 'Topic', rule_card: 'Rule card', summary: 'Practice', new_point: 'New topic', diagnostic: 'Quick test' };
  function histName(x) { return x.mode === 'comeback' ? 'Second Chance' : x.mode === 'placement' ? 'Level test' : (HIST_NAMES[x.source] || 'Practice'); }
  function histDate(t) { var d = new Date(t * 1000); return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }); }
  function viewHistory(parts) {
    if (parts && parts[1]) return viewHistorySession(parts[1]);
    var list = h('div', { class: 'hist-list' }), page = 0, moreBtn = null;
    function load() {
      api('history', undefined, { page: page }).then(function (r) {
        if (!r.sessions.length && !page) list.appendChild(h('p', { class: 'muted' }, 'No practice yet.'));
        r.sessions.forEach(function (x) {
          list.appendChild(h('a', { class: 'hist-row', href: '#/history/' + x.id },
            h('div', null, h('b', null, histName(x)), h('div', { class: 'hist-when' }, histDate(x.at))),
            h('span', { class: 'hist-score' + (x.correct * 10 >= x.n * 7 ? ' ok' : '') }, x.correct + '/' + x.n)));
        });
        if (moreBtn) moreBtn.remove();
        if (r.more) { moreBtn = h('button', { type: 'button', class: 'btn ghost small', onclick: function () { page++; load(); } }, 'Show more'); list.appendChild(moreBtn); }
      }).catch(function (e) { UI.toast(e.message); });
    }
    load();
    show(h('div', { class: 'sess', style: 'max-width:620px' }, h('div', { class: 'label' }, 'My practice'), h('h1', { style: 'margin:0 0 16px' }, 'Earlier practices'), h('div', { class: 'card' }, list)));
  }
  function viewHistorySession(id) {
    api('history/session', undefined, { id: id }).then(function (r) {
      var n = r.items.length, c = r.items.filter(function (x) { return x.correct; }).length;
      show(h('div', { class: 'sess', style: 'max-width:620px' },
        h('a', { href: '#/history', class: 'hist-back' }, '‹ Earlier practices'),
        h('h1', { style: 'margin:6px 0 2px' }, histName(r.session)),
        h('p', { class: 'hist-when', style: 'margin:0 0 16px' }, histDate(r.session.at) + ' · ' + c + ' of ' + n + ' right'),
        h('div', { class: 'card' }, h('ol', { class: 'hist-items' }, r.items.map(function (x) {
          return h('li', { class: x.correct ? 'ok' : (x.skipped ? 'skip' : 'bad') },
            h('div', { class: 'hist-q' }, h('span', { class: 'hist-mark', 'aria-label': x.correct ? 'right' : (x.skipped ? 'skipped' : 'wrong') }, x.correct ? '✓' : (x.skipped ? '–' : '✗')), h('span', null, UI.rich(x.q))),
            x.skipped ? h('div', { class: 'hist-a row', style: 'gap:12px;align-items:center' }, h('span', null, 'Skipped'),
                x.live ? h('button', { type: 'button', class: 'btn small', onclick: function (e) {
                  e.target.disabled = true;
                  api('session/start', { source: 'history', item: x.id }).then(function (r) { state.sess = newSess(r.session, r.item); location.hash = '#/session'; })
                    .catch(function (er) { e.target.disabled = false; UI.toast(er.message); });
                } }, 'Try it') : null)
              : h('div', { class: 'hist-a' }, 'Your answer: ', h('b', null, x.given || '–')),
            x.correct || x.skipped ? null : h('div', { class: 'hist-a' }, 'Right answer: ', h('b', null, x.show)));
        })))));
    }).catch(function (e) { UI.toast(e.message); location.hash = '#/history'; });
  }

  /** A medal for the top three: a ribbon and a coin with a rim and the place number; the coin shines now and then. */
  function medal(rank) {
    var c = [['#FFF1B8', '#E8C45A', '#A87A18'], ['#FFFFFF', '#C9D0D8', '#7F8995'], ['#FFE0C4', '#CD8A4F', '#7E4720']][rank - 1];
    var id = 'md' + rank + Math.random().toString(36).slice(2, 7);
    function S(tag, at, kids) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in at) e.setAttribute(k, at[k]); (kids || []).forEach(function (x) { e.appendChild(x); }); return e; }
    var t = S('text', { x: 20, y: 35.5, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, 'font-family': 'Inter, system-ui, sans-serif', fill: rank === 2 ? '#2b3138' : '#3d2608' }); t.textContent = String(rank);
    var svg = S('svg', { viewBox: '0 0 40 48', width: 34, height: 41, 'aria-hidden': 'true' }, [
      S('path', { d: 'M9 0h9l5 14-6 6z', fill: '#1A7F70' }), S('path', { d: 'M31 0h-9l-5 14 6 6z', fill: '#C93A63' }),
      S('defs', {}, [S('radialGradient', { id: id, cx: '35%', cy: '30%', r: '75%' }, [S('stop', { offset: '0', 'stop-color': c[0] }), S('stop', { offset: '.55', 'stop-color': c[1] }), S('stop', { offset: '1', 'stop-color': c[2] })])]),
      S('circle', { cx: 20, cy: 31, r: 15, fill: c[2] }), S('circle', { cx: 20, cy: 31, r: 12.5, fill: 'url(#' + id + ')' }),
      S('circle', { cx: 20, cy: 31, r: 10, fill: 'none', stroke: c[2], 'stroke-opacity': '.45', 'stroke-dasharray': '1.5 1.8' }), t]);
    return h('span', { class: 'medal m' + rank, title: ['Gold', 'Silver', 'Bronze'][rank - 1] + ' medal' }, svg);
  }
  /** The most patient learner of the week: an hourglass whose sand runs for 30 seconds, then it turns over (teacher, 3 November). */
  function hourglass() {
    var w = h('span', { class: 'hourglass', title: 'Most patient: most time spent practising this week' });
    w.appendChild(sv('svg', { viewBox: '0 0 16 20', width: '14', height: '18', 'aria-hidden': 'true' }, [
      sv('path', { class: 'hg-frame', d: 'M2 1.5h12M2 18.5h12M4 2c0 5 4 5 4 8s-4 3-4 8M12 2c0 5-4 5-4 8s4 3 4 8' }),
      sv('path', { class: 'hg-top', d: 'M4.6 4h6.8c-.6 2.6-3.4 3.4-3.4 6c0-2.6-2.8-3.4-3.4-6z' }),
      sv('path', { class: 'hg-bot', d: 'M8 12.2c0 1.6 3.4 2.6 3.6 5.8H4.4C4.6 14.8 8 13.8 8 12.2z' })]));
    return w;
  }
  /** The old XP leaderboard, until the wall starts on 1 January 2027 (teacher, 19 December), with a short note about the change. */
  function viewOldBoard() {
    var period = 'week';
    var holder = h('div');
    function load() {
      holder.replaceChildren(loading());
      api('leaderboard', undefined, { period: period }).then(function (r) {
        var rows = r.rows;
        // the top three get shining medals; the one who spent the most time thinking gets a clock badge (teacher, 27 October)
        var maxMin = rows.reduce(function (m, x) { return Math.max(m, x.minutes || 0); }, 0);
        // the fastest: most XP per minute, among those with at least 10 minutes (one lucky minute does not count)
        var fast = rows.filter(function (x) { return x.minutes >= 10; }).sort(function (a, b) { return b.xp / b.minutes - a.xp / a.minutes; })[0];
        var list = rows.length ? h('div', { class: 'card lb-card', style: 'padding:0' }, rows.map(function (x) {
          return h('div', { class: 'lb-row' + (x.me ? ' me' : '') }, x.rank <= 3 ? h('div', { class: 'lb-rank' }, medal(x.rank)) : h('div', { class: 'lb-rank' }, String(x.rank)),
            h('div', { class: 'lb-name' }, moodAvatar(x), h('span', { class: 'lb-text' }, x.nickname), x.me ? h('span', { class: 'pill', style: 'margin-left:8px' }, 'You') : null),
            h('div', { class: 'small muted num lb-min' }, (maxMin > 0 && x.minutes === maxMin) ? hourglass() : null,
              (fast && fast === x) ? h('span', { class: 'supersonic', title: 'Supersonic: most XP per minute' }, icon('bolt')) : null, x.minutes + ' min'), h('div', { class: 'lb-xp' }, x.xp + ' XP'));
        })) : h('div', { class: 'card empty' }, h('p', null, period === 'week' ? 'No points yet this week. Be the first!' : 'No points yet.'), h('a', { class: 'btn', href: '#/practice' }, 'Practise now'));
        holder.replaceChildren(
          list,
          (r.me && r.me.rank > 20) ? h('div', { class: 'card pad-s', style: 'margin-top:12px' }, 'Your rank: ', h('b', { style: 'color:var(--text)' }, '#' + r.me.rank), ' · ' + r.me.xp + ' XP') : null,
          r.guest ? h('div', { class: 'card pad-s row between', style: 'margin-top:12px' }, h('b', { style: 'color:var(--text)' }, 'Guests are not ranked.'),
            state.config.register_url ? registerLink('btn small', 'Create account') : null)
          : ((r.hidden && state.user.role !== 'teacher') ? h('p', { class: 'small muted', style: 'margin-top:12px' }, 'You are hidden from the leaderboard.') : null));
      }).catch(fail);
    }
    var tabs = h('div', { class: 'tabs', role: 'tablist', style: 'max-width:320px' },
      ['week', 'all'].map(function (p) {
        return h('button', { role: 'tab', 'aria-selected': String(p === period), onclick: function () { period = p; tabs.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-selected', String(['week', 'all'][i] === period)); }); load(); } }, p === 'week' ? 'This week' : 'All time');
      }));
    show(h('div', { class: 'sess', style: 'max-width:760px' }, h('div', { class: 'hello' }, h('div', null, h('div', { class: 'label' }, 'Leaderboard'), h('h1', { style: 'margin:0' }, 'Top learners'))),
      h('div', { class: 'aw-soon', role: 'note' }, '✨ Coming 1 January: the new activity wall'), tabs, holder));
    load();
  }
  // The activity wall (teacher, 19 December): who is still practising, not who is best. No places, no points.
  // Titles are nouns in plain A2 English with a friendly emoji, so a beginner sees at once that it is praise (teacher, 19 December);
  // tap one to see what it means. Keys come from Stats::wallEligible.
  var WALL_TITLES = {
    habit_hero: ['Habit hero', 'Practised on 6 or 7 of the last 7 days.', '🔥'], steady: ['Steady learner', 'Practised on 3 or more of the last 7 days.', '🌱'],
    helper: ['Task helper', 'Told us about a task with a problem. Thank you!', '🤝'], comeback: ['Comeback star', 'Came back after a break. Welcome back!', '🌟'],
    newcomer: ['Newcomer', 'First week here. Welcome!', '👋'], second_chance: ['Second Chance hero', 'Finished a Second Chance practice.', '🔁'],
    perfect_ten: ['Perfect ten', '10 right answers in a row.', '🎯'], fixer: ['Mistake fixer', 'Fixed 3 or more own mistakes this week.', '🔧'],
    explorer: ['Explorer', 'Tried a new topic this week.', '🧭'], rule_reader: ['Rule reader', 'Read a grammar rule and then practised it.', '📖'],
    topic_fan: ['Topic fan', '20 or more tasks in one topic this week.', '💛'], morning: ['Morning hero', 'Practised in the morning on 3 or more days.', '☀️'],
    afternoon: ['Afternoon star', 'Practised in the afternoon on 3 or more days.', '🌤️'], evening: ['Evening star', 'Practised in the evening on 3 or more days.', '🌙'],
    door_opener: ['Door opener', 'Opened an Advent calendar door this week.', '🎄'], mixer: ['Grammar mixer', 'Practised 3 or more topics this week.', '🧩'],
    team_player: ['Team player', 'Practised this week.', '🙌']
  };
  function wallAgo(d) { return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d < 7 ? d + ' days ago' : d < 14 ? '1 week ago' : d < 60 ? Math.floor(d / 7) + ' weeks ago' : Math.floor(d / 30) + ' months ago'; }
  function wallTitle(k) {
    var t = WALL_TITLES[k]; if (!t) return null;
    return h('button', { type: 'button', class: 'aw-b ach', 'aria-label': t[0] + ': ' + t[1], onclick: function (e) { e.stopPropagation(); UI.toast(t[2] + ' ' + t[0] + ': ' + t[1]); } }, h('span', { class: 'aw-em', 'aria-hidden': 'true' }, t[2]), t[0]);
  }
  function wallIcon(sym, text) { return h('button', { type: 'button', class: 'aw-ic', 'aria-label': text, onclick: function (e) { e.stopPropagation(); UI.toast(sym + ' ' + text); } }, sym); }
  /** Shown once: the ranking became the wall, and the points are still there (teacher, 19 December: the old top learners must not feel left out). */
  function wallIntro() {
    try { if (localStorage.getItem('ef-wall-intro')) return null; } catch (e) { return null; }
    var box = h('div', { class: 'aw-intro', role: 'status' },
      h('div', { style: 'flex:1' }, h('b', null, 'New: the activity wall'), h('small', null, 'It shows who is practising, not who is first. Your points are safe: see them in your Profile.')),
      h('button', { type: 'button', class: 'aw-x', 'aria-label': 'Close', onclick: function () { try { localStorage.setItem('ef-wall-intro', '1'); } catch (e) {} box.remove(); } }, '×'));
    return box;
  }
  /** Once: the autumn season awards (teacher, 19 December). */
  function awardsNote(list) {
    var own = (list || []).filter(function (k) { return BADGE_EXTRA[k]; });
    try { if (!own.length || localStorage.getItem('ef-awards-autumn26')) return null; } catch (e) { return null; }
    var box = h('div', { class: 'aw-intro aw-awards', role: 'status' },
      h('div', { style: 'flex:1' }, h('b', null, '🎉 Autumn season awards'), h('small', null, 'You got: ' + own.map(function (k) { return BADGE_EXTRA[k][2] + ' ' + BADGE_EXTRA[k][0]; }).join(', ') + '. See them in your Profile.')),
      h('button', { type: 'button', class: 'aw-x', 'aria-label': 'Close', onclick: function () { try { localStorage.setItem('ef-awards-autumn26', '1'); } catch (e) {} box.remove(); } }, '×'));
    return box;
  }
  function viewLeaderboard() {
    if (!feat('leaderboard')) { location.hash = '#/home'; return; }
    if (!state.config.wall_on) return viewOldBoard();
    var period = 'week';
    var holder = h('div');
    var num = function (n) { return Number(n).toLocaleString('en-GB'); };
    function load() {
      holder.replaceChildren(tabs, loading());
      api('leaderboard', undefined, { period: period }).then(function (r) {
        var g = r.together || {};
        var sum = h('div', { class: 'card aw-sum' }, h('div', { class: 'label' }, 'All together so far'),
          h('div', { class: 'aw-big' },
            h('div', { class: 'aw-stat' }, h('b', null, num(g.learners || 0)), h('span', null, 'learners')),
            h('div', { class: 'aw-stat' }, h('b', null, num(g.tasks || 0)), h('span', null, 'tasks done')),
            h('div', { class: 'aw-stat' }, h('b', null, num(g.fixed || 0)), h('span', null, 'mistakes fixed'))),
          g.week_people ? h('p', { class: 'aw-week' }, 'This week: ', h('b', null, g.week_people + (g.week_people === 1 ? ' person' : ' people')), ' practised on ', h('b', null, g.week_days + (g.week_days === 1 ? ' day' : ' days')),
            g.week_up ? ['. ', h('span', { class: 'aw-up' }, 'More than last week 🎉')] : ' together.') : h('p', { class: 'aw-week' }, 'A new week has started. Be the first today!'));
        var me = r.me || {}, mine = null, staff = state.user.role === 'teacher';
        if (r.guest) mine = h('div', { class: 'aw-me' }, h('div', { class: 't', style: 'flex:1' }, h('b', null, 'Guests are not on the wall.'), h('small', null, 'Create an account to join the others.')),
          state.config.register_url ? registerLink('btn small', 'Create account') : null);
        else if (staff) mine = null;
        else if (period === 'week' && me.days7 > 0) mine = h('div', { class: 'aw-me' }, UI.avatar(state.user.avatar, state.user.nickname, 32),
          h('div', { class: 't' }, h('b', null, 'You: ' + me.days7 + ' of the last 7 days'), h('small', null, r.hidden ? 'You are hidden from the wall. You can change this in Profile.' : 'Only you see this number.')));
        else if (period === 'week') mine = h('div', { class: 'aw-me' }, h('div', { class: 't', style: 'flex:1' }, 'You are not on the wall this week yet.', h('small', null, 'One task and you are here today.')),
          h('a', { class: 'btn small', href: '#/home' }, 'Practise now'));
        else if (me.total_days) mine = h('div', { class: 'aw-me' }, UI.avatar(state.user.avatar, state.user.nickname, 32), h('div', { class: 't' }, h('b', null, 'You: ' + me.total_days + (me.total_days === 1 ? ' day' : ' days') + ' of practice'), h('small', null, 'Only you see this number.')));
        var list = r.rows.length ? h('div', { class: 'card lb-card aw-list', style: 'padding:0' }, r.rows.map(function (x) {
          var tag = period === 'week' ? wallTitle(x.title) : (x.milestone ? h('span', { class: 'aw-b ms' }, x.milestone + '+ days') : null);
          // one title: beside the name when there is room, under it when there is not (teacher, 19 December)
          return h('div', { class: 'lb-row aw-row' + (x.me ? ' me' : '') },
            h('div', { class: 'aw-who' }, moodAvatar(x), h('div', { class: 'nm' }, h('span', { class: 'lb-text' }, x.nickname, x.me ? h('span', { class: 'sr' }, ' (you)') : null), tag,
              x.fast ? wallIcon('⚡', 'Supersonic: most points per minute this week') : null, x.patient ? wallIcon('⏳', 'Most patient: most time practising this week') : null)),
            h('div', { class: 'aw-when' }, wallAgo(x.ago)));
        })) : h('div', { class: 'card empty' }, h('p', null, 'Nobody has practised yet this week. Be the first!'), h('a', { class: 'btn', href: '#/home' }, 'Practise now'));
        holder.replaceChildren(r.guest || staff ? '' : (awardsNote(r.awards) || ''), r.guest || staff ? '' : (wallIntro() || ''), sum, tabs, mine || '', list,
          h('p', { class: 'aw-foot' }, period === 'week' ? 'Everyone who did at least one task in the last 7 days. A new title after every practice: tap it to see what it means.' : 'Everyone who has practised here, newest first.'));
      }).catch(fail);
    }
    var tabs = h('div', { class: 'tabs aw-tabs', role: 'tablist' },
      ['week', 'all'].map(function (p) {
        return h('button', { role: 'tab', 'aria-selected': String(p === period), onclick: function () { period = p; tabs.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-selected', String(['week', 'all'][i] === period)); }); load(); } }, p === 'week' ? 'Last 7 days' : 'All time');
      }));
    show(h('div', { class: 'sess', style: 'max-width:760px' }, h('div', { class: 'hello' }, h('div', null, h('div', { class: 'label' }, 'Activity wall'), h('h1', { style: 'margin:0' }, 'Practising together'))), holder));
    load();
  }

  // ───────── profile ─────────
  /** A small "Saved ✓" beside a heading: every choice in Profile saves at once, no Save buttons (teacher, 18 December). */
  function savedTick() {
    var el = h('span', { class: 'pf-saved', role: 'status', 'aria-live': 'polite' }), t = null;
    el.ok = function () { el.replaceChildren(icon('check'), 'Saved'); el.classList.remove('pf-err'); el.classList.add('on'); clearTimeout(t); t = setTimeout(function () { el.classList.remove('on'); }, 1800); };
    el.err = function (m) { el.replaceChildren(m); el.classList.add('on', 'pf-err'); clearTimeout(t); };
    return el;
  }
  /** My badges (teacher, 19 December): each learner fills their own collection; only they see it. Wall titles and ⚡/⏳ grow by weeks:
   *  1 week bronze, 4 weeks silver, 12 weeks gold (about 3 months: a habit). The autumn 2026 season awards are one-off.
   *  Tap a badge: it turns over like a card and tells how to earn it. */
  var BADGE_EXTRA = {
    supersonic: ['Supersonic', 'Most points per minute on the wall in a week.', '⚡'], patient: ['Most patient', 'Most time practising on the wall in a week.', '⏳'],
    autumn26_gold: ['Autumn 2026 gold', 'Most XP points in the autumn 2026 season.', '🥇', 1], autumn26_silver: ['Autumn 2026 silver', '2nd most XP points in the autumn 2026 season.', '🥈', 1],
    autumn26_bronze: ['Autumn 2026 bronze', '3rd most XP points in the autumn 2026 season.', '🥉', 1],
    autumn26_days: ['Most active days', 'Practised on the most days in the autumn 2026 season.', '📅', 1], autumn26_patient: ['Most patient', 'Most time practising in the autumn 2026 season.', '⏳', 1],
    autumn26_fast: ['Supersonic', 'Most points per minute in the autumn 2026 season.', '⚡', 1], autumn26_fixer: ['Top mistake fixer', 'Fixed the most own mistakes in the autumn 2026 season.', '🔧', 1],
    autumn26_explorer: ['Top explorer', 'Practised the most topics in the autumn 2026 season.', '🧭', 1], autumn26_sharp: ['Sharpest eye', 'Most right answers (of 200+) in the autumn 2026 season.', '🎯', 1],
    autumn26_streak: ['Longest streak', 'The most days in a row in the autumn 2026 season.', '🔥', 1], autumn26_advent: ['Advent star', 'Opened the most Advent doors in 2026.', '🎄', 1],
    autumn26_helper: ['Top helper', 'Told us about the most tasks with a problem in the autumn 2026 season.', '🤝', 1],
    autumn26_morning: ['Morning hero of the season', 'Practised in the morning on the most days in the autumn 2026 season.', '☀️', 1],
    autumn26_rising: ['Rising star', 'The most active newcomer of December 2026.', '🌟', 1], autumn26_thanks: ['Thank you!', 'You practised with us in the autumn 2026 season. Thank you!', '🙌', 1]
  };
  var HOW_TO = {   // the back of the card: how to earn it (plain A2 English)
    habit_hero: 'Practise on 6 or 7 days in one week.', steady: 'Practise on 3 or more days in one week.', helper: 'Report a task with a problem (the flag under a task).',
    comeback: 'Come back after a break of 7 days or more.', newcomer: 'Your first week here.', second_chance: 'Finish a Second Chance practice.', perfect_ten: 'Get 10 answers right in a row.',
    fixer: 'Fix 3 of your own mistakes in one week.', explorer: 'Try a topic you have never practised.', rule_reader: 'Open a grammar rule, then practise it.',
    topic_fan: 'Do 20 or more tasks in one topic in a week.', morning: 'Practise in the morning (5–12) on 3 days in a week.', afternoon: 'Practise in the afternoon (12–17) on 3 days in a week.',
    evening: 'Practise in the evening (17–23) on 3 days in a week.', door_opener: 'Open an Advent calendar door (1–24 December).', mixer: 'Practise 3 or more topics in one week.',
    team_player: 'Do at least one task in a week.', supersonic: 'Get the most points per minute in a week (10+ minutes).', patient: 'Practise the most minutes in a week.'
  };
  function badgeTier(n) { return n >= 12 ? ['gold', 'Gold'] : n >= 4 ? ['silver', 'Silver'] : ['bronze', 'Bronze']; }
  function badgesCard() {
    var body = h('div', { class: 'bdg-grid' }, loading()), head = h('span', { class: 'muted pf-note' });
    api('badges').then(function (r) {
      var have = {}; (r.badges || []).forEach(function (b) { have[b.badge] = b; });
      var info = function (k) { return WALL_TITLES[k] || BADGE_EXTRA[k]; };
      // shown only when owned: the season awards, Newcomer (first week only) and the seasonal Door opener
      var once = function (k) { return !!(BADGE_EXTRA[k] && BADGE_EXTRA[k][3]) || k === 'newcomer' || k === 'door_opener'; };
      var all = Object.keys(BADGE_EXTRA).filter(function (k) { return BADGE_EXTRA[k][3]; }).concat(Object.keys(WALL_TITLES), ['supersonic', 'patient']);
      var shown = all.filter(function (k) { return have[k] || !once(k); });
      shown.sort(function (a, b) { return (have[b] ? 1 : 0) - (have[a] ? 1 : 0); });
      head.textContent = ' · ' + shown.filter(function (k) { return have[k]; }).length + ' of ' + shown.length;
      body.replaceChildren.apply(body, shown.map(function (k) {
        var t = info(k), b = have[k], oneOff = !!(BADGE_EXTRA[k] && BADGE_EXTRA[k][3]);
        var tier = b && !oneOff ? badgeTier(b.n) : null;
        var next = !b ? 'Not yet: you can still get it!' : oneOff ? 'Yours since ' + UI.fmtDate(b.first_at) + '.'
          : b.n >= 12 ? 'Gold · ' + b.n + ' weeks. Wonderful!' : tier[1] + ' · ' + b.n + (b.n === 1 ? ' week' : ' weeks') + '. ' + ((b.n >= 4 ? 12 : 4) - b.n) + ' more to ' + (b.n >= 4 ? 'Gold' : 'Silver') + '.';
        var card = h('button', { type: 'button', class: 'bdg' + (b ? '' : ' off') + (tier ? ' t-' + tier[0] : '') + (oneOff ? ' t-award' : ''), 'aria-pressed': 'false',
          'aria-label': t[0] + '. ' + (HOW_TO[k] || t[1]) + ' ' + next, onclick: function () { var f = card.classList.toggle('flip'); card.setAttribute('aria-pressed', String(f)); } },
          h('span', { class: 'bdg-in' },
            h('span', { class: 'bdg-face' }, h('span', { class: 'bdg-em', 'aria-hidden': 'true' }, t[2]), h('span', { class: 'bdg-nm' }, t[0]),
              tier ? h('span', { class: 'bdg-tier' }, tier[1] + (b.n > 1 ? ' ×' + b.n : '')) : null),
            h('span', { class: 'bdg-back', 'aria-hidden': 'true' }, h('b', null, t[0]), h('span', null, HOW_TO[k] || t[1]), h('small', null, next))));
        return card;
      }));
    }).catch(function () { body.replaceChildren(h('p', { class: 'muted small' }, 'Could not load your badges.')); });
    return h('section', { class: 'card' }, h('h2', null, 'My badges', head), body,
      h('p', { class: 'muted small', style: 'margin:8px 0 0' }, 'Tap a badge to see how to earn it. 1 week = bronze, 4 weeks = silver, 12 weeks = gold. Only you see your collection.'));
  }
  /** My points (teacher, 19 December): the XP left the wall, so each learner sees their own totals here; only they see them. */
  function pointsCard() {
    var body = h('div', { class: 'aw-big' }, loading());
    api('dashboard').then(function (d) {
      var t = d.totals || {};
      body.replaceChildren(
        h('div', { class: 'aw-stat' }, h('b', null, Number(t.xp || 0).toLocaleString('en-GB')), h('span', null, 'XP points')),
        h('div', { class: 'aw-stat' }, h('b', null, Number(t.answers || 0).toLocaleString('en-GB')), h('span', null, 'tasks done')),
        h('div', { class: 'aw-stat' }, h('b', null, UI.fmtDuration(t.seconds || 0)), h('span', null, 'time practised')));
    }).catch(function () { body.replaceChildren(h('p', { class: 'muted small' }, 'Could not load your points.')); });
    return h('section', { class: 'card' }, h('h2', null, 'My points'), body, h('p', { class: 'muted small', style: 'margin:8px 0 0' }, 'Only you see these numbers.'));
  }
  function viewProfile() {
    var u = state.user, guest = u.guest;
    var heroAv = h('div', { class: 'pf-av' }), heroMood = h('div', { class: 'pf-mood' });
    function drawHero() {
      heroAv.replaceChildren(UI.avatar(state.user.avatar, state.user.nickname, 84));
      var m = !guest && feat('leaderboard') && state.user.mood && MOODS[state.user.mood];
      heroMood.replaceChildren(m ? m[0] + ' ' + m[1] : '');
    }
    var heroName = h('h1', null, u.nickname);
    drawHero();

    var cards = [];
    if (guest) cards.push(guestBanner());
    cards.push(lookCard(drawHero));
    cards.push(goalCard());
    cards.push(langCard());
    cards.push(soundCard());
    var pic = installCard(true); if (pic) cards.push(pic);
    cards.push(nameCard(function () { heroName.textContent = state.user.nickname; }));
    if (!guest && !u.track_time) cards.push(h('div', { class: 'card pad-s' }, h('b', { style: 'color:var(--text)' }, 'Time tracking is off '), '(set on englishfever.com). Your answers are still saved.'));
    if (!guest) cards.push(pointsCard(), badgesCard());
    cards.push(h('a', { class: 'card pad-s hist-link', href: '#/history' }, h('b', null, 'My earlier practices'), h('span', { class: 'muted' }, 'Every question, your answer and the right answer ›')));
    cards.push(h('div', { class: 'card' }, h('h2', null, 'Your data'),
      h('div', { class: 'row' },
        h('button', { class: 'btn ghost small', onclick: function () {
          api('account/export').then(function (d) { var a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' })), download: 'my-practice-data.json' }); document.body.appendChild(a); a.click(); a.remove(); }).catch(fail);
        } }, 'Download my data'),
        h('button', { class: 'btn ghost small', onclick: deleteAccount }, 'Delete my results')),
      h('div', { class: 'row', style: 'margin-top:12px;gap:18px' },
        h('a', { href: state.config.privacy_url, target: '_blank', rel: 'noopener', class: 'small' }, 'Privacy policy'),
        guest ? null : h('a', { href: '#', class: 'small study-link', onclick: function (e) { e.preventDefault(); studyModal(); } }, state.user.lang === 'lv' ? 'Pētījums' : 'Research'))));   // next to the privacy policy (teacher, 5 November)
    cards.push(h('button', { type: 'button', class: 'card signout', onclick: function () { signOut(guest); } }, icon('logout'), guest ? 'Quit' : 'Sign out'));   // the last row, asks first (teacher, 5 November)
    show(h('div', { class: 'sess pf', style: 'max-width:620px' },
      h('div', { class: 'pf-hero' }, heroAv, h('div', null, h('div', { class: 'label' }, guest ? 'Guest' : 'Account'), heroName, heroMood)),
      h('div', { class: 'grid' }, cards)));
  }

  /** Name (and the leaderboard switch): saved when the learner leaves the field or presses Enter. */
  function nameCard(onName) {
    var u = state.user, guest = u.guest, tick = savedTick();
    var nick = h('input', { type: 'text', id: 'pn', value: u.nickname, maxlength: '30', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done' });
    var board = h('input', { type: 'checkbox', id: 'pb', checked: u.show_on_board });
    function save(data) {
      api('account/profile', data).then(function (r) { state.user = r.user; nick.value = r.user.nickname; onName(); renderChrome('#/profile'); tick.ok(); }).catch(function (er) { tick.err(er.message); });
    }
    nick.addEventListener('change', function () { if (nick.value.trim() && nick.value.trim() !== state.user.nickname) save({ nickname: nick.value }); });
    nick.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); nick.blur(); } });
    board.addEventListener('change', function () { save({ show_on_board: board.checked }); });
    return h('div', { class: 'card' }, h('div', { class: 'pf-h' }, h('h2', null, guest ? 'Your name' : 'Display name'), tick),
      h('div', { class: 'field', style: (guest || !feat('leaderboard')) ? 'margin-bottom:0' : null }, h('label', { for: 'pn', class: 'sr' }, guest ? 'Your name' : 'Display name'), nick),
      (guest || !feat('leaderboard')) ? null : h('div', { class: 'field', style: 'margin-bottom:0' }, h('label', { style: 'display:flex;gap:10px;align-items:center;font-weight:500' }, board, state.config.wall_on ? 'Show me on the activity wall' : 'Show me on the leaderboard')));
  }

  /** How often the learner means to practise (teacher, 18 December): shown again in This week. */
  function goalText(n) { return n === 7 ? 'every day' : n + (n === 1 ? ' day' : ' days') + ' a week'; }
  function goalCard() {
    var tick = savedTick();
    var sel = h('select', { class: 'pf-goal-sel', id: 'pgoal', onchange: function () {
      var next = sel.value ? +sel.value : null;
      state.user.goal_days = next; track('goal', String(next || 'none'));
      api('account/profile', { goal_days: next }).then(function (r) { state.user = r.user; tick.ok(); }).catch(function (e) { tick.err(e.message); });
    } }, h('option', { value: '', selected: state.user.goal_days ? null : 'selected' }, 'Choose…'),
      [1, 2, 3, 4, 5, 6, 7].map(function (n) { return h('option', { value: String(n), selected: state.user.goal_days === n ? 'selected' : null }, n === 7 ? '7 days a week (every day)' : goalText(n)); }));
    return h('div', { class: 'card' }, h('div', { class: 'pf-h' }, h('h2', null, 'How often will you practise?'), tick),
      h('p', { class: 'muted small', style: 'margin:2px 0 12px' }, 'Short and often works best. You will see your goal in This week.'),
      h('label', { for: 'pgoal', class: 'sr' }, 'Days a week'), sel);
  }

  /** Avatar, background colour and mood in one card, each a slider like the Grammar rules rows (teacher, 18 December).
   *  A tap saves at once; the big avatar at the top and the one in the top bar change with it. */
  function lookCard(onChange) {
    var u = state.user, cur = (u.avatar || '').split('-');
    var pick = { pic: cur[0] || 'ember', color: cur[1] || 'raspberry' };
    var tick = savedTick(), body = h('div'), timer = null;
    function save() {
      clearTimeout(timer);
      timer = setTimeout(function () {
        api('account/profile', { avatar: pick.pic + '-' + pick.color }).then(function (r) { state.user = r.user; renderChrome('#/profile'); onChange(); tick.ok(); }).catch(function (e) { tick.err(e.message); });
      }, 350);
    }
    function choose(k, v) { pick[k] = v; state.user.avatar = pick.pic + '-' + pick.color; onChange(); draw(); save(); }
    function slider(title, pics, locked) {
      return h('section', { class: 'pf-row' }, h('h3', null, title),
        h('div', { class: 'rslider pf-slider', role: 'radiogroup', 'aria-label': title }, pics.map(function (g) {
          var shut = locked && locked.indexOf(g) < 0, on = g === pick.pic;
          return h('button', { type: 'button', class: 'avopt' + (shut ? ' av-locked' : ''), role: 'radio', disabled: shut ? 'disabled' : null, 'aria-checked': String(on), 'aria-label': UI.AV_NAMES[g] + (shut ? ' (opens in the Advent calendar)' : ''), title: shut ? 'Opens in the Advent calendar' : UI.AV_NAMES[g], onclick: function () { choose('pic', g); } }, UI.avatar(g + '-' + pick.color, u.nickname, 56));
        })));
    }
    function draw() {
      var have = u.winter || [], rows = [];
      if (have.length || state.advent) rows.push(slider('Winter · from the Advent calendar', UI.AV_WINTER, have));
      rows.push(slider('Latvia', UI.AV_LATVIA), slider('People', UI.AV_PEOPLE), slider('Characters', UI.AV_FUN), slider('Halloween', UI.AV_HALLOWEEN), slider('Symbols', UI.AV_GLYPHS.concat(['initial'])));
      rows.push(h('section', { class: 'pf-row' }, h('h3', null, 'Background'),
        h('div', { class: 'avcolors', role: 'radiogroup', 'aria-label': 'Background colour' }, UI.AV_COLORS.map(function (c) {
          return h('button', { type: 'button', class: 'avcolor', role: 'radio', 'aria-checked': String(c === pick.color), 'aria-label': UI.AV_NAMES[c], title: UI.AV_NAMES[c], style: 'background:' + UI.AV_COLOR_VALUES[c][0], onclick: function () { choose('color', c); } });
        }))));
      if (!u.guest && feat('leaderboard')) rows.push(moodRow(onChange, tick));   // only people on the leaderboard can be seen by others
      // keep each slider where the learner scrolled it
      var old = body.querySelectorAll('.rslider'), pos = [].map.call(old, function (x) { return x.scrollLeft; });
      body.replaceChildren.apply(body, rows);
      body.querySelectorAll('.rslider').forEach(function (x, i) { if (pos[i]) x.scrollLeft = pos[i]; });
      if (!old.length) requestAnimationFrame(function () { body.querySelectorAll('.pf-slider [aria-checked="true"], .pf-moods .on').forEach(function (b) { var sl = b.parentNode; if (b.offsetLeft + b.offsetWidth > sl.clientWidth) sl.scrollLeft = b.offsetLeft - 8; }); });   // the chosen one in sight
    }
    draw();
    return h('div', { class: 'card pf-look' }, h('div', { class: 'pf-h' }, h('h2', null, 'Your avatar'), tick), body);
  }

  /** A small speaker button in a practice session. Sounds are off until switched on (here or in Profile). */
  function soundButton() {
    var b = h('button', { type: 'button', class: 'linkbtn small speaker' });
    function draw() {
      var on = Sound.on();
      b.replaceChildren(icon(on ? 'volume' : 'mute'));
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', on ? 'Sound is on. Press to turn it off.' : 'Sound is off. Press to turn it on.');
      b.title = on ? 'Sound on' : 'Sound off';
    }
    b.addEventListener('click', function () { Sound.set(!Sound.on()); track('sound', Sound.on() ? 'on' : 'off'); if (Sound.on()) Sound.play('right'); draw(); });
    draw();
    return b;
  }

  /** Profile: sounds, off by default; kept on this device. */
  function soundCard() {
    var cb = h('input', { type: 'checkbox', id: 'snd', checked: Sound.on(), onchange: function () { Sound.set(cb.checked); track('sound', cb.checked ? 'on' : 'off'); if (cb.checked) Sound.play('right'); } });
    // an icon and a switch, no explanation (teacher, 27 October: people know these signs)
    return h('div', { class: 'card pad-s row between', style: 'flex-wrap:nowrap' }, h('span', { class: 'sound-ic', 'aria-hidden': 'true' }, icon('volume')),
      h('label', { class: 'switch', title: 'Sound on / off' }, cb, h('i'), h('span', { class: 'sr' }, 'Sound for right and wrong answers')));
  }

  /** Grammar explanations in English or Latvian (all levels; teacher, 10 December: no "up to B1.2" note). */
  function langCard() {
    var msg = h('span', { class: 'small muted', role: 'status' });
    var seg = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': 'Language of the explanations' }, [['en', 'English'], ['lv', 'Latviešu']].map(function (o) {
      return h('label', null, h('input', { type: 'radio', name: 'lang', value: o[0], checked: (state.user.lang || 'en') === o[0], onchange: function () {
        state.user.lang = o[0];
        api('account/profile', { lang: o[0] }).then(function () { msg.textContent = 'Saved'; }).catch(function () {});
      } }), h('span', null, o[1]));
    }));
    return h('div', { class: 'card' }, h('h2', null, 'Explanations'), h('div', { class: 'row' }, seg, msg));
  }

  /** Choose a character, symbol or initial and a background colour. Collapsed until "Change" is pressed. */
  // Mood sayings (teacher, 27 October): chosen from this list in Profile, seen by others on the leaderboard (tap the avatar)
  var MOODS = { fire: ['🔥', 'On fire'], unstoppable: ['🚀', 'Unstoppable'], thinking: ['🤔', 'Thinking hard'], confused: ['😵‍💫', 'Confused but trying'],
    coffee: ['☕', 'Powered by coffee'], turtle: ['🐢', 'Slow but sure'], loading: ['🧠', 'Brain loading…'], boss: ['😎', 'Grammar boss'],
    perfect: ['🙃', 'Present Perfectly confused'], onemore: ['📚', 'Just one more question'], sleep: ['💤', 'Should be sleeping'], unicorn: ['🦄', 'Irregular, like my verbs'] };
  function moodRow(onChange, tick) {
    var row = h('div', { class: 'rslider pf-moods', role: 'radiogroup', 'aria-label': 'Your mood' });
    function draw() {
      var sc = row.scrollLeft;
      row.replaceChildren.apply(row, Object.keys(MOODS).map(function (k) {
        var on = state.user.mood === k;
        return h('button', { type: 'button', class: 'mood' + (on ? ' on' : ''), role: 'radio', 'aria-checked': on ? 'true' : 'false', onclick: function () {
          var next = on ? null : k;
          state.user.mood = next; draw(); onChange(); track('mood', next || 'none');
          api('account/profile', { mood: next }).then(function (r) { state.user = r.user; tick.ok(); }).catch(function (e) { tick.err(e.message); });
        } }, h('span', { class: 'mood-em', 'aria-hidden': 'true' }, MOODS[k][0]), MOODS[k][1]);
      }));
      row.scrollLeft = sc;
    }
    draw();
    return h('section', { class: 'pf-row' }, h('h3', null, 'Mood', h('span', { class: 'muted pf-note' }, state.config.wall_on ? ' · others see it on the activity wall' : ' · others see it on the leaderboard')), row);
  }

  /** A cross in the top right corner of a popup: enough to close it (teacher, 5 November). */
  function closeX(m) {
    m.el.classList.add('has-x');
    m.el.prepend(h('button', { type: 'button', class: 'modal-x', 'aria-label': 'Close', onclick: m.close }, '×'));
  }

  function signOut(guest) {
    var m = UI.modal(h('div', null, h('h2', null, guest ? 'Quit?' : 'Sign out?'),
      guest ? h('p', null, 'As a guest, your results stay only on this device.') : null,
      h('button', { class: 'btn block danger', id: 'so', style: 'margin-top:14px' }, guest ? 'Quit' : 'Sign out')));
    closeX(m);
    m.el.querySelector('#so').onclick = function () {
      api('logout', {}).then(function () { m.close(); state.user = null; state.dash = null; stopHeartbeat(); go('#/'); });
    };
  }

  function deleteAccount() {
    var em = h('div');
    var m = UI.modal(h('div', null, h('h2', null, 'Delete your results?'), h('p', null, 'This deletes your results and profile in the practice app. It cannot be undone.'), em,
      h('div', { class: 'row', style: 'margin-top:14px' }, h('button', { class: 'btn', id: 'del' }, 'Delete'), h('button', { class: 'btn ghost', id: 'cancel' }, 'Cancel'))));
    m.el.querySelector('#cancel').onclick = m.close;
    m.el.querySelector('#del').onclick = function () {
      api('account/delete', { confirm: true }).then(function () { m.close(); state.user = null; stopHeartbeat(); go('#/'); UI.toast('Your results were deleted.'); }).catch(function (e) { em.replaceChildren(h('div', { class: 'err', role: 'alert' }, e.message)); });
    };
  }

  // ───────── first visit with an englishfever.com account ─────────
  function viewNickname() {
    renderChrome();
    var msg = h('div');
    var nick = h('input', { type: 'text', id: 'fn', value: state.user.nickname, maxlength: '30', autocapitalize: 'off', spellcheck: 'false', required: true });
    var board = h('input', { type: 'checkbox', id: 'fb', checked: true });
    show(h('div', { class: 'card', style: 'max-width:480px;margin:20px auto' }, h('div', { class: 'label' }, 'Welcome'), h('h1', null, 'How should we show your name?'),
      h('form', { onsubmit: function (e) {
        e.preventDefault();
        api('account/profile', { nickname: nick.value, show_on_board: board.checked }).then(function (r) { state.user = r.user; go('#/home'); }).catch(function (er) { msg.replaceChildren(h('div', { class: 'err', role: 'alert' }, er.message)); });
      } }, h('div', { class: 'field' }, h('label', { for: 'fn' }, 'Name'), nick, h('p', { class: 'small muted', style: 'margin:6px 0 0' }, 'Only this name is shown to other learners. It is your first name; you can change it to a nickname.')),
        h('div', { class: 'field' }, h('label', { style: 'display:flex;gap:10px;align-items:center;font-weight:500' }, board, state.config.wall_on ? 'Show me on the activity wall' : 'Show me on the leaderboard')), msg,
        h('button', { class: 'btn block', type: 'submit' }, 'Continue'))));
  }

  // ───────── teacher ─────────
  function viewTeacher() {
    api('teacher/students').then(function (r) {
      var all = r.students, sortKey = 'last_seen', dir = -1, q = '';
      // who the list shows: my students (enrolled in my Tutor courses, or added by me), all registered users, or everyone including guests
      // a teacher who is not the admin gets only the learners in their own courses, from the server (teacher, 14 December)
      var VIEWS = state.user.admin ? [['mine', 'My students'], ['registered', 'Registered'], ['all', 'Everyone']] : [['mine', 'My students']];
      function inView(s, v) { return v === 'all' || (v === 'registered' && s.provider !== 'guest') || (v === 'mine' && !!s.mine); }
      var view = null; try { view = localStorage.getItem('ef_tview'); } catch (e) {}
      if (!VIEWS.some(function (x) { return x[0] === view; })) view = all.some(function (s) { return s.mine; }) ? 'mine' : 'registered';
      var statsBox = h('div', { class: 'grid g4', style: 'margin-bottom:16px' });
      var exportLink = h('a', { class: 'btn ghost small', download: '' }, 'Export answers (CSV)');
      var tabs = h('div', { class: 'tabs', role: 'tablist', style: 'max-width:520px' });
      function drawTabs() {
        tabs.replaceChildren.apply(tabs, VIEWS.map(function (x) {
          var n = all.filter(function (s) { return inView(s, x[0]); }).length;
          return h('button', { role: 'tab', 'aria-selected': String(x[0] === view), onclick: function () { view = x[0]; try { localStorage.setItem('ef_tview', view); } catch (e) {} draw(); } }, x[1] + ' (' + n + ')');
        }));
      }
      function drawStats(list) {
        var weekActive = list.filter(function (s) { return s.week_answers > 0; }).length;
        var withAcc = list.filter(function (s) { return s.accuracy !== null; });
        var avg = withAcc.length ? Math.round(withAcc.reduce(function (a, s) { return a + s.accuracy; }, 0) / withAcc.length) : null;
        var weekMin = list.reduce(function (a, s) { return a + s.week_minutes; }, 0);
        statsBox.replaceChildren(stat('users', list.length, view === 'all' ? 'learners' : (view === 'mine' ? 'my students' : 'registered')), stat('flame', weekActive, 'active this week'), stat('check', avg === null ? '–' : avg + '%', 'average correct'), stat('clock', UI.fmtDuration(weekMin * 60), 'practised this week'));
      }
      var tbody = h('tbody');
      var cols = [
        ['nickname', 'Student'], ['level_est', 'Level'], ['last_seen', 'Last active'], ['week_minutes', 'Week (min)', 'r'], ['week_answers', 'Week questions', 'r'],
        ['total_minutes', 'Total (min)', 'r'], ['xp', 'XP', 'r'], ['accuracy', 'Correct', 'r'], ['streak', 'Streak', 'r'],
      ];
      var thead = h('thead', null, h('tr', null, cols.map(function (c) {
        return h('th', { class: c[2] || '', 'data-k': c[0], tabindex: '0', role: 'columnheader', onclick: function () { sortBy(c[0]); }, onkeydown: function (e) { if (e.key === 'Enter') sortBy(c[0]); } }, c[1]);
      })));
      function sortBy(k) { if (sortKey === k) dir = -dir; else { sortKey = k; dir = (k === 'nickname' || k === 'level_est') ? 1 : -1; } draw(); }
      function draw() {
        thead.querySelectorAll('th').forEach(function (t) { if (t.getAttribute('data-k') === sortKey) t.setAttribute('aria-sort', dir > 0 ? 'ascending' : 'descending'); else t.removeAttribute('aria-sort'); });
        drawTabs(); drawStats(all.filter(function (s) { return inView(s, view); }));
        exportLink.href = 'api.php?r=teacher/export&view=' + view;
        var rows = all.filter(function (s) { return inView(s, view) && (!q || (s.nickname + ' ' + (s.full_name || '')).toLowerCase().indexOf(q) >= 0); });
        rows.sort(function (a, b) {
          var x = a[sortKey], y = b[sortKey];
          if (x === null || x === undefined) x = (typeof y === 'string') ? '' : -1;
          if (y === null || y === undefined) y = (typeof x === 'string') ? '' : -1;
          if (typeof x === 'string') return dir * x.localeCompare(y);
          return dir * (x - y);
        });
        tbody.replaceChildren.apply(tbody, rows.length ? rows.map(function (s) {
          return h('tr', null,
            h('td', { class: 'name' }, h('span', { class: 'row', style: 'gap:10px;flex-wrap:nowrap' }, UI.avatar(s.avatar, s.nickname, 26), h('a', { href: '#/teacher/student/' + s.id }, s.nickname)), s.provider === 'guest' ? h('span', { class: 'pill', style: 'margin-left:8px' }, 'guest') : null, s.full_name && s.full_name !== s.nickname ? h('div', { class: 'small muted' }, s.full_name) : null, s.provider === 'guest' ? h('div', { class: 'small muted' }, 'first seen ' + UI.fmtAgo(s.joined)) : null),
            h('td', null, s.placement_level ? h('span', { class: 'pill dark', title: 'Placement test' }, lv(s.placement_level)) : null,
              s.placement_at ? h('span', { class: 'small muted' }, ' ' + new Date(s.placement_at * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })) : null,
              s.level_est ? h('div', { class: 'small muted', title: 'Estimate from practice answers' }, 'practice ≈ ' + lv(s.level_est)) : (s.placement_level ? null : h('span', { class: 'muted' }, '–'))),
            h('td', null, UI.fmtAgo(s.last_seen)), h('td', { class: 'r num' }, String(s.week_minutes)), h('td', { class: 'r num' }, String(s.week_answers)),
            h('td', { class: 'r num' }, String(s.total_minutes)), h('td', { class: 'r num' }, String(s.xp)),
            h('td', { class: 'r num' }, s.accuracy === null ? '–' : s.accuracy + '%'), h('td', { class: 'r num' }, String(s.streak)));
        }) : [h('tr', null, h('td', { colspan: String(cols.length), class: 'empty' }, q ? 'No one matches.' : (view === 'mine' ? 'No students here yet. Open a learner and choose “Add to my students”.' : 'No learners yet. Share the practice link.')))]);
      }
      var search = h('input', { type: 'text', placeholder: 'Search students', 'aria-label': 'Search students', style: 'max-width:260px', oninput: function () { q = search.value.trim().toLowerCase(); draw(); } });
      draw();
      api('advent').then(function (r) {   // the Advent calendar with every door open, to check the doors (teacher, 3 December)
        var box = document.getElementById('calbox');
        if (box && r.advent) box.replaceChildren(h('div', { style: 'margin-bottom:14px' }, adventCard(r.advent)));
      }).catch(function () {});
      api('teacher/sync-status').then(function (st) {
        var box = document.getElementById('syncbox');
        if (!box || !st.configured) return;
        var bad = !!st.last_error;
        box.replaceChildren(h('div', { class: 'card pad-s', style: 'margin-bottom:14px;' + (bad ? 'border-color:var(--bad)' : '') },
          h('b', { style: 'color:var(--text)' }, 'Website activity tracker: '), bad ? 'problem' : (st.last_ok ? 'connected' : 'waiting for the first practice session'),
          st.last_ok ? h('span', { class: 'small muted' }, ' · last sent ' + UI.fmtAgo(st.last_ok)) : null,
          st.students_waiting ? h('span', { class: 'small muted' }, ' · ' + st.students_waiting + ' waiting') : null,
          bad ? h('div', { class: 'small', style: 'margin-top:6px;color:var(--bad)' }, st.last_error) : null));
      }).catch(function () {});
      if (state.user.admin) api('teacher/research').then(function (st) {
        var box = document.getElementById('researchbox');
        if (!box) return;
        function dl(file, label) { return h('a', { class: 'btn ghost small', href: 'api.php?r=teacher/research-export&file=' + file, download: '' }, label); }
        box.replaceChildren(h('div', { class: 'card', style: 'margin-bottom:14px' },
          h('div', { class: 'label' }, 'Learning study'),
          h('p', { style: 'margin:4px 0 10px' }, h('b', { style: 'color:var(--text)' }, String(st.joined)), ' registered learners in the study, ' + st.declined + ' said no (Profile → Your data → Research).'),
          h('div', { class: 'row' }, dl('people', 'People (CSV)'), dl('days', 'Days (CSV)'), dl('answers', 'Answers (CSV)'), dl('readme', 'Read me (TXT)')),
          h('p', { class: 'small muted', style: 'margin:10px 0 0' }, 'No names in these files. All data from registration; test accounts and those who said no are left out.')));
      }).catch(function () {});
      show(h('div', null,
        h('div', { class: 'hello' }, h('div', null, h('div', { class: 'label' }, 'Teacher'), h('h1', { style: 'margin:0' }, 'Students')),
          h('span', { class: 'row', style: 'gap:14px' }, state.user.admin ? h('a', { class: 'linkbtn small', href: '#/evidence' }, 'Learning evidence') : null, exportLink)),
        tabs, statsBox,
        h('div', { id: 'calbox' }),
        h('div', { id: 'syncbox' }),
        h('div', { id: 'researchbox' }),
        h('div', { class: 'row', style: 'margin-bottom:12px' }, search),
        h('div', { class: 'tablewrap' }, h('table', null, thead, tbody))));
    }).catch(fail);
  }

  function viewTeacherStudent(id) {
    api('teacher/student', undefined, { id: id }).then(function (r) {
      var u = r.user, d = r.dashboard;
      var again = function () { viewTeacherStudent(id); };
      var moder = !state.user.admin ? (u.mine === 'course' ? h('div', { class: 'row' }, h('span', { class: 'pill good' }, 'In your Tutor course')) : null) : h('div', { class: 'row' },
        u.provider === 'guest' ? null : h('button', { class: 'btn ghost small', onclick: function () { api('teacher/moderate', { user_id: u.id, hide: !u.board_hidden }).then(again).catch(fail); } }, u.board_hidden ? 'Show on leaderboard' : 'Hide from leaderboard'),
        u.mine === 'course' ? h('span', { class: 'pill good' }, 'In your Tutor course')
          : h('button', { class: 'btn ghost small', onclick: function () { api('teacher/mine', { user_id: u.id, mine: u.mine !== 'added' }).then(again).catch(fail); } }, u.mine === 'added' ? 'Remove from my students' : 'Add to my students'),
        h('button', { class: 'btn ghost small' + (u.is_test ? ' on' : ''), title: 'Test accounts are left out of Learning evidence, Usage and the research export', onclick: function () { api('teacher/test-account', { user_id: u.id, test: !u.is_test }).then(again).catch(fail); } }, u.is_test ? 'Test account ✓ (undo)' : 'Mark as test account'),
        h('button', { class: 'btn ghost small', onclick: function () { if (confirm('Replace this name with "Learner ####"?')) api('teacher/moderate', { user_id: u.id, reset_name: true }).then(again).catch(fail); } }, 'Reset name'));
      var maxMin = Math.max.apply(null, r.days.map(function (x) { return x.minutes; }).concat([5]));
      var days = h('div', { class: 'bars', style: 'height:100px', role: 'img', 'aria-label': 'Minutes per day, last 30 days' }, r.days.map(function (x, i) {
        return h('div', { class: 'b', title: x.day + ': ' + x.minutes + ' min, ' + x.answers + ' questions' }, h('div', { class: 'col' + (i === r.days.length - 1 ? ' today' : ''), style: 'max-width:14px;height:' + Math.max(3, Math.round(80 * x.minutes / maxMin)) + 'px' }));
      }));
      var skillRows = d.skills.filter(function (s) { return s.n > 0; }).map(function (s) {
        return h('tr', null, h('td', null, s.label), h('td', null, areaLabel(s.area)), h('td', null, s.level_est ? h('span', { class: 'pill dark' }, '≈ ' + lv(s.level_est)) : h('span', { class: 'muted' }, 'few tasks')), h('td', { class: 'r num' }, String(s.n)), h('td', { class: 'r num' }, s.accuracy + '%'));
      });
      var rep = d.placement && d.placement.report;
      show(h('div', null,
        h('a', { href: '#/teacher', class: 'small' }, '← All students'),
        h('div', { class: 'hello', style: 'margin-top:8px' }, h('div', { class: 'row', style: 'gap:14px;flex-wrap:nowrap' }, UI.avatar(u.avatar, u.nickname, 56), h('div', null, h('div', { class: 'label' }, 'Student'), h('h1', { style: 'margin:0' }, u.nickname), h('p', { class: 'muted small' }, (u.full_name ? u.full_name + ' · ' : '') + (u.provider === 'guest' ? 'guest (not registered)' : 'englishfever.com account') + ' · joined ' + UI.fmtAgo(u.joined) + ' · last active ' + UI.fmtAgo(u.last_seen)))), moder),
        h('div', { class: 'grid g4', style: 'margin-bottom:16px' }, stat('clock', UI.fmtDuration(d.totals.seconds), 'time practised'), stat('check', d.totals.accuracy === null ? '–' : d.totals.accuracy + '%', 'correct (' + d.totals.answers + ' tasks)'), stat('flame', d.streak.current + ' / ' + d.streak.best, 'streak (best)'), stat('bolt', d.totals.xp, 'XP')),
        h('div', { class: 'grid g2', style: 'margin-bottom:16px' },
          h('div', { class: 'card' }, h('h2', null, 'Last 30 days'), days),
          h('div', { class: 'card' }, h('h2', null, 'Thinking levels'), bloomBars(d.bloom))),
        rep ? h('div', { class: 'card', style: 'margin-bottom:16px' }, h('h2', null, 'Placement test'), h('p', null, 'Level: ', h('span', { class: 'levelbadge', style: 'font-size:1.1rem;padding:3px 12px' }, rep.overall_level), ' · ' + UI.fmtAgo(d.placement.at) + ' · ' + rep.correct + '/' + rep.n + ' correct'),
          h('p', { class: 'small' }, h('b', null, 'Gaps: '), rep.gaps.map(function (g) { return g.label + ' (' + g.level + ')'; }).join(', '))) : null,
        h('div', { class: 'card', style: 'margin-bottom:16px;padding:0;overflow:hidden' }, h('h2', { style: 'padding:18px 18px 0' }, 'Topics'),
          skillRows.length ? h('div', { class: 'tablewrap', style: 'border:0;border-radius:0' }, h('table', null, h('thead', null, h('tr', null, ['Topic', 'Area', 'Level', 'Questions', 'Correct'].map(function (t, i) { return h('th', { class: i > 2 ? 'r' : '' }, t); }))), h('tbody', null, skillRows))) : h('p', { class: 'empty' }, 'No tasks done yet.')),
        h('div', { class: 'card', style: 'padding:0;overflow:hidden' }, h('h2', { style: 'padding:18px 18px 0' }, 'Recent answers'),
          r.recent.length ? h('div', { class: 'tablewrap', style: 'border:0;border-radius:0' }, h('table', null, h('thead', null, h('tr', null, ['When', 'Question', 'Answer', '', 'Level', 'Thinking', 'Sec'].map(function (t) { return h('th', null, t); }))),
            h('tbody', null, r.recent.map(function (a) {
              return h('tr', null, h('td', { class: 'small' }, UI.fmtDate(a.at)), h('td', { style: 'max-width:340px;overflow:hidden;text-overflow:ellipsis' }, a.q, h('div', { class: 'small muted' }, a.id)),
                h('td', { style: 'max-width:260px' }, a.answer || '', a.key ? h('div', { class: 'small muted' }, 'Expected: ' + a.key) : null, a.note ? h('div', { class: 'small note-tip' }, 'Accepted with a tip: ' + a.note) : null),
                h('td', null, h('span', { class: 'pill ' + (a.correct ? 'good' : 'pink') }, a.correct ? '✓' : '✗')), h('td', null, a.level), h('td', null, bloomName(a.bloom)), h('td', { class: 'num' }, String(a.seconds)));
            })))) : h('p', { class: 'empty' }, 'No answers yet.'))));
    }).catch(fail);
  }

  boot();
})();
