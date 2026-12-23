// Нагрузка: полный день в реальном цикле + CPU процесса страницы (CDP).
async (page) => {
  const w = ms => page.waitForTimeout(ms), errors = []; page.on('pageerror', e => errors.push(String(e)));
  await page.setViewportSize({ width: 1280, height: 720 }); await page.goto('http://localhost:5187/?debug'); await page.waitForFunction(() => window.__game);
  const cdp = await page.context().newCDPSession(page); await cdp.send('Performance.enable');
  const measure = async (name, ms) => {
    const g = async () => { const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value])); return { ...m, f: await page.evaluate(() => __game.stats.frames) }; };
    const a = await g(); await w(ms); const b = await g(), s = b.Timestamp - a.Timestamp;
    return `${name}: ${(100 * (b.TaskDuration - a.TaskDuration) / s).toFixed(1)}% ядра, ${((b.f - a.f) / s).toFixed(0)} к/с, heap ${(b.JSHeapUsedSize / 1e6).toFixed(0)} МБ`;
  };
  const out = [await measure('титул', 4000)];
  await page.click('#btn-start'); out.push(await measure('визит секретарши', 7000));
  await page.waitForFunction(() => !__game.game.visiting); await w(700); out.push(await measure('покой', 5000));
  await page.click('.tag:has-text("Входящие")'); await w(1500); out.push(await measure('чтение документа', 4000));
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 }); out.push(await measure('покой, CPU ×6 медленнее', 4000)); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  // весь день: играем автоматически, время ускорено только сдвигом часов
  let sent = 0; const mem = [];
  for (let i = 0; i < 26; i++) {
    const r = await page.evaluate(async i => {
      const { game: g, stage } = __game; if (g.phase !== 'work') return g.phase;
      if (!g.current && g.inbox.length) await g.takeDoc();
      if (g.current) { const p = g.current.root.position.clone(); await g.stampAt(p, { x: 0.5, y: 0.5 }); if (g.current) await g.sendDoc(); }
      else await new Promise(r => setTimeout(r, 1500));
      g.minutes += 15; return stage.renderer.info.memory;
    }, i);
    mem.push(typeof r === 'string' ? r : `${r.geometries}/${r.textures}`);
  }
  await page.evaluate(() => { if (__game.game.phase === 'work') __game.game.minutes = 1079; }); await page.waitForSelector('#end:not([hidden])', { timeout: 15000 });
  await page.screenshot({ path: 'miniCensurator/qa/shots/50-dayend.png' });
  out.push(await measure('финал', 3000), 'geometries/textures: ' + mem.join(' '), 'ошибки: ' + errors.join('; ')); return out;
}
