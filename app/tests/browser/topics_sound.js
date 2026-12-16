const { chromium, devices } = require('playwright');
const fs = require('fs');
const ITEMS = Object.fromEntries(JSON.parse(fs.readFileSync(require('path').resolve(__dirname, '../../content/items.json'))).map(i => [i.id, i]));
const META = JSON.parse(fs.readFileSync(require('path').resolve(__dirname, '../../content/meta.json')));
const BASE = 'http://127.0.0.1:8099', OUT = __dirname + '/shots/';
const LV = META.levels; const idx = l => LV.indexOf(l);
(async () => {
  const b = await chromium.launch(); let ok = true; const errs = [];
  const check = (n, c, x) => { ok = ok && !!c; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' -> ' + JSON.stringify(x))); };
  const ctx = await b.newContext({ viewport: { width: 1100, height: 1000 } });
  // a stand-in for the browser's sound: count the notes that would play
  await ctx.addInitScript(() => {
    window.__notes = 0;
    window.AudioContext = class { constructor() { this.state = 'running'; this.currentTime = 0; this.destination = {}; }
      createOscillator() { window.__notes++; return { type: '', frequency: { value: 0 }, connect() {}, start() {}, stop() {} }; }
      createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; } resume() {} };
  });
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '/index.html'); await p.waitForSelector('#nick'); await p.waitForTimeout(1400); await p.click('button[type=submit]'); await p.waitForSelector('.home h1, .hello h1');
  const post = (r, d) => p.evaluate(async ([r, d]) => (await fetch('api.php?r=' + r, { method: 'POST', headers: { 'X-EF': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(d) })).json(), [r, d]);

  // the "Your topics" list on Home was removed on 7 December (teacher): its checks are gone; the Practice page picker is tested in menu.js

  // ── sound: off by default, on by choice
  await p.goto(BASE + '/index.html#/profile'); await p.waitForSelector('#snd', { state: 'attached' });
  check('Profile has a Sounds card and it is OFF by default', (await p.locator('#snd').isChecked()) === false);
  await post('session/start', { mode: 'practice', skills: ['present_simple'], level: 'A2.1', length: 10 });
  await p.goto(BASE + '/index.html#/session'); await p.reload(); await p.waitForSelector('.task .q');
  check('speaker button in the session shows "off"', (await p.locator('.speaker').getAttribute('aria-pressed')) === 'false' && /off/i.test(await p.locator('.speaker').getAttribute('aria-label')));
  const answerFirst = async right => {
    await p.waitForSelector('.task .q'); const id = await p.evaluate(async () => (await (await fetch('api.php?r=session%2Fresume')).json()).resume.item.id); const it = ITEMS[id];
    if (it.kind === 'mcq') await p.locator('label.opt[data-opt="' + (right ? it.correct : it.wrong[0]).replace(/"/g, '\\"') + '"]').click();
    else if (it.kind === 'gap' && !it.bank) { const inp = p.locator('.task input.blank'); for (let i = 0; i < it.answers.length; i++) await inp.nth(i).fill(right ? it.answers[i][0] : 'zzz'); }
    else if (it.kind === 'gap' && it.bank) { const esc = t => new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$');
      for (let i = 0; i < it.answers.length; i++) { const good = it.answers[i][0]; const pick = right ? good : (it.bank.find(b => !it.answers[i].includes(b)) || 'zzz');
        await p.locator('.dnd-bank .chip', { hasText: esc(pick) }).first().click(); } }
    else if (it.kind === 'text') await p.fill('.task textarea.type-in', right ? it.answers[0][0] : 'zzz');
    else if (it.kind === 'order') { const toks = it.sentence.split(' '); for (const t of (right ? toks : toks.slice().reverse())) await p.locator('.dnd-bank .chip', { hasText: new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click(); }
    else if (it.kind === 'match') { const rs = it.pairs.map(x => x[1]); for (const t of (right ? rs : rs.slice().reverse())) await p.locator('.dnd-bank .chip', { hasText: new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click(); }
    await p.click('.task .checkbtn'); await p.waitForSelector('.feedback');
  };
  const next = async () => { await p.click('.feedback .nextbtn'); await p.waitForSelector('.task .q'); await p.waitForTimeout(60); };
  await answerFirst(true);
  check('with sound off, nothing is played', (await p.evaluate(() => window.__notes)) === 0);
  await next();
  await p.locator('.speaker').click();
  check('the speaker button turns sound on and plays a sample', (await p.locator('.speaker').getAttribute('aria-pressed')) === 'true' && (await p.evaluate(() => window.__notes)) === 2 && (await p.evaluate(() => localStorage.getItem('ef_sound'))) === '1', await p.evaluate(() => window.__notes));
  await p.evaluate(() => { window.__notes = 0; });
  await answerFirst(true);
  check('a right answer plays two notes', (await p.evaluate(() => window.__notes)) === 2, await p.evaluate(() => window.__notes));
  await next(); await p.evaluate(() => { window.__notes = 0; });
  await answerFirst(false);
  check('a wrong answer plays its own two notes', (await p.evaluate(() => window.__notes)) === 2, await p.evaluate(() => window.__notes));
  // looking back plays nothing
  await p.evaluate(() => { window.__notes = 0; });
  await p.click('.sess-top .linkbtn:has-text("Previous")'); await p.waitForSelector('.feedback'); await p.waitForTimeout(100);
  check('looking back at a task plays nothing', (await p.evaluate(() => window.__notes)) === 0);
  await p.goto(BASE + '/index.html#/profile'); await p.waitForSelector('#snd', { state: 'attached' });
  check('Profile shows the same choice (on) and can switch it off', (await p.locator('#snd').isChecked()) === true);
  await p.locator('label.switch').click();
  check('switched off again and remembered', (await p.evaluate(() => localStorage.getItem('ef_sound'))) === '0');
  await p.reload(); await p.waitForSelector('#snd', { state: 'attached' });
  check('after a reload it is still off', (await p.locator('#snd').isChecked()) === false);

  check('no page errors', errs.length === 0, errs);
  console.log(ok ? '\nALL PASS' : '\nSOME FAILED'); await b.close(); process.exit(ok ? 0 : 1);
})();
