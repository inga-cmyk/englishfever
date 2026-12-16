// Fix it now (teacher, 16 December): wrong answers move to the end of the row after the last question and come back in the same session.
//   node fix_now_ui.js   (dev server on 127.0.0.1:8099, fresh database)
const { chromium } = require('playwright');
const fs = require('fs');
const ITEMS = Object.fromEntries(JSON.parse(fs.readFileSync(require('path').resolve(__dirname, '../../content/items.json'))).map(i => [i.id, i]));
const BASE = 'http://127.0.0.1:8099', OUT = process.env.SHOTS || (__dirname + '/shots/');
(async () => {
  const b = await chromium.launch(); let ok = true; const errs = [];
  const check = (n, c, x) => { ok = ok && !!c; if (!c) console.log('FAIL ' + n + ' -> ' + JSON.stringify(x)); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: process.env.SHOTS ? 2 : 1 }); const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });   // missing images (site logo) on the dev server are not this test's concern
  let curId = null;
  p.on('response', async r => {
    const u = r.url(); if (!/api\.php\?r=session(\/|%2F)(start|answer|resume)/.test(u)) return;
    try { const j = await r.json(); curId = (j.item && j.item.id) || (j.next && j.next.id) || (j.resume && j.resume.item && j.resume.item.id) || curId; } catch (e) {}
  });
  await p.goto(BASE + '/index.html'); await p.waitForSelector('#nick'); await p.waitForTimeout(1400); await p.click('button[type=submit]'); await p.waitForTimeout(1500);
  const post = (r, d) => p.evaluate(async ([r, d]) => (await fetch('api.php?r=' + r, { method: 'POST', headers: { 'X-EF': '1', 'Content-Type': 'application/json' }, body: JSON.stringify(d) })).json(), [r, d]);
  const s0 = await post('session/start', { mode: 'practice', skills: ['present_simple'], level: 'A2.1', length: 10 }); curId = s0.item.id;
  await p.goto(BASE + '/index.html#/session'); await p.reload(); await p.waitForSelector('.task');
  const answered = [];
  async function answerUI(right) {
    await p.waitForSelector('.task .q'); const id = curId; const it = ITEMS[id]; let given;
    const dom = await p.evaluate(() => ({ q: document.querySelector('.task .q').innerText, opts: [...document.querySelectorAll('label.opt')].map(x => x.getAttribute('data-opt')) }));
    if (it.kind === 'mcq' && !dom.opts.includes(right ? it.correct : it.wrong[0])) console.log('MISMATCH', id, JSON.stringify(dom), '| item q:', it.q, '| correct', it.correct, '| wrong', it.wrong);
    if (it.kind === 'mcq') { given = right ? it.correct : it.wrong[0]; await p.locator('label.opt[data-opt="' + given.replace(/"/g, '\\"') + '"]').click(); }
    else if (it.kind === 'gap' && !it.bank) { given = it.answers.map(a => right ? a[0] : 'zzz'); const inp = p.locator('.task input.blank'); for (let i = 0; i < given.length; i++) await inp.nth(i).fill(given[i]); }
    else if (it.kind === 'text') { given = right ? it.answers[0][0] : 'zzz'; await p.fill('.task textarea.type-in', given); }
    else if (it.kind === 'gap' && it.bank) {
      const ws = it.answers.map(a => a[0]); given = right ? ws : ws.map(() => 'zzz');
      for (const w of (right ? ws : it.bank.filter(x => !ws.includes(x)).slice(0, ws.length))) await p.locator('.dnd-bank .chip', { hasText: new RegExp('^' + w.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&') + '$') }).first().click();
      if (!right) given = it.bank.filter(x => !ws.includes(x)).slice(0, ws.length);
    }
    else if (it.kind === 'order') {
      const toks = it.sentence.split(' '); given = right ? toks.join(' ') : toks.slice().reverse().join(' ');
      for (const t of (right ? toks : toks.slice().reverse())) await p.locator('.dnd-bank .chip', { hasText: new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click();
    }
    else if (it.kind === 'match') {
      const rights = it.pairs.map(x => x[1]); const seq = right ? rights : rights.slice().reverse(); given = seq.join(' | ');
      for (const t of seq) await p.locator('.dnd-bank .chip', { hasText: new RegExp('^' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click();
    }
    else if (it.kind === 'write') { given = right ? it.model : 'zzz'; await p.fill('.task textarea.write', given); }
    else { throw new Error('unexpected kind ' + it.kind); }
    await p.click('.task .checkbtn'); await p.waitForSelector('.feedback');
    answered.push({ id, kind: it.kind, given, right });
  }
  const cont = async () => { await p.locator('.feedback .btn, .feedback button.btn').last().click(); await p.waitForTimeout(250); };
  const skip = async () => { await p.click('.task .skipbtn'); await p.waitForSelector('.feedback'); };
  const plan = ['r', 'r', 'w', 'r', 's', 'r', 'w', 'r', 'r', 'r'];
  for (let q = 0; q < 10; q++) {
    if (plan[q] === 's') await skip(); else await answerUI(plan[q] === 'r');
    if (q === 2 && process.env.SHOTS) await p.screenshot({ path: OUT + 'fix-1-wrong.png' });
    if (q < 9) await cont();
  }
  // Continue after question 10: the row of dots, the red ones pop and come back at the end
  await p.locator('.feedback .btn, .feedback button.btn').last().click();
  await p.waitForSelector('.popscreen');
  const popDots = await p.locator('.poprow .dot').allTextContents();
  check('pop screen: 10 dots and 2 at the end', popDots.length === 12 && popDots[10] === '3' && popDots[11] === '7', popDots);
  await p.waitForTimeout(700); if (process.env.SHOTS) await p.screenshot({ path: OUT + 'fix-2-pop.png' });
  await p.waitForSelector('.task', { timeout: 6000 });
  const rowNow = await p.locator('.dots .dot').evaluateAll(ds => ds.map(d => d.textContent + ':' + d.className.replace('dot', '').trim()));
  check('fixing: the wrong ones have moved to the end of the row', rowNow.length === 10 && rowNow[8].startsWith('3:') && /bad/.test(rowNow[8]) && /now/.test(rowNow[8]) && rowNow[9].startsWith('7:'), rowNow);
  check('the skipped dot stays in its place, striped', rowNow.some(x => x === '5:skip'), rowNow);
  if (process.env.SHOTS) await p.screenshot({ path: OUT + 'fix-3-task.png' });
  // fix 3 right (+5), fix 7 skipped
  await answerUI(true);
  const xp = await p.locator('.feedback .pill.xp').textContent().catch(() => '');
  check('first-try fix: +5 XP', /\+5/.test(xp), xp);
  await cont();
  await skip(); await p.locator('.feedback .btn, .feedback button.btn').last().click();
  await p.waitForSelector('.fixrow-card');
  const sumRow = await p.locator('.fixrow-card .dot').evaluateAll(ds => ds.map(d => d.textContent + ':' + d.className.replace('dot', '').trim()));
  check('summary: 3 fixed (ring), 7 skipped, 5 skipped', sumRow.includes('3:fixed') && sumRow.includes('7:skip') && sumRow.includes('5:skip') && sumRow.length === 10, sumRow);
  check('summary: Back to skipped (2)', (await p.locator('.fixrow-card button').textContent()).includes('Back to skipped (2)'));
  await p.waitForTimeout(900);
  check('no "Let\'s fix these right away" popup after an inline fix', (await p.locator('.fixnow').count()) === 0);
  if (process.env.SHOTS) await p.screenshot({ path: OUT + 'fix-4-summary.png' });
  await p.click('.fixrow-card button'); await p.waitForSelector('.task');
  const back = await p.locator('.dots .dot').count();
  check('Back to skipped: a session of the 2 skipped tasks', back === 2, back);
  check('no page errors', errs.length === 0, errs);
  console.log(ok ? 'ALL PASS: fix-now row' : 'SOME FAILED');
  await b.close(); process.exit(ok ? 0 : 1);
})();
