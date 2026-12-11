// Drives a whole five-cup cupping the way SPEC.md's tap count assumes, counts every tap, and takes screenshots.
// From this folder: python3 -m http.server 8765 & then: node tools/walkthrough.js <folder for screenshots>
const { chromium, devices } = require('playwright');
const out = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 14'], viewport: { width: 390, height: 664 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.clock.install({ time: new Date('2026-12-12T10:00:00') });
  await p.goto('http://localhost:8765/index.html');
  let taps = 0; const count = {};
  const tap = async (sel, why) => { await p.locator(sel).first().tap(); taps++; count[why] = (count[why] || 0) + 1; };
  const note = async (cat, name, s, why) => { await tap(`.tile[data-cat="${cat}"]`, why); await tap(`.body .chip:text-is("${name}")`, why); await tap(`.str button[data-s="${s}"]`, why); };
  const track = async (kind, attr, v, why) => {
    const box = await p.locator(`.tr[data-kind="${kind}"][data-attr="${attr}"]`).first().boundingBox();
    const x = kind === 'intensity' ? box.x + box.width * ((v === 0 ? 0.35 : 0.7 + v - 0.5) / 15.7) : box.x + 58 + (box.width - 58) * ((v - 0.5) / 9);
    await p.touchscreen.tap(x, box.y + box.height / 2); taps++; count[why] = (count[why] || 0) + 1;
  };
  const shot = n => p.screenshot({ path: `${out}/${n}.png` });
  await shot('1-table');
  await p.locator('[data-act=start]').tap();                       // before the pour: not counted
  await note('floral', 'Jasmine', 2, 'dry'); taps -= 3; delete count.dry;
  await shot('2-dry');
  await tap('[data-act=pour]', 'pour');
  await p.clock.fastForward('04:00');
  for (let i = 0; i < 5; i++) { await note('fruity', ['Berry', 'Lemon', 'Peach', 'Fruity', 'Cherry'][i], 2, 'break: 1 aroma note'); if (i === 0) await shot('3-crust'); await tap('.next', 'next cup'); }
  await p.clock.fastForward('04:30');
  for (let i = 0; i < 5; i++) {
    await note('fruity', 'Blackberry', 2, 'hot: 3 notes'); await note('sweet', 'Honey', 1, 'hot: 3 notes');
    if (i === 0) { await p.locator('.tile[data-cat="nutty-cocoa"]').tap(); await p.locator('.body .chip:text-is("Dark chocolate")').tap(); await shot('4-picker'); await p.locator('.str button[data-s="3"]').tap(); taps += 3; count['hot: 3 notes'] += 3; }
    else await note('nutty-cocoa', 'Dark chocolate', 3, 'hot: 3 notes');
    let k = 0; for (const a of ['acidity', 'sweetness', 'body', 'finish']) { await track('intensity', a, 7 + k + i, 'hot: 4 scales, how much and how good'); await track('quality', a, 5 + k, 'hot: 4 scales, how much and how good'); k++; }
    if (i === 0) await shot('5-hot');
    await tap('.next', 'next cup'); await p.clock.fastForward('00:25');
  }
  await p.clock.fastForward('04:00');
  for (let i = 0; i < 5; i++) {
    if (i === 0) await shot('6-warm-arrive');
    await tap('.marks .chip:text("Blackberry")', 'warm: 1 held, 1 gone, 1 new'); if (i === 0) await shot('7-held'); await tap('.str button[data-s="2"]', 'warm: 1 held, 1 gone, 1 new');
    await tap('.marks .chip:text("Honey")', 'warm: 1 held, 1 gone, 1 new'); await tap('.str button[data-s="0"]', 'warm: 1 held, 1 gone, 1 new');
    await note('fruity', 'Plum', 2, 'warm: 1 held, 1 gone, 1 new');
    await track('intensity', 'acidity', 9 + i, 'warm: 2 scale values moved'); await track('quality', 'sweetness', 7, 'warm: 2 scale values moved');
    if (i === 0) await shot('8-warm');
    await tap('.next', 'next cup'); await p.clock.fastForward('00:20');
  }
  await p.clock.fastForward('05:00');
  for (let i = 0; i < 5; i++) {
    await tap('.marks .chip:text("Blackberry")', 'cool: 2 held'); await tap('.str button[data-s="1"]', 'cool: 2 held');
    await tap('.marks .chip:text("Plum")', 'cool: 2 held'); await tap('.str button[data-s="2"]', 'cool: 2 held');
    await track('quality', 'finish', 6, 'cool: 1 scale value moved');
    if (i < 4) await tap('.next', 'next cup'); await p.clock.fastForward('00:15');
  }
  await tap('[data-act=finish]', 'finish');
  await shot('9-finish');
  for (let i = 0; i < 5; i++) { const box = await p.locator('.ov .tr').nth(i).boundingBox(); await p.locator('.ov .tr').nth(i).scrollIntoViewIfNeeded(); const b2 = await p.locator('.ov .tr').nth(i).boundingBox(); await p.touchscreen.tap(b2.x + 58 + (b2.width - 58) * (6.5 / 9), b2.y + b2.height / 2); taps++; count['overall'] = (count['overall'] || 0) + 1; }
  await p.screenshot({ path: `${out}/10-finish-overall.png`, fullPage: false });
  const before = await p.evaluate(() => JSON.parse(localStorage.getItem('cupping-walk-v1')));
  await p.reload();                                                 // a reload must lose nothing
  const after = await p.evaluate(() => JSON.parse(localStorage.getItem('cupping-walk-v1')));
  const same = JSON.stringify(before.table.marks) === JSON.stringify(after.table.marks) && await p.locator('h1:text("Finish")').count() === 1;
  const t = after.table;
  const kinds = {}; t.marks.forEach(m => kinds[m.kind] = (kinds[m.kind] || 0) + 1);
  const c1 = t.cups[0].id;
  console.log(JSON.stringify({ taps, count, reloadKeepsEverything: same, marks: t.marks.length, kinds,
    cup1: t.marks.filter(m => m.cupId === c1).map(m => [m.min, m.kind, m.name || m.attr, m.strength ?? m.value].join(' ')), errs }, null, 1));
  await tap('[data-act=submit]', 'submit');
  await shot('11-after-submit');
  console.log('total taps pour to submit:', taps, 'archive:', await p.evaluate(() => JSON.parse(localStorage.getItem('cupping-walk-v1')).archive.length));
  await b.close();
})();
