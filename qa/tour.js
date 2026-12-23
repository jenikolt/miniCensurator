// Сценарий для Playwright (browser_run_code): полный проход с одобрением и звонком.
async (page) => {
  const S = 'miniCensurator/qa/shots/', shot = n => page.screenshot({ path: S + n + '.png' }), w = ms => page.waitForTimeout(ms);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('http://localhost:5187/?debug'); await page.waitForFunction(() => window.__game);
  await page.click('#btn-start'); await page.waitForFunction(() => __game.game.inbox.length > 0, null, { timeout: 15000 }); await w(4500); await shot('10-room');
  await page.click('.tag:has-text("Входящие")'); await w(1800);
  await page.mouse.click(400, 250); await w(900);
  await page.click('[data-shape=square]'); await page.click('text=Порочит честь меньшинств'); await page.mouse.click(520, 420); await w(900);
  await page.click('[data-shape=triangle]'); await page.click('#tab-make'); await page.selectOption('#w-adj', '1'); await page.selectOption('#w-noun', '0'); await page.selectOption('#w-author', '0'); await page.mouse.click(400, 560); await w(900); await shot('11-stamped');
  await page.click('#btn-send'); await w(1500); await shot('12-sent');
  await page.click('.tag:has-text("Входящие")'); await w(1500); await page.click('#btn-drawer'); await w(1500); await shot('13-drawer');
  await page.click('.tag:has-text("Взять")'); await w(700); await shot('14-dry');
  for (let i = 0; i < 3; i++) { await page.click('.tag:has-text("Макнуть")'); await w(900); }
  await page.click('#btn-close'); await w(1500); await page.mouse.click(440, 380); await w(1000); await shot('15-approved');
  await w(3500); await shot('16-ring'); await page.click('.tag:has-text("трубку")'); await w(2500); await shot('17-call');
  for (let i = 0; i < 8 && await page.isHidden('#end'); i++) { await page.click('#call-text'); await w(150); await page.click('#call-replies button'); await w(300); }
  await w(600); await shot('18-end');
  await page.click('#btn-again'); await w(500);
  return page.evaluate(() => ({ phase: __game.game.phase, held: __game.game.held, t: __game.game.minutes, mem: __game.stage.renderer.info.memory }));
}
