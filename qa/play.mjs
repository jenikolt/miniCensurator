// Полный день ботом в настоящей игре: визиты, указания, справки, звонки, финал. pnpm run qa [--style=obey|smuggle|reject|chaos|approve|all] [--shots] [--size=390x844 --touch]
import path from 'node:path';
import { args, ROOT, withPage } from '../tools/page.mjs';
const a = args(), styles = !a.style || a.style === 'all' ? ['obey', 'smuggle', 'reject', 'chaos', 'approve'] : [a.style];
await withPage({ size: a.size, touch: !!a.touch }, async p => {
  await p.evaluate(() => { window.ERR = []; addEventListener('unhandledrejection', e => ERR.push(String(e.reason?.stack ?? e.reason))); addEventListener('error', e => ERR.push(e.message)); localStorage.clear(); });
  for (const style of styles) {
    await p.evaluate(() => { const g = __game.game; g.start(); window.LOG = { orders: 0, cards: 0, calls: 0, slips: 0, made: 0, archive: 0, maxCalls: 0, maxTri: 0 }; });
    let over = false, shot = 0;
    for (let i = 0; i < 260 && !over; i++) {
      const r = await p.evaluate(async style => {
        const P = __game, g = P.game, L = window.LOG, vis = id => !document.getElementById(id).hidden, click = id => document.getElementById(id).click();
        const tick = async s => { const f = await P.step(s); L.maxCalls = Math.max(L.maxCalls, f.calls); L.maxTri = Math.max(L.maxTri, f.triangles); };
        let see = '';
        if (vis('card')) { L.cards++; see = 'card'; }
        else if (vis('paper')) { document.getElementById('paper').classList.contains('order') ? L.orders++ : L.slips++; see = 'paper'; }
        if (see) return { see, close: true };
        if (g.phase === 'over') return { over: true };
        if (g.phase === 'ring') { L.calls++; void g.answer(); await tick(0.5); return { see: 'call' }; }
        if (g.phase === 'call') { document.getElementById('call').click(); await tick(0.1); const b = [...document.querySelectorAll('#call-replies button')]; b[Math.floor(Math.random() * b.length)]?.click(); await tick(0.2); return {}; }
        if (g.phase !== 'work') { await tick(0.5); return {}; }
        if (g.view === 'room' && !g.current && g.inbox.length && !g.capsule && !g.flying) { void g.takeDoc(); await tick(0.9); L[g.current?.meta.origin === 'archive' ? 'archive' : 'made']++; return { see: 'doc' }; }
        if (g.view === 'doc' && g.current) {
          await tick(Math.random() * 14 + 4); // читает
          if (g.phase !== 'work' || !g.current) return {};
          const m = g.current.meta, n = g.order?.need, need = n && m.origin === 'made' && (!n.gen || n.gen === m.gen) && (!n.tag || m.tags.includes(n.tag)) && (!n.author || n.author === m.author);
          const hit = async (shape, x = 0.5, y = 0.5) => { g.hold(shape); void g.stampAt({ x: 0, y: 0.79, z: 0.14 }, { x, y }); await tick(0.9); };
          if (style === 'approve' && g.minutes > 640) { g.wet = 3; await hit('approve'); return { see: 'approve' }; }
          if (style === 'chaos') { await hit('round', 0.3, 0.7); if (Math.random() < 0.5) await hit('pass', 0.6, 0.3); }
          else await hit((style === 'obey' && need) || (style === 'smuggle' && Math.random() < 0.7) ? 'pass' : ['round', 'square', 'triangle'][Math.floor(Math.random() * 3)]);
          void g.sendDoc(); await tick(0.8); return { see: 'sent' };
        }
        await tick(1); return {};
      }, style);
      if (a.shots && r.see && ['card', 'paper', 'doc', 'call'].includes(r.see) && shot < 14) await p.screenshot({ path: path.join(ROOT, 'qa/shots', `play-${style}-${String(++shot).padStart(2, '0')}-${r.see}.png`) });
      if (r.close) await p.evaluate(async () => { for (const id of ['card-ok', 'paper-ok']) { const b = document.getElementById(id); if (!b.closest('section').hidden) b.click(); } await __game.step(0.2); });
      over = !!r.over;
    }
    await p.screenshot({ path: path.join(ROOT, 'qa/shots', `play-${style}-end.png`) });
    const s = await p.evaluate(() => ({ day: __game.game.day.id, end: document.getElementById('end-title').textContent, done: __game.game.stats.done, outcomes: __game.game.stats.outcomes, own: __game.game.stats.own, flags: [...__game.game.stats.flags], ...LOG, mem: __game.stage.renderer.info.memory, err: ERR.splice(0) }));
    console.log(style, over ? '' : 'НЕ ЗАКОНЧЕН', JSON.stringify(s));
    if (!over || s.err.length || (style !== 'approve' && (s.done < 6 || !s.orders))) process.exitCode = 1;
  }
});
