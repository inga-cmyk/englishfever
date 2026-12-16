/* First-use guided tour (teacher, 6 December): short tips beside the real buttons. The learner taps the
   lit button to go on, so the first steps through the app are done, not only read. Shown once to a new
   learner (Home still asks for the level or "Where do you want to start?"); again from Profile.
   Plain DOM, no access to app.js: it finds the buttons by their link or their words. */
(function () {
  'use strict';
  var KEY = 'ef_tour1';
  var mem = {};
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } }

  function vis(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; }
  function byText(sel, re) { var a = document.querySelectorAll(sel); for (var i = 0; i < a.length; i++) if (vis(a[i]) && re.test(a[i].textContent.trim())) return a[i]; return null; }
  function navLink(hash) { var a = document.querySelectorAll('.tabbar a[href="' + hash + '"], .nav a[href="' + hash + '"]'); for (var i = 0; i < a.length; i++) if (vis(a[i])) return a[i]; return null; }
  function card(el) { return el && (el.closest('.card') || el); }
  function page() { return (location.hash || '#/').replace(/^#\/?/, '').split('/')[0]; }

  // Each step: where (page), what to light, the words (EN + LV), and how it goes on:
  // tap = the learner taps the lit thing (the step goes on by itself), next = a "Next" button.
  var STEPS = [
    { page: 'home', find: function () { return document.querySelector('#app .home-ring') || card(byText('#app h2', /^What's your English level\?$/)); }, skipIfMissing: true, next: true,
      en: 'Start here. You choose your level, then a short test or practice right away.', lv: 'Sāc šeit. Izvēlies līmeni, tad īsu testu vai uzreiz treniņu.' },
    { page: 'home', find: function () { return navLink('#/rules'); }, tap: 'rules',
      en: '<b>Grammar rules</b>: a short card for each grammar point, and you choose topics to practise. Tap to open.', lv: '<b>Grammar rules</b>: īsa kartīte katram gramatikas punktam, un te izvēlies tēmas treniņam. Atver!' },
    { page: 'rules', find: function () { return document.querySelector('#app .rtile') || document.querySelector('#app .langswitch'); }, next: true,
      en: 'Tap a card to choose the topic, then <b>Start</b> at the bottom. The round button with a question mark opens the rule.', lv: 'Spied kartīti, lai izvēlētos tēmu, tad apakšā <b>Start</b>. Apaļā poga ar jautājuma zīmi atver likumu.' },
    { page: 'rules', find: function () { return navLink('#/practice'); }, tap: 'practice',
      en: 'Now tap <b>Progress</b>.', lv: 'Tagad spied <b>Progress</b>.' },
    { page: 'practice', find: function () { return document.querySelector('#app .hello') || document.querySelector('#app .card'); }, next: true,
      en: 'Your progress: this week, your level and your next steps.', lv: 'Tavs progress: šī nedēļa, tavs līmenis un nākamie soļi.' },
    { page: 'practice', find: function () { var a = document.querySelector('.topbar .avatar-link'); return a && vis(a) ? a : navLink('#/profile'); }, tap: 'profile',
      en: 'Your profile: tap your picture in the top corner.', lv: 'Tavs profils: spied savu attēliņu augšējā stūrī.' },
    { page: 'profile', find: function () { return card(byText('#app h2', /^Your avatar$/)); }, next: true,
      en: 'Your avatar: tap <b>Change</b> to choose a picture and a colour.', lv: 'Tavs avatārs: spied <b>Change</b> un izvēlies attēlu un krāsu.' },
    { page: 'profile', find: function () { var l = byText('#app label', /^(Your name|Display name)$/); return l && (l.closest('.field') || l); }, next: true,
      en: 'Change your name here.', lv: 'Te vari nomainīt savu vārdu.' },
    { page: 'profile', find: function () { return card(byText('#app h2', /^Explanations$/)); }, next: true,
      en: 'Explanations after each answer: English or Latvian.', lv: 'Skaidrojumi pēc atbildes: angliski vai latviski.' },
    { page: 'profile', find: function () { return navLink('#/home'); }, tap: 'home',
      en: 'Back to <b>Home</b>.', lv: 'Atpakaļ uz <b>Home</b>.' },
    { page: 'home', find: function () { return document.querySelector('#app .home-ring') || byText('#app button, #app a', /^(Start \d+ questions|Practise now|Keep going|Continue|Start the test|Take a level test)/); }, tap: 'inside', last: true,
      en: 'Ready? Tap the big button to start.', lv: 'Gatavs? Spied lielo pogu un sāc!' }
  ];
  // one-time tips in the first practice session
  var TIPS = [
    { id: 'q', find: function () { return byText('#app button', /^\?$/); }, en: 'Not sure? The round button with a question mark opens the rule card.', lv: 'Nezini atbildi? Apaļā poga ar jautājuma zīmi atver likuma kartīti.' },
    { id: 'rate', find: function () { return byText('#app button', /^👎$/); }, en: 'Something wrong with a question? Tap <b>👎</b> and tell us.', lv: 'Jautājumā kaut kas nav kārtībā? Spied <b>👎</b> un uzraksti.' }
  ];

  var box, ring, cur = null, timer = null, onTap = null;
  function ui() {
    if (box) return;
    ring = document.createElement('div'); ring.className = 'gt-ring'; ring.setAttribute('aria-hidden', 'true');
    box = document.createElement('div'); box.className = 'gt-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-live', 'polite');
    document.body.appendChild(ring); document.body.appendChild(box);
    window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
  }
  function hide() { if (box) { box.style.display = 'none'; ring.style.display = 'none'; } detach(); cur = null; }
  function detach() { if (onTap) { document.removeEventListener('click', onTap, true); onTap = null; } }

  function place() {
    if (!cur || !box || box.style.display === 'none') return;
    var el = cur.el, vw = window.innerWidth, vh = window.innerHeight;
    if (!el || !document.body.contains(el)) { ring.style.display = 'none'; var fw = Math.min(340, vw - 32); box.style.width = fw + 'px'; box.style.right = 'auto'; box.style.left = ((vw - fw) / 2) + 'px'; box.style.top = Math.max(8, vh - box.offsetHeight - 96) + 'px'; return; }
    var r = el.getBoundingClientRect(), pad = 6;
    ring.style.display = 'block';
    ring.style.left = (r.left - pad) + 'px'; ring.style.top = (r.top - pad) + 'px';
    ring.style.width = (r.width + pad * 2) + 'px'; ring.style.height = (r.height + pad * 2) + 'px';
    var w = Math.min(340, vw - 32); box.style.width = w + 'px'; box.style.right = 'auto';
    var left = Math.max(16, Math.min(vw - w - 16, r.left + r.width / 2 - w / 2)); box.style.left = left + 'px';
    var bh = box.offsetHeight, below = r.bottom + pad + 12;
    var top = (below + bh < vh - 8) ? below : Math.max(8, r.top - pad - 12 - bh);
    box.style.top = top + 'px';
    box.classList.toggle('gt-up', top < r.top);
  }

  function render(o, opts) {
    ui();
    box.replaceChildren();
    var p1 = document.createElement('p'); p1.className = 'gt-en'; p1.innerHTML = o.en;
    var p2 = document.createElement('p'); p2.className = 'gt-lv'; p2.innerHTML = o.lv;
    var row = document.createElement('div'); row.className = 'gt-row';
    if (opts.count) { var c = document.createElement('span'); c.className = 'gt-count'; c.textContent = opts.count; row.appendChild(c); }
    var sp = document.createElement('span'); sp.style.flex = '1'; row.appendChild(sp);
    if (opts.next) { var n = document.createElement('button'); n.type = 'button'; n.className = 'btn small gt-next'; n.textContent = opts.nextLabel || 'Next'; n.onclick = opts.next; row.appendChild(n); }
    var x = document.createElement('button'); x.type = 'button'; x.className = 'gt-x'; x.setAttribute('aria-label', opts.skip ? 'Close the tour' : 'Close'); x.innerHTML = '&times;';
    x.onclick = opts.skip || opts.next;
    box.appendChild(x); box.appendChild(p1); box.appendChild(p2); box.appendChild(row);
    box.style.display = 'block';
    cur = { el: opts.el };
    if (opts.el) { try { opts.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { opts.el.scrollIntoView(); } }
    place(); setTimeout(place, 350); setTimeout(place, 800);
  }

  function step() { var s = get(KEY); return (s && /^\d+$/.test(s)) ? +s : (s === 'done' ? -1 : null); }
  function finish() { set(KEY, 'done'); hide(); }
  function goTo(i) { set(KEY, String(i)); hide(); clearTimeout(timer); timer = setTimeout(run, 250); }

  function find(fn, cb, tries) {   // views draw after a request: look again for up to ~5 s
    var el = fn();
    if (el) return cb(el);
    if ((tries || 0) > 25) return cb(null);
    clearTimeout(timer); timer = setTimeout(function () { find(fn, cb, (tries || 0) + 1); }, 200);
  }

  function run() {
    hide();
    var i = step();
    if (i === null || i < 0 || i >= STEPS.length) return tips();
    var st = STEPS[i];
    if (page() !== st.page) return;   // waits until the learner is there (route change calls run again)
    find(st.find, function (el) {
      if (!el) { if (st.tap && st.tap !== 'inside' && page() !== st.tap) { set(KEY, String(i + 1)); location.hash = '#/' + st.tap; return; } if (!st.last) return goTo(i + 1); }
      if (page() !== st.page || step() !== i) return;
      var count = (i + 1) + ' / ' + STEPS.length;
      var opts = { el: el, count: count, skip: finish };
      // Next on every step, and a close cross (teacher, 10 December: the tour shows what the app can do, so the learner can walk it through without tapping)
      opts.next = function () {
        if (st.last) return finish();
        if (st.tap && st.tap !== 'inside' && page() !== st.tap) { set(KEY, String(i + 1)); hide(); location.hash = '#/' + st.tap; return; }
        goTo(i + 1);
      };
      if (st.last) opts.nextLabel = 'Finish';
      render(st, opts);
      if (el && st.tap) {
        onTap = function (e) {
          if (box.contains(e.target)) return;
          if (!el.contains(e.target)) return;
          detach();
          if (st.last) { set(KEY, 'done'); set(KEY + 'tips', 'on'); hide(); return; }
          set(KEY, String(i + 1)); hide();
          clearTimeout(timer); timer = setTimeout(run, 400);   // the same page (level chosen) or a new one (hashchange)
        };
        document.addEventListener('click', onTap, true);
      }
    });
  }

  function tips() {   // after the tour: the "?" tip and the 👎 tip, once each, in a session
    if (get(KEY + 'tips') !== 'on' || page() !== 'session') return;
    var t = null;
    for (var k = 0; k < TIPS.length; k++) if (get(KEY + 'tip_' + TIPS[k].id) !== 'seen' && TIPS[k].find()) { t = TIPS[k]; break; }
    if (!t) return;
    render(t, { el: t.find(), next: function () { set(KEY + 'tip_' + t.id, 'seen'); hide(); setTimeout(tips, 200); }, nextLabel: 'OK' });
  }

  // a new learner: Home still asks for the level, or "Where do you want to start?", and no tour yet
  function maybeStart() {
    if (step() !== null || page() !== 'home') return;
    if (document.querySelector('.nav a[href="#/teacher"], .tabbar a[href="#/teacher"]')) return;
    find(function () { return byText('#app .home-ring', /^Start practice/) || byText('#app h2', /^(What's your English level\?|Where do you want to start\?)$/) || byText('#app h2', /^My learning path$/); }, function (h) {
      if (!h || step() !== null || /My learning path/.test(h.textContent)) return;
      set(KEY, '0'); run();
    });
  }

  // Profile: "Show the tour again"
  function profileButton() {
    if (page() !== 'profile') return;
    find(function () { return byText('#app h2', /^Explanations$/); }, function (h) {
      if (!h || document.querySelector('.gt-again')) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost small gt-again'; b.textContent = 'Show the tour again';
      b.onclick = function () { set(KEY, '1'); location.hash = '#/home'; };
      var c = card(h); c.parentNode.insertBefore(b, c.nextSibling);
    });
  }

  var watch = null;
  function onRoute() {
    hide(); clearTimeout(timer);
    setTimeout(function () { maybeStart(); run(); profileButton(); }, 300);
  }
  window.addEventListener('hashchange', onRoute);
  // a session draws each question and its feedback without a route change: look for tips when #app changes
  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('app'); if (!app || !window.MutationObserver) return;
    watch = new MutationObserver(function () {
      if (page() === 'session' && (!cur)) { clearTimeout(watch.t); watch.t = setTimeout(tips, 300); }
      if (page() === 'home' && step() === 0 && !cur) { clearTimeout(watch.t); watch.t = setTimeout(run, 300); }
    });
    watch.observe(app, { childList: true, subtree: true });
    onRoute();
  });
})();
