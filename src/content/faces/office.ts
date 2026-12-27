// Письменный стол: машинописная копия, рукопись, телеграмма.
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
  HAND,
  heading,
  line,
  linear,
  linesOf,
  MONO,
  ragged,
  rect,
  SERIF,
  shadowed,
  spaced,
  TAU,
  texture,
  vignette,
  WOOD,
} from './tools.ts';
import { ornament } from './ornaments.ts';

const motifOf = (f: { type: string; ornament?: string }) => f.ornament;

function clip(c: Ctx, x: number, y: number, rot: number, s = 1): void {
  at(c, x, y, rot, s, () => {
    c.lineCap = c.lineJoin = 'round';
    const d = 'M-13 -44V34C-13 52 13 52 13 34V-52C13 -76 -22 -76 -22 -52V40C-22 68 22 68 22 40V-36';
    c.save();
    c.translate(4, 6);
    draw(c, d, null, 'rgba(40,24,8,.35)', 5);
    c.restore();
    draw(c, d, null, '#5d6167', 5.4);
    draw(c, d, null, '#c9ced4', 2.4);
  });
}
/** Удар литеры: буквы пляшут, иные бьют дважды. */
function typed(c: Ctx, r: Rng, text: string, x: number, y: number, size: number, ink: string, step = c.measureText('ш').width): void {
  c.fillStyle = c.strokeStyle = ink;
  c.textAlign = 'left';
  c.lineWidth = size * 0.022;
  [...text].forEach((ch, i) => {
    if (ch === ' ') return;
    const px = x + i * step + r.float(-0.7, 0.7),
      py = y + r.float(-1.5, 1.5);
    c.globalAlpha = r.float(0.72, 1);
    c.fillText(ch, px, py);
    c.strokeText(ch, px, py);
    if (r.chance(0.035)) c.fillText(ch, px + 1.8, py + 1);
  });
  c.globalAlpha = 1;
}

export const typescript: Painter = (c, w, h, item, r) => {
  const f = item.face,
    ink = r.pick(['#2f2b57', '#26304f', '#2e2b36']),
    X = 78;
  // стопка копий: под верхним листом виден край нижнего
  rect(c, 0, 0, w, h, '#6d5c48');
  texture(c, w, h, 'fibre', 0.7);
  for (const [dx, rot, col] of [
    [9, 0.013, '#d8cba9'],
    [-3, -0.008, '#e2d8bb'],
  ] as const)
    // prettier-ignore
    at(c, w / 2 + dx, h / 2 + 6, rot, 1, () => shadowed(c, 9, 4, 'rgba(20,10,0,.5)', () => rect(c, -w / 2 + 14, -h / 2 + 16, w - 28, h - 30, col)));
  shadowed(c, 10, 4, 'rgba(20,10,0,.45)', () => rect(c, 12, 12, w - 26, h - 32, '#efe6cd'));
  c.save();
  c.beginPath();
  c.rect(12, 12, w - 26, h - 32);
  c.clip();
  // папиросная бумага: просвечивает нижний текст, видны заломы
  for (let y = 178; y < h - 150; y += 41) {
    let x = X + 6;
    while (x < w - 110) {
      const q = r.float(20, 92);
      rect(c, x, y, Math.min(q, w - 96 - x), 11, 'rgba(60,56,90,.05)');
      x += q + 15;
    }
  }
  texture(c, w, h, 'grain', 0.28);
  for (let i = 0; i < 12; i++) {
    const x = r.float(0, w),
      y = r.float(0, h);
    crease(c, x, y, x + r.float(-190, 190), y + r.float(-130, 130), 0.09);
  }
  foxing(c, r, w, h, 6);
  // следы копирки
  for (let i = 0; i < 16; i++) glow(c, r.float(0, w), r.float(0, h), r.float(20, 96), '58,52,110', r.float(0.03, 0.09), r.float(5, 26));
  // дырокол
  for (const y of [h * 0.36, h * 0.64]) {
    disc(c, 40, y, 11, '#7b6a50');
    disc(c, 41, y + 2, 10, '#5b4a34');
  }
  const W = w - X - 62;
  font(c, 24, MONO);
  typed(c, r, `- ${r.int(2, 9)} -`, w / 2 - 34, 74, 24, ink, 14.4);
  let y = 118;
  const t = heading(c, item.title.toUpperCase(), W, 40, 2, MONO, 400);
  for (const row of t.rows) {
    font(c, t.size, MONO);
    const step = c.measureText('ш').width,
      x = X + (W - row.length * step) / 2;
    y += t.size;
    typed(c, r, row, x, y, t.size, ink);
    // подчёркивание тем же знаком
    line(c, x, y + 9, x + row.length * step, y + 9 + r.float(-1, 1), ink, 2);
    y += t.size * 0.42;
  }
  y += 28;
  const as = fit(c, item.author, W, 27, MONO);
  typed(c, r, item.author, X + W - c.measureText(item.author).width, y, as, ink);
  y += 26;
  const y1 = h - 196,
    b = block(c, linesOf(item), W, y1 - y, 33, MONO, 400, 1.42),
    step = c.measureText('ш').width,
    y0 = y + Math.max(0, (y1 - y - b.h) * 0.3);
  b.rows.forEach((row, i) => {
    const by = y0 + row.y + b.size;
    typed(c, r, row.t, X + (row.cont ? step * 2 : 0), by, b.size, ink);
    // забитое слово на полях строки: сначала напечатали не то
    const n = Math.floor((W - (row.t.length + 1) * step) / step);
    if (n > 4 && r.chance(0.3)) {
      const q = Math.min(n, r.int(4, 8)),
        px = X + (row.t.length + 1) * step;
      typed(c, r, 'предполож'.slice(0, q), px, by, b.size, ink);
      typed(c, r, 'х'.repeat(q), px, by, b.size, ink);
      typed(c, r, 'Х'.repeat(q), px + 1.5, by - 1, b.size, ink);
    }
  });
  // правка чернилами: корректорская галочка у случайной строки
  const my = y0 + (b.rows[r.int(1, Math.max(1, b.rows.length - 2))]?.y ?? 0) + b.size * 0.7;
  c.lineCap = 'round';
  draw(
    c,
    `M56 ${my - 6}C60 ${my + 6} 62 ${my + 10} 64 ${my + 10}C68 ${my - 6} 74 ${my - 18} 84 ${my - 26}`,
    null,
    'rgba(176,38,28,.75)',
    3.4,
  );
  ornament(c, motifOf(f), w - 104, h - 118, 62, 'rgba(47,43,87,.42)');
  rect(c, 0, 0, w, 30, linear(c, 0, 12, 0, 32, [0, 'rgba(255,255,255,.4)'], [1, 'rgba(255,255,255,0)']));
  vignette(c, w, h, '90,60,30', 0.24);
  c.restore();
  clip(c, 96, 56, 0.1);
};

/** Каракуля поверх зачёркнутого слова. */
function scribble(c: Ctx, r: Rng, x: number, y: number, w: number, h: number, ink: string): void {
  // сперва слово, потом штрихи
  c.lineCap = c.lineJoin = 'round';
  let d = `M${x} ${y}`;
  for (let i = 0; i < w / 9; i++)
    d += `q${r.float(1, 4)} ${r.float(-h * 0.7, -h * 0.2)} ${4.5} 0q${r.float(1, 3)} ${r.float(0, h * 0.3)} 4.5 0`;
  draw(c, d, null, ink, 2);
  let z = `M${x - 5} ${y - h * 0.3}`;
  for (let i = 0; i <= 7; i++) z += `L${x + (i % 2 ? w + 6 : -5) + r.float(-5, 5)} ${y - h * 0.62 + (i / 7) * h * 0.66 + r.float(-3, 3)}`;
  draw(c, z, null, ink, 2.6);
}
function blot(c: Ctx, r: Rng, x: number, y: number, q: number, ink: string): void {
  const n = 22,
    p = new Path2D(),
    pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU,
      k = q * (r.chance(0.26) ? r.float(1.2, 1.75) : r.float(0.82, 1.04));
    pts.push([x + Math.cos(a) * k, y + Math.sin(a) * k * 0.88]);
  }
  pts.forEach((pt, i) => {
    const nx = pts[(i + 1) % n]!,
      m: [number, number] = [(pt[0] + nx[0]) / 2, (pt[1] + nx[1]) / 2];
    if (i) p.quadraticCurveTo(pt[0], pt[1], ...m);
    else p.moveTo(...m);
  });
  p.quadraticCurveTo(pts[0]![0], pts[0]![1], (pts[0]![0] + pts[1]![0]) / 2, (pts[0]![1] + pts[1]![1]) / 2);
  draw(c, p, ink);
  for (let i = 0; i < 13; i++) {
    const a = r.float(0, TAU),
      d = q * r.float(1.5, 3.4);
    disc(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r.float(0.8, q * 0.12), ink);
  }
  disc(c, x - q * 0.3, y - q * 0.32, q * 0.22, 'rgba(255,255,255,.13)', null, 0, q * 0.12, -0.5);
}

export const manuscript: Painter = (c, w, h, item, r) => {
  const f = item.face,
    ink = r.pick(['#2a1a10', '#1d2347', '#26180f']),
    X = 84,
    W = w - X - 48;
  rect(c, 0, 0, w, h, '#e7d9b6');
  texture(c, w, h, 'fibre', 0.12);
  texture(c, w, h, 'grain', 0.36);
  foxing(c, r, w, h, 13);
  // проступившие с оборота чернила
  c.globalAlpha = 0.06;
  c.save();
  c.translate(w, 0);
  c.scale(-1, 1);
  font(c, 34, HAND);
  c.fillStyle = ink;
  linesOf(item).forEach((t, i) => c.fillText(t, 60, 300 + i * 48));
  c.restore();
  c.globalAlpha = 1;
  crease(c, 0, h * 0.33, w, h * 0.33 + 5, 0.26);
  crease(c, 0, h * 0.66, w, h * 0.66 - 4, 0.26);
  crease(c, w * 0.52, 0, w * 0.52 - 3, h, 0.18);
  vignette(c, w, h, '104,64,22', 0.36);
  // заголовок с росчерком
  c.textAlign = 'left';
  c.lineCap = 'round';
  const t = heading(c, item.title, W - 30, 62, 2, HAND, 400);
  let y = 60;
  c.fillStyle = c.strokeStyle = ink;
  t.rows.forEach((row, i) => {
    y += t.size * (i ? 0.98 : 0.86);
    c.lineWidth = 1.1;
    c.fillText(row, X + i * 26, y);
    c.strokeText(row, X + i * 26, y);
  });
  const tw = Math.min(W, c.measureText(t.rows.at(-1)!).width + 40);
  y += 22;
  draw(
    c,
    `M${X - 6} ${y}C${X + tw * 0.3} ${y - 12} ${X + tw * 0.7} ${y + 4} ${X + tw} ${y - 9}C${X + tw + 24} ${y - 20} ${X + tw - 6} ${y - 24} ${X + tw - 22} ${y - 4}C${X + tw * 0.7} ${y + 14} ${X + tw * 0.4} ${y + 6} ${X + 30} ${y + 12}`,
    null,
    ink,
    2.4,
  );
  y += 20;
  const y1 = h - 246,
    b = block(c, linesOf(item), W, y1 - y, 47, HAND, 400, 1.24),
    y0 = y + 8;
  b.rows.forEach((row, i) => {
    const by = y0 + row.y + b.size * 0.9,
      x = X + (row.cont ? 44 : r.float(-4, 6));
    at(c, x, by, r.float(-0.011, 0.005), 1, () => {
      font(c, b.size, HAND);
      c.fillStyle = c.strokeStyle = ink;
      c.globalAlpha = r.float(0.82, 1);
      c.lineWidth = 0.9;
      c.fillText(row.t, 0, 0);
      c.strokeText(row.t, 0, 0);
      const tail = c.measureText(row.t).width;
      // отброшенное слово в конце строки
      if (tail < W - 130 && r.chance(0.42)) scribble(c, r, tail + 22, -2, Math.min(r.float(64, 120), W - tail - 40), b.size * 0.72, ink);
    });
  });
  // помарки на полях
  const my = y0 + b.lh * r.int(1, Math.max(1, b.rows.length - 2));
  draw(c, `M58 ${my}C40 ${my + 20} 58 ${my + 34} 40 ${my + 44}C58 ${my + 54} 42 ${my + 74} 60 ${my + 88}`, null, ink, 2.4);
  ornament(c, motifOf(f), 86, h - 182, 92, ink);
  // подпись
  const as = fit(c, item.author, W - 120, 46, HAND);
  c.textAlign = 'right';
  c.fillStyle = c.strokeStyle = ink;
  c.lineWidth = 0.9;
  const ay = h - 186;
  c.fillText(item.author, w - 56, ay);
  c.strokeText(item.author, w - 56, ay);
  const aw = c.measureText(item.author).width;
  draw(
    c,
    `M${w - 56 - aw} ${ay + 18}C${w - 200} ${ay + 6} ${w - 120} ${ay + 30} ${w - 46} ${ay + 8}C${w - 90} ${ay + 4} ${w - 120} ${ay + 22} ${w - 96} ${ay + as * 0.7}`,
    null,
    ink,
    2.2,
  );
  blot(c, r, w - r.float(100, 170), h - r.float(74, 98), r.float(19, 27), ink);
};

export const telegram: Painter = (c, w, h, item, r) => {
  const f = item.face,
    ink = '#2c3a35',
    X = 44,
    W = w - X * 2,
    cx = w / 2;
  rect(c, 0, 0, w, h, r.pick(['#dcc79a', '#d9cda6', '#cfc7a4']));
  texture(c, w, h, 'fibre', 0.2);
  texture(c, w, h, 'grain', 0.45);
  foxing(c, r, w, h, 7);
  // бланк
  c.strokeStyle = ink;
  c.lineWidth = 3;
  c.strokeRect(X - 14, 30, W + 28, h - 60);
  c.lineWidth = 1.2;
  c.strokeRect(X - 8, 36, W + 16, h - 72);
  c.fillStyle = ink;
  c.textAlign = 'center';
  font(c, 62, WOOD);
  spaced(c, 'ТЕЛЕГРАММА', cx, 108, 11, W - 130);
  // рожок и молнии
  for (const s of [-1, 1])
    at(c, cx + s * (W / 2 - 26), 84, 0, 1, () => draw(c, `M${s * 6} -28L${-s * 12} 4H${-s * 1}L${-s * 7} 28L${s * 14} -6H${s * 3}Z`, ink));
  rect(c, X - 8, 126, W + 16, 3, ink);
  const field = (label: string, value: string, y: number) => {
    c.textAlign = 'left';
    font(c, 21, SERIF, 700);
    c.fillStyle = ink;
    c.fillText(label, X + 4, y);
    const lx = X + 134;
    for (let q = lx; q < X + W; q += 7) rect(c, q, y + 7, 3, 1.6, ink);
    fit(c, value, X + W - lx - 6, 37, HAND);
    c.fillStyle = c.strokeStyle = '#1f2c66';
    c.lineWidth = 0.7;
    c.fillText(value, lx + 4, y + 1);
    c.strokeText(value, lx + 4, y + 1);
  };
  field('Содержание', '', 170);
  // название важнее всего, поэтому печатными
  c.fillStyle = '#1f2c66';
  const t = heading(c, item.title, W - 146, 40, 2, HAND, 400);
  c.strokeStyle = c.fillStyle;
  t.rows.forEach((q, i) => {
    c.fillText(q, X + 140, 170 + i * t.size * 0.98);
    c.strokeText(q, X + 140, 170 + i * t.size * 0.98);
  });
  let y = 170 + (t.rows.length - 1) * t.size * 0.98 + 50;
  field('Подал', item.author, y);
  y += 24;
  rect(c, X - 8, y, W + 16, 2, ink);
  ornament(c, motifOf(f), cx, h - 128, 92, 'rgba(44,58,53,.3)');
  // ленты аппарата: клеем как режется
  const y1 = h - 206,
    b = block(c, linesOf(item).filter(Boolean).map(q => q.toUpperCase()), W - 28, y1 - y - 14, 34, MONO, 400, 1.72), // prettier-ignore
    { size } = b,
    rows = b.rows.map(q => q.t),
    lh = Math.min(size * 1.95, (y1 - y - 10) / rows.length),
    th = size * 1.5;
  rows.forEach((q, i) => {
    font(c, size, MONO);
    const tw = c.measureText(q).width + 26,
      ty = y + 14 + i * lh + th / 2,
      free = W - tw;
    at(c, X + (i % 2 ? Math.min(free, r.float(0, 26)) : r.float(0, Math.min(free, 8))), ty, r.float(-0.006, 0.006), 1, () => {
      const p = ragged(r, 0, -th / 2, tw, th, 1.8, 0.35, 9);
      shadowed(c, 4, 2.6, 'rgba(40,24,6,.5)', () => draw(c, p, r.pick(['#f6efdb', '#f2e9d0', '#efe6cc'])));
      rect(
        c,
        0,
        -th / 2,
        tw,
        th,
        linear(c, 0, -th / 2, 0, th / 2, [0, 'rgba(255,255,255,.4)'], [0.4, 'rgba(255,255,255,0)'], [1, 'rgba(130,96,44,.22)']),
      );
      c.fillStyle = c.strokeStyle = '#1c1a22';
      c.textAlign = 'left';
      c.lineWidth = 0.7;
      c.fillText(q, 13, size * 0.35);
      c.strokeText(q, 13, size * 0.35);
      // подтёк клея
      if (r.chance(0.4)) glow(c, tw - 10, th / 2, 15, '130,90,30', 0.4, 8);
    });
  });
  // росчерк приёмщика синим карандашом
  c.lineCap = 'round';
  draw(
    c,
    `M${X + 14} ${h - 86}C${X + 50} ${h - 150} ${X + 62} ${h - 60} ${X + 90} ${h - 104}C${X + 104} ${h - 124} ${X + 116} ${h - 70} ${X + 152} ${h - 98}`,
    null,
    'rgba(44,72,160,.7)',
    5,
  );
  crease(c, 0, h * 0.5, w, h * 0.5 + 3, 0.3);
  crease(c, w * 0.5, 0, w * 0.5 + 3, h, 0.2);
  vignette(c, w, h, '84,56,20', 0.36);
};
