// Лист контактов документов. pnpm run sheet --name=art --ids=landscape,grid [--n=3] | --archive=all|id,id | --imprint | --own ; [--cell=300] — ширина листа
// Для --ids=all — все генераторы. --tag=birch — вытребовать метку.
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { args, ROOT, withPage } from './page.mjs';
const a = args();
await withPage({}, async p => {
  const res = await p.evaluate(async a => {
    const { factory, content } = __game.game, list = [];
    const err = [];
    const add = fn => { const t = performance.now(); try { const s = fn(); list.push(s); s.ms = performance.now() - t; } catch (e) { err.push(String(e.stack).slice(0, 300)); } };
    if (a.ids) for (const gen of a.ids === 'all' ? [...content.TEXTS, ...content.ARTS].map(g => g.id) : a.ids.split(',')) for (let i = 0; i < +(a.n ?? 1); i++) add(() => factory.make({ gen, tag: a.tag }));
    if (a.archive) for (const it of content.ARCHIVE.filter(x => a.archive === 'all' || a.archive.split(',').includes(x.id))) add(() => factory.archive(it));
    if (a.own) add(() => factory.own(__game.game.day.own));
    if (a.imprint) for (const [s, t] of [['round', 'Вызывает мысли'], ['square', 'Автора на дыбу'], ['triangle', 'Не пущать'], ['pass', 'Пропустить'], ['approve', 'Принято. Одобрено']]) list.push({ canvas: content.makeImprint(s, t, { date: '01.01.27' }), meta: { gen: s, tags: [] }, ms: 0 });
    const cw = +(a.cell ?? 300), n = Math.max(1, Math.min(list.length, Math.floor(1800 / cw))), ch = Math.round((cw * 1018) / 720), c = document.createElement('canvas');
    c.width = n * (cw + 8); c.height = Math.ceil(list.length / n) * (ch + 8); c.id = 'contact';
    const x = c.getContext('2d'); x.fillStyle = '#444'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high';
    list.forEach((s, i) => x.drawImage(s.canvas, (i % n) * (cw + 8) + 4, Math.floor(i / n) * (ch + 8) + 4, cw, s.canvas.height === s.canvas.width ? cw : ch));
    document.body.replaceChildren(c); document.body.style.cssText = 'overflow:visible;height:auto'; document.documentElement.style.cssText = 'overflow:visible;height:auto';
    return { err, info: list.map(s => `${s.meta.gen} ${s.ms.toFixed(0)}мс [${s.meta.tags}]`) };
  }, a);
  const out = path.join(ROOT, 'qa/shots', `${a.name ?? 'sheet'}.png`);
  mkdirSync(path.dirname(out), { recursive: true });
  await p.locator('#contact').screenshot({ path: out });
  console.log(out); console.log(res.info.join('\n')); if (res.err.length) console.log('ОШИБКИ', res.err.join('\n'));
});
