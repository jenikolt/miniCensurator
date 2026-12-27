// Печатный станок: титульный лист, книжная полоса, афиша.
import type { Ctx } from '../../types.ts';
import type { Painter } from './tools.ts';
import type { Rng } from '../../core/rng.ts';
import {
  at,
  block,
  crease,
  disc,
  draw,
  fit,
  font,
  foxing,
  glow,
  heading,
  inked,
  line,
  linear,
  linesOf,
  radial,
  ragged,
  rect,
  SERIF,
  spaced,
  texture,
  vignette,
  WOOD,
} from './tools.ts';
import { ornament, ornamentKey, rule } from './ornaments.ts';

const motifOf = (f: { type: string; ornament?: string }) => f.ornament;

/** Тряпичная бумага: верже, рыжина, тень корешка слева. */
function rag(c: Ctx, w: number, h: number, r: Rng, tone: string, fox: number): void {
  rect(c, 0, 0, w, h, tone);
  for (let y = 0; y < h; y += 5) rect(c, 0, y, w, 1.4, 'rgba(120,84,40,.055)');
  for (let x = 26; x < w; x += 82) rect(c, x, 0, 1.6, h, 'rgba(120,84,40,.09)');
  texture(c, w, h, 'grain', 0.36);
  texture(c, w, h, 'fibre', 0.07);
  foxing(c, r, w, h, fox);
  rect(c, 0, 0, 74, h, linear(c, 0, 0, 74, 0, [0, 'rgba(60,34,10,.5)'], [0.35, 'rgba(80,50,20,.18)'], [1, 'rgba(80,50,20,0)']));
  vignette(c, w, h, '112,70,26', 0.32);
}
/** Оттиск с оборота: еле видные зеркальные строки. */
function ghost(c: Ctx, w: number, h: number, r: Rng, a: number): void {
  for (let y = 150; y < h - 150; y += 32) {
    let x = 90;
    while (x < w - 90) {
      const q = r.float(18, 74);
      rect(c, x, y, Math.min(q, w - 90 - x), 9, `rgba(70,46,20,${a})`);
      x += q + 10;
    }
  }
}

export const titlepage: Painter = (c, w, h, item, r) => {
  const f = item.face,
    ink = '#20140c',
    red = '#9c2a1a';
  rag(c, w, h, r, '#eadfc3', 16);
  ghost(c, w, h, r, 0.028);
  const cx = w / 2 + 8,
    X = 58,
    R = w - 42;
  // двойная рамка из линеек с уголками
  c.strokeStyle = ink;
  c.lineWidth = 3.4;
  c.strokeRect(X, 42, R - X, h - 84);
  c.lineWidth = 1.2;
  c.strokeRect(X + 9, 51, R - X - 18, h - 102);
  for (const [x, y, sx, sy] of [
    [X + 16, 58, 1, 1],
    [R - 16, 58, -1, 1],
    [X + 16, h - 58, 1, -1],
    [R - 16, h - 58, -1, -1],
  ] as const) {
    // prettier-ignore
    c.save();
    c.translate(x, y);
    c.scale(sx, sy);
    draw(c, 'M0 34C2 10 10 2 34 0C24 8 20 12 18 18C12 20 8 24 0 34Z', ink);
    draw(c, 'M22 22C30 14 40 18 36 26C32 32 24 28 22 22Z', null, ink, 2);
    c.restore();
  }
  const W = R - X - 74;
  c.textAlign = 'center';
  // заглавие: первая строка самая крупная, дальше лесенкой вниз
  c.fillStyle = red;
  let y = 104;
  const t = heading(c, item.title.toUpperCase(), W, 66, 3);
  t.rows.forEach((row, i) => {
    const s = fit(c, row, W, i ? t.size * 0.78 : Math.min(74, t.size * 1.18), SERIF, 700);
    y += s * 0.86;
    c.fillStyle = i % 2 ? ink : red;
    inked(c, row, cx, y, 0.9);
    y += s * 0.24;
  });
  y += 34;
  c.fillStyle = ink;
  fit(c, item.author, W - 40, 34, SERIF, 400, true);
  inked(c, item.author, cx, y, 0.6);
  y += 24;
  rule(c, cx, y, W * 0.86, ink, 'swell');
  // строки титула: кегль чередуется, как у старых наборщиков
  const rows = linesOf(item),
    vig = rows.length > 10 ? 92 : 122,
    y1 = h - 190 - vig,
    b = block(c, rows, W * 1.3, (y1 - y) * 0.97, 36, SERIF, 400, 1.32); // длинные строки ниже ужмутся по одной: кегли титула и должны быть разными
  y += 8 + Math.max(0, (y1 - y - 8 - b.h) * 0.4);
  b.rows.forEach((row, i) => {
    const caps = !i && row.t.length < 26 && b.rows.length > 1;
    c.fillStyle = ink;
    fit(c, caps ? row.t.toUpperCase() : row.t, W, caps ? b.size * 0.92 : b.size, SERIF, caps ? 700 : 400, !caps && i % 4 === 2);
    if (caps) spaced(c, row.t.toUpperCase(), cx, y + row.y + b.size, 3, W);
    else inked(c, row.t, cx, y + row.y + b.size, 0.7);
  });
  y += b.h + 14;
  const vy = y + (h - 176 - y) / 2;
  if (ornamentKey(motifOf(f)) === 'none') rule(c, cx, vy, W * 0.5, ink, 'diamond');
  else {
    ornament(c, motifOf(f), cx, vy, vig, ink);
    for (const s of [-1, 1])
      at(c, cx + s * vig * 0.92, vy, 0, 1, () =>
        draw(c, `M0 0C${s * 30} -16 ${s * 62} 14 ${s * 104} 0C${s * 70} 22 ${s * 34} 6 0 0Z`, ink),
      );
  }
  rule(c, cx, h - 158, W * 0.9, ink, 'double');
  // экслибрис библиотеки
  at(c, R - 74, h - 104, -0.12, 1, () => {
    c.globalAlpha = 0.6;
    disc(c, 0, 0, 37, null, '#3b3f7c', 3, 28);
    disc(c, 0, 0, 31, null, '#3b3f7c', 1.2, 22);
    ornament(c, 'book', 0, 0, 34, '#3b3f7c');
  });
  crease(c, w - 60, 0, w, 74, 0.35);
};

export const print: Painter = (c, w, h, item, r) => {
  const f = item.face,
    ink = '#1e1712',
    X = 70,
    R = w - 50,
    W = R - X,
    cx = (X + R) / 2;
  rag(c, w, h, r, '#e8dbba', 10);
  ghost(c, w, h, r, 0.035);
  // колонтитул
  c.fillStyle = ink;
  font(c, 23, SERIF, 400);
  c.textAlign = 'left';
  c.fillText(String(r.int(12, 488)), X, 70);
  c.textAlign = 'right';
  c.fillText(item.kind.toUpperCase(), R, 70, W * 0.6);
  rule(c, cx, 88, W, ink, 'double');
  const bare = ornamentKey(motifOf(f)) === 'none';
  if (!bare) {
    ornament(c, motifOf(f), cx, 158, 104, ink);
    for (const s of [-1, 1]) {
      line(c, cx + s * 74, 154, cx + s * (W / 2), 154, ink, 1.4);
      line(c, cx + s * 74, 160, cx + s * (W / 2 - 30), 160, ink, 1.4);
      disc(c, cx + s * 68, 157, 4, ink);
    }
  }
  c.textAlign = 'center';
  let y = bare ? 128 : 226;
  const t = heading(c, item.title, W, 58, 2);
  for (const row of t.rows) {
    y += t.size * 0.82;
    inked(c, row, cx, y, 0.8);
    y += t.size * 0.26;
  }
  y += 28;
  fit(c, item.author.toUpperCase(), W - 40, 23);
  spaced(c, item.author.toUpperCase(), cx, y, 4, W);
  y += 22;
  rule(c, cx, y, 190, ink, 'diamond');
  const y1 = h - 200,
    b = block(c, linesOf(item), W, y1 - y - 8, 38, SERIF, 400, 1.34),
    wide = Math.max(...b.rows.map(q => c.measureText(q.t).width)),
    lx = Math.max(X, cx - wide / 2 - (b.size > 28 ? 14 : 0)),
    y0 = y + 14 + Math.max(0, (y1 - y - 14 - b.h) * 0.35);
  c.textAlign = 'left';
  // буквица в две строки, если место есть
  const first = b.rows[0]?.t ?? '',
    cap = first.match(/^[А-ЯЁA-Z]/)?.[0],
    s2 = b.rows[1]?.t ?? '',
    capSize = b.size * 2.35;
  font(c, capSize, SERIF, 700);
  const cw = cap ? c.measureText(cap).width + 9 : 0;
  font(c, b.size);
  const room = cap && b.rows.length > 3 && Math.max(c.measureText(first.slice(1)).width, c.measureText(s2).width) + cw <= R - lx;
  if (room) {
    font(c, capSize, SERIF, 700);
    c.fillStyle = ink;
    c.fillText(cap, lx, y0 + b.lh + b.size * 0.98);
    font(c, b.size);
  }
  b.rows.forEach((row, i) => {
    c.fillStyle = ink;
    const text = room && !i ? row.t.slice(1).trimStart() : row.t;
    inked(c, text, lx + (room && i < 2 ? cw : row.cont ? 34 : 0), y0 + row.y + b.size, 0.7);
  });
  const ye = Math.min(h - 172, y0 + b.h + 34);
  draw(
    c,
    `M${cx - 96} ${ye}C${cx - 60} ${ye - 18} ${cx - 40} ${ye + 16} ${cx} ${ye}C${cx + 40} ${ye - 16} ${cx + 60} ${ye + 18} ${cx + 96} ${ye}`,
    null,
    ink,
    2.6,
  );
  disc(c, cx, ye, 5.5, ink);
  // сгиб конверта
  crease(c, 0, h * 0.5, w, h * 0.5 + 4, 0.26);
};

export const playbill: Painter = (c, w, h, item, r) => {
  const f = item.face,
    tone = r.pick(['#e9cf8d', '#e8d7ae', '#dcc9a8', '#e6bf94']),
    ink = '#1c1512',
    red = '#b0261a',
    X = 48,
    W = w - X * 2,
    cx = w / 2;
  // доска, на которую наклеено
  rect(c, 0, 0, w, h, '#4b3524');
  for (let x = 0; x < w; x += 120) rect(c, x, 0, 3, h, 'rgba(0,0,0,.5)');
  texture(c, w, h, 'fibre', 0.9);
  const p = ragged(r, 14, 14, w - 28, h - 28, 3, 3, 22);
  c.save();
  c.shadowColor = 'rgba(0,0,0,.6)';
  c.shadowBlur = 9;
  c.shadowOffsetY = 4;
  draw(c, p, tone);
  c.restore();
  c.save();
  c.clip(p);
  texture(c, w, h, 'grain', 0.5);
  texture(c, w, h, 'fibre', 0.14);
  foxing(c, r, w, h, 8);
  c.strokeStyle = ink;
  c.lineWidth = 7;
  c.strokeRect(32, 32, w - 64, h - 64);
  c.lineWidth = 1.6;
  c.strokeRect(41, 41, w - 82, h - 82);
  c.textAlign = 'center';
  let y = 60;
  // имя, украшение и название занимают верхнюю треть
  c.fillStyle = ink;
  const au = item.author.toUpperCase(),
    as = fit(c, au, W - 110, 38, WOOD);
  y += as;
  c.fillText(au, cx, y);
  for (const s of [-1, 1]) ornament(c, 'star', cx + s * (W / 2 - 24), y - as * 0.36, 34, red);
  y += 16;
  rule(c, cx, y, W, ink, 'double');
  y += 12;
  const t = heading(c, item.title.toUpperCase(), W, 118, 2, WOOD, 600);
  t.rows.forEach(row => {
    const s = fit(c, row, W, 128, WOOD);
    y += s * 0.94;
    c.fillStyle = red;
    // деревянный шрифт: тень набора вторым цветом
    c.fillText(row, cx, y);
    c.save();
    c.globalAlpha = 0.9;
    c.strokeStyle = ink;
    c.lineWidth = Math.max(1, s * 0.013);
    c.strokeText(row, cx + s * 0.022, y + s * 0.022);
    c.restore();
    y += s * 0.16;
  });
  y += 10;
  const rows = linesOf(item).filter(Boolean),
    orn = rows.length > 9 ? 84 : 122,
    y1 = h - 196;
  rule(c, cx, y, W, ink, 'swell');
  y += orn / 2 + 12;
  ornament(c, motifOf(f), cx, y, orn, ink);
  for (const s of [-1, 1]) {
    c.save();
    c.translate(cx + s * (W * 0.31), y);
    c.scale(-s, 1);
    ornament(c, 'hand', 0, 0, orn * 0.78, red);
    c.restore();
  }
  y += orn / 2 + 8;
  // строки разной ширины: каждая распёрта на всю полосу, но не выше своей доли
  const plan = rows.map((text, i) => {
      const wood = i % 3 === 0,
        up = i % 3 !== 1,
        s0 = [54, 38, 44][i % 3]!,
        str = up ? text.toUpperCase() : text,
        s = fit(c, str, W, s0, wood ? WOOD : SERIF, wood ? 600 : i % 3 === 1 ? 400 : 700);
      return { str, s, wood, weight: wood ? 600 : i % 3 === 1 ? 400 : 700, i };
    }),
    total = plan.reduce((q, z) => q + z.s * 1.2, 0),
    k = Math.min(1.12, (y1 - y) / total);
  for (const { str, s, wood, weight, i } of plan) {
    const z = Math.min(s * k, s);
    font(c, z, wood ? WOOD : SERIF, weight);
    y += s * k * 1.2;
    c.fillStyle = i % 5 === 3 ? red : ink;
    inked(c, str, cx, y - s * k * 0.26, wood ? 0.2 : 0.8);
  }
  rule(c, cx, Math.min(h - 170, y + 16), W, ink, 'double');
  // краска легла неровно
  texture(c, w, h, 'wear', 0.17);
  crease(c, 0, h / 2, w, h / 2 - 5, 0.3);
  crease(c, w / 2, 0, w / 2 + 4, h, 0.22);
  c.restore();
  for (const [x, yy] of [
    [30, 30],
    [w - 30, 29],
    [30, h - 30],
    [w - 31, h - 31],
  ] as const) {
    // prettier-ignore
    glow(c, x + 3, yy + 5, 15, '20,10,0', 0.7);
    disc(c, x, yy, 7, radial(c, x - 2, yy - 2, 0, 8, [0, '#d8d2c4'], [1, '#4d4842']));
  }
};
