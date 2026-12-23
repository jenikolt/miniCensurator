// Осмотр: генераторы, вертикальный телефон, вечер, секретарша крупно.
async (page) => {
  const S = 'miniCensurator/qa/shots/', shot = n => page.screenshot({ path: S + n + '.png' }), w = ms => page.waitForTimeout(ms);
  const open = async (W, H) => { await page.setViewportSize({ width: W, height: H }); await page.goto('http://localhost:5187/?debug'); await page.waitForFunction(() => window.__game); await w(300); };
  await open(1280, 720);
  await page.evaluate(() => { // лист контактов всех генераторов
    const f = __game.game.factory, c = document.createElement('canvas'); c.width = 2000; c.height = 1130; const x = c.getContext('2d'); c.id = 'sheet'; c.style.cssText = 'position:fixed;inset:0;width:1280px;height:720px;z-index:99';
    for (let i = 0; i < 20; i++) { const s = f.make(i >= 9); x.drawImage(s.canvas, (i % 9) * 222, Math.floor(i / 9) * 376, 218, 308); if (i < 9) x.drawImage(s.canvas, (i % 9) * 222, 0, 220, 312); } document.body.append(c);
  }); await shot('20-gen');
  await page.evaluate(() => document.getElementById('sheet').remove());
  await page.click('#btn-start'); await page.waitForFunction(() => __game.game.speech, null, { timeout: 15000 }); await w(300); await shot('21-secretary');
  await w(6500); await page.evaluate(() => { __game.game.minutes = 13 * 60 + 1; __game.game.visitIn = 0; }); await page.waitForFunction(() => __game.game.lunch === 'served' && !__game.game.visiting, null, { timeout: 20000 }); await page.click('.tag:has-text("Пирожок")'); await w(2300); await shot('22-lunch');
  await page.evaluate(() => (__game.game.minutes = 17 * 60 + 40)); await w(1200); await shot('23-evening');
  await open(390, 844); await shot('30-m-title'); await page.click('#btn-start'); await page.waitForFunction(() => __game.game.speech, null, { timeout: 15000 }); await w(400); await shot('31-m-sec'); await w(6000);
  await page.click('.tag:has-text("Входящие")'); await w(1800); await page.mouse.click(195, 250); await w(1000); await shot('32-m-doc'); await page.click('#tab-make'); await w(200); await shot('33-m-make');
  await page.click('#btn-drawer'); await w(1500); await shot('34-m-drawer'); await page.click('#btn-close'); await w(800);
  await page.evaluate(() => { const g = __game.game; g.phase = 'ring'; g.ringT = 0; g.nextRing = 0; g.go('phone'); }); await w(1500); await shot('35-m-ring');
  await open(844, 390); await page.click('#btn-start'); await page.waitForFunction(() => __game.game.inbox.length > 1, null, { timeout: 15000 }); await w(1500); await shot('40-l-room'); await page.click('.tag:has-text("Входящие")'); await w(1800); await shot('41-l-doc');
}
