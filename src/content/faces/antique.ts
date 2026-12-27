// Древность: свиток (папирус или шёлк) и табличка (глина или мрамор).
import type { Ctx } from '../../types.ts';
import type { Painter } from './tools.ts';
import {
  block,
  crease,
  disc,
  draw,
  font,
  foxing,
  glow,
  heading,
  inked,
  line,
  linear,
  linesOf,
  ragged,
  rect,
  SERIF,
  shadowed,
  spaced,
  texture,
  vignette,
} from './tools.ts';
import { ornament, ornamentKey, rule } from './ornaments.ts';

const motifOf = (f: { type: string; ornament?: string }) => ornamentKey(f.ornament);

/** Валик свитка: дерево с точёными шишками. */
function roller(c: Ctx, x: number, y: number, w: number, rad: number, dark: string, light: string): void {
  shadowed(c, 16, 10, 'rgba(15,8,0,.6)', () => rect(c, x, y - rad, w, rad * 2, dark));
  rect(c, x, y - rad, w, rad * 2, linear(c, 0, y - rad, 0, y + rad, [0, dark], [0.28, light], [0.5, dark], [1, '#1c0f06']));
  for (const [ex, s] of [
    [x, -1],
    [x + w, 1],
  ] as const) {
    // prettier-ignore
    const g = linear(c, 0, y - rad * 1.4, 0, y + rad * 1.4, [0, '#5a2417'], [0.3, '#d08a50'], [0.55, '#7a3320'], [1, '#200d06']);
    draw(
      c,
      `M${ex} ${y - rad * 1.25}H${ex + s * 12}Q${ex + s * 18} ${y - rad * 0.6} ${ex + s * 24} ${y - rad * 1.1}Q${ex + s * 46} ${y} ${ex + s * 24} ${y + rad * 1.1}Q${ex + s * 18} ${y + rad * 0.6} ${ex + s * 12} ${y + rad * 1.25}H${ex}Z`,
      g,
    );
    line(c, ex + s * 6, y - rad * 1.1, ex + s * 6, y + rad * 1.1, 'rgba(255,214,150,.5)', 2);
  }
}

const EAST = new Set(['bamboo', 'mountain', 'lotus', 'wave', 'cat', 'fish', 'moon']);
export const scroll: Painter = (c, w, h, item, r) => {
  const f = item.face,
    east = EAST.has(motifOf(f)) || item.region === 'asia',
    ink = east ? '#1a1512' : '#2b170a',
    red = east ? '#a8281c' : '#9a3318';
  // подложка витрины
  rect(c, 0, 0, w, h, linear(c, 0, 0, w, h, [0, east ? '#3f4a45' : '#5b4a38'], [1, east ? '#262e2b' : '#382b1f']));
  texture(c, w, h, 'weave', 0.5);
  const x0 = 58,
    x1 = w - 58,
    top = 62,
    bottom = h - 58;
  if (east) {
    // шёлковый оклад с узором и бумажным полем
    shadowed(c, 18, 9, 'rgba(0,0,0,.6)', () => rect(c, x0, top, x1 - x0, bottom - top, '#7d3a30'));
    c.save();
    c.beginPath();
    c.rect(x0, top, x1 - x0, bottom - top);
    c.clip();
    c.strokeStyle = 'rgba(236,196,120,.34)';
    c.lineWidth = 1.6;
    for (let y = top; y < bottom + 30; y += 24)
      for (let x = x0 - 24; x < x1 + 24; x += 48) {
        const sx = x + ((y - top) / 24) * 24 - Math.floor((y - top) / 48) * 48;
        for (const q of [22, 14, 6]) {
          c.beginPath();
          c.arc(sx, y + 24, q, Math.PI, 0);
          c.stroke();
        }
      }
    texture(c, w, h, 'weave', 0.45);
    c.restore();
  }
  const sx = east ? x0 + 34 : x0 + 8,
    sw = w - sx * 2,
    sheet = east ? ragged(r, sx, 100, sw, h - 200, 0.6, 0.6, 60) : ragged(r, sx, top - 10, sw, bottom - top + 20, 7, 0, 9);
  if (east) rect(c, sx - 6, 94, sw + 12, h - 188, '#d9b872');
  shadowed(c, east ? 0 : 14, east ? 0 : 7, 'rgba(10,5,0,.6)', () => draw(c, sheet, east ? '#eee2c4' : '#d8b87c'));
  c.save();
  c.clip(sheet);
  if (east) {
    texture(c, w, h, 'fibre', 0.35);
    texture(c, w, h, 'grain', 0.35);
    glow(c, w * 0.5, h * 0.5, 420, '255,248,224', 0.5);
  } else {
    // папирус: два слоя волокон крест-накрест и склейки
    for (let x = sx - 10; x < sx + sw + 10;) {
      const step = r.float(6, 20);
      rect(c, x, 0, step, h, `rgba(${r.chance(0.5) ? '255,236,184' : '122,78,28'},${r.float(0.02, 0.09)})`);
      x += step;
    }
    for (let y = 0; y < h;) {
      const step = r.float(4, 13);
      rect(c, 0, y, w, step, `rgba(${r.chance(0.5) ? '255,240,196' : '120,74,24'},${r.float(0.04, 0.2)})`);
      if (r.chance(0.3)) line(c, 0, y, w, y + r.float(-3, 3), `rgba(92,54,14,${r.float(0.1, 0.3)})`, r.float(0.6, 1.4));
      y += step;
    }
    texture(c, w, h, 'grain', 0.5);
    glow(c, w / 2, h * 0.45, 400, '255,238,190', 0.32);
    // прорехи по краям
    for (let i = 0; i < 7; i++) {
      const side = r.chance(0.5),
        ex = side ? sx + r.float(-2, 5) : sx + sw - r.float(-2, 5),
        ey = r.float(120, h - 120);
      draw(
        c,
        `M${ex} ${ey - r.float(8, 22)}L${ex + (side ? 1 : -1) * r.float(9, 28)} ${ey}L${ex} ${ey + r.float(8, 22)}Z`,
        '#44352a',
        'rgba(80,46,12,.6)',
        1.4,
      );
    }
  }
  foxing(c, r, w, h, 9);
  for (const q of [0.27, 0.5, 0.74]) crease(c, sx, h * q + r.float(-14, 14), sx + sw, h * q + r.float(-14, 14), 0.16);
  // свет на загибах у валиков
  rect(
    c,
    0,
    top - 10,
    w,
    80,
    linear(
      c,
      0,
      top - 10,
      0,
      top + 70,
      [0, 'rgba(50,26,4,.75)'],
      [0.35, 'rgba(90,54,16,.25)'],
      [0.55, 'rgba(255,245,210,.3)'],
      [1, 'rgba(255,245,210,0)'],
    ),
  );
  rect(
    c,
    0,
    bottom - 70,
    w,
    80,
    linear(
      c,
      0,
      bottom + 10,
      0,
      bottom - 70,
      [0, 'rgba(50,26,4,.8)'],
      [0.35, 'rgba(90,54,16,.3)'],
      [0.55, 'rgba(255,245,210,.2)'],
      [1, 'rgba(255,245,210,0)'],
    ),
  );
  c.restore();
  // текст
  const W = sw - (east ? 54 : 44),
    cx = w / 2;
  let y = 168;
  ornament(c, f.type !== 'picture' ? f.ornament : undefined, cx, y - 8, 78, red);
  y += 66;
  c.textAlign = 'center';
  const t = heading(c, item.title, W, 46, 2);
  c.fillStyle = red;
  for (const row of t.rows) {
    inked(c, row, cx, y + t.size * 0.4, 0.8);
    y += t.size * 1.08;
  }
  c.fillStyle = ink;
  const a = heading(c, item.author, W, 27, 1, SERIF, 400);
  y += a.size * 0.7;
  inked(c, a.rows.join(' '), cx, y, 0.5);
  y += 26;
  rule(c, cx, y, W * 0.72, red, 'diamond');
  const y1 = h - 236,
    b = block(c, linesOf(item), W, y1 - y - 10, 38, SERIF, 400, 1.34),
    y2 = y + 14 + Math.max(0, (y1 - y - 14 - b.h) * 0.35);
  c.fillStyle = ink;
  b.rows.forEach((row, i) => {
    c.globalAlpha = r.float(0.84, 1); // тушь то гуще, то жиже
    inked(c, row.t, cx, y2 + row.y + b.size, 0.75);
  });
  c.globalAlpha = 1;
  if (east) {
    // красная личная печать: знаки условные
    const px = x1 - 92,
      py = h - 172;
    c.globalAlpha = 0.86;
    draw(c, ragged(r, px - 25, py - 25, 50, 50, 1.8), '#b3261b');
    draw(
      c,
      `M${px - 14} ${py - 15}H${px + 14}M${px} ${py - 15}V${py + 15}M${px - 14} ${py - 3}H${px + 14}V${py + 14}H${px - 14}ZM${px - 6} ${py + 5}H${px + 7}`,
      null,
      '#f3e3c4',
      3,
    );
    c.globalAlpha = 1;
  } else rule(c, cx, y2 + b.h + 34, 150, ink, 'swell');
  roller(c, x0 - 20, top - 8, x1 - x0 + 40, 25, east ? '#2a1a12' : '#6b4320', east ? '#8a5a3a' : '#dba764');
  roller(c, x0 - 20, bottom + 8, x1 - x0 + 40, 27, east ? '#2a1a12' : '#6b4320', east ? '#8a5a3a' : '#dba764');
  vignette(c, w, h, '10,5,0', 0.35);
};

const MARBLE = new Set(['laurel', 'column', 'eagle', 'lyre', 'mask', 'scales', 'crown', 'owl']);
export const tablet: Painter = (c, w, h, item, r) => {
  const f = item.face,
    key = motifOf(f),
    stone = MARBLE.has(key),
    deep = stone ? '#2f2a26' : '#38190a',
    lit = stone ? 'rgba(255,255,255,.95)' : 'rgba(255,218,166,.75)';
  rect(c, 0, 0, w, h, linear(c, 0, 0, 0, h, [0, stone ? '#4c2a26' : '#3c4638'], [1, stone ? '#2c1614' : '#232a20']));
  texture(c, w, h, 'grain', 0.5);
  const p = new Path2D(),
    X = 34,
    Y = 34,
    R = w - 34,
    B = h - 36;
  // силуэт: мрамор с отбитым углом, глина подушкой
  if (stone) {
    p.moveTo(X, Y + 12);
    for (const [px, py] of [[X + 9, Y], [R - 128, Y], [R - 108, Y + 20], [R - 70, Y + 17], [R - 52, Y + 52], [R - 14, Y + 66], [R, Y + 104], [R, B - 8], [R - 7, B], [X + 86, B], [X + 72, B - 18], [X + 34, B - 24], [X + 20, B - 60], [X, B - 72]] as const) p.lineTo(px, py); // prettier-ignore
  } else {
    p.moveTo(X + 46, Y + 10);
    p.quadraticCurveTo(w / 2, Y - 14, R - 48, Y + 8);
    p.quadraticCurveTo(R - 4, Y + 10, R - 2, Y + 62);
    p.quadraticCurveTo(R + 14, h / 2, R - 4, B - 66);
    p.quadraticCurveTo(R - 6, B - 6, R - 60, B - 4);
    p.quadraticCurveTo(w / 2, B + 12, X + 56, B - 6);
    p.quadraticCurveTo(X + 2, B - 8, X + 4, B - 64);
    p.quadraticCurveTo(X - 14, h / 2, X + 2, Y + 58);
    p.quadraticCurveTo(X + 4, Y + 10, X + 46, Y + 10);
  }
  p.closePath();
  shadowed(c, 26, 14, 'rgba(0,0,0,.75)', () => draw(c, p, stone ? '#cfc8bb' : '#a9643a'));
  c.save();
  c.clip(p);
  rect(
    c,
    0,
    0,
    w,
    h,
    stone
      ? linear(c, 0, 0, w, h, [0, '#efeae0'], [0.5, '#d9d2c5'], [1, '#aba294'])
      : linear(c, 0, 0, w, h, [0, '#d99b66'], [0.45, '#bd7a49'], [1, '#814722']),
  );
  if (stone)
    for (let i = 0; i < 9; i++) {
      let vx = r.float(-60, w),
        vy = r.float(-40, h * 0.9);
      const v = new Path2D();
      v.moveTo(vx, vy);
      for (let k = 0; k < 9; k++) v.lineTo((vx += r.float(14, 74)), (vy += r.float(-16, 60)));
      draw(c, v, null, `rgba(96,92,98,${r.float(0.07, 0.24)})`, r.float(1, 7));
    }
  else
    for (let i = 0; i < 60; i++)
      glow(
        c,
        r.float(0, w),
        r.float(0, h),
        r.float(20, 90),
        r.chance(0.5) ? '255,196,136' : '84,36,10',
        r.float(0.05, 0.16),
        r.float(8, 40),
      );
  texture(c, w, h, 'grain', 0.75);
  // щербины: тень и блик
  for (let i = 0; i < 70; i++) {
    const px = r.float(30, w - 30),
      py = r.float(30, h - 30),
      q = r.float(1.4, stone ? 5 : 6.5);
    disc(c, px + 1.2, py + 1.5, q, stone ? 'rgba(255,255,255,.7)' : 'rgba(255,210,150,.5)', null, 0, q * 0.7);
    disc(c, px, py, q, stone ? 'rgba(90,82,74,.6)' : 'rgba(76,30,8,.6)', null, 0, q * 0.7);
  }
  // кромка объёма
  c.shadowColor = 'transparent';
  draw(c, p, null, stone ? 'rgba(255,255,255,.5)' : 'rgba(255,214,160,.35)', 20);
  c.save();
  c.translate(-7, -9);
  draw(c, p, null, 'rgba(40,16,4,.4)', 15);
  c.restore();
  c.restore();
  // трещина
  const cr = new Path2D();
  let qx = R,
    qy = h * r.float(0.62, 0.7);
  cr.moveTo(qx, qy);
  for (let i = 0; i < 8; i++) cr.lineTo((qx -= r.float(12, 26)), (qy += r.float(-12, 20)));
  draw(c, cr, null, lit, 4);
  c.save();
  c.translate(-1.5, -1.5);
  draw(c, cr, null, deep, 2.6);
  c.restore();

  /** Врезанная буква: нижняя грань ловит свет. */
  const cut = (text: string, x: number, y: number, lw: number) => {
    c.fillStyle = lit;
    inked(c, text, x + 1.7, y + 2, lw);
    c.fillStyle = deep;
    inked(c, text, x, y, lw);
  };
  const groove = (y: number, x1 = 74, x2 = w - 74) => {
    line(c, x1, y + 2, x2, y + 2, lit, 1.6);
    line(c, x1, y, x2, y, deep, 1.8);
  };
  const W = w - 128,
    cx = w / 2;
  let y = 128;
  if (stone) {
    ornament(c, key, cx + 1.8, y + 2, 92, lit);
    ornament(c, key, cx, y, 92, deep);
    y += 74;
  } else {
    // пояс клинописи: рисунок, а не текст
    const wedge = (x: number, wy: number, a: number, s: number, col: string) => {
      c.save();
      c.translate(x, wy);
      c.rotate(a);
      c.scale(s, s);
      draw(c, 'M-6 -7L0 -3L6 -7L1.3 4V20H-1.3V4Z', col);
      c.restore();
    };
    for (const row of [86, 126]) {
      for (let x = 92; x < w - 96; x += r.float(15, 25)) {
        const an = r.pick([0, 0, -1.57, -0.8, 0.6]),
          s = r.float(0.85, 1.25),
          dy = r.float(-5, 7);
        wedge(x + 1.6, row + dy + 1.8, an, s, lit);
        wedge(x, row + dy, an, s, deep);
        if (r.chance(0.35)) wedge(x + 1, row + dy + 13, an, s * 0.7, deep);
      }
      groove(row + 25);
    }
    y = 176;
  }
  c.textAlign = 'center';
  const t = heading(c, item.title.toUpperCase(), W, 46, 2);
  y += t.size * 0.55;
  for (const row of t.rows) {
    cut(row, cx, y, 1.1);
    y += t.size * 1.1;
  }
  font(c, 25, SERIF, 700);
  c.fillStyle = deep;
  const name = item.author.toUpperCase();
  if (c.measureText(name).width > W) heading(c, name, W, 25, 1);
  spaced(c, name, cx, y - 6, 3, W);
  y += 16;
  groove(y);
  const b = block(c, linesOf(item), W, h - 214 - y, 37, SERIF, 700, 1.42),
    k = Math.min(1.14, (h - 210 - y) / Math.max(1, b.h)),
    lh = b.lh * k;
  b.rows.forEach(row => {
    font(c, b.size, SERIF, 700);
    cut(row.t, cx, y + row.y * k + lh * 0.72, 0.8);
    groove(y + row.y * k + lh);
  });
  vignette(c, w, h, '10,4,0', 0.4);
};
