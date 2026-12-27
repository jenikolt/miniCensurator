// Пластинки: конверты и этикетки «по мотивам», без чужих обложек и логотипов.
import type { Rng } from '../../core/rng.ts';
import type { Ctx } from '../../types.ts';
import type { Paint, Painter } from './tools.ts';
import {
  arcText,
  at,
  card,
  disc,
  draw,
  fit,
  font,
  glow,
  HAND,
  line,
  linear,
  MONO,
  radial,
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

/** Прилавок, на котором лежит пластинка. */
const table = (c: Ctx, w: number, h: number, a: string, b: string, wood = false) => {
  rect(c, 0, 0, w, h, linear(c, 0, 0, w, h, [0, a], [1, b]));
  texture(c, w, h, wood ? 'fibre' : 'weave', wood ? 0.8 : 0.45);
  vignette(c, w, h, '0,0,0', 0.4);
};
/** Диск с дорожками и бликами; label рисуется в круге радиуса lr с центром в нуле. */
export function vinyl(c: Ctx, x: number, y: number, R: number, lr: number, label: Paint, fn?: () => void, tone = '#15130f'): void {
  at(c, x, y, 0, 1, () => {
    shadowed(c, 20, 9, 'rgba(0,0,0,.65)', () => disc(c, 0, 0, R, tone));
    disc(c, 0, 0, R - 2, null, 'rgba(255,255,255,.2)', 2);
    for (let q = lr + 16; q < R - 8; q += 3.6) {
      const gap = Math.floor((q - lr) / 62) !== Math.floor((q - lr - 3.6) / 62);
      if (!gap) disc(c, 0, 0, q, null, `rgba(255,255,255,${0.035 + 0.05 * Math.abs(Math.sin(q * 1.7))})`, 1.1);
    }
    const sheen = c.createConicGradient(0.5, 0, 0);
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * TAU,
        v = Math.max(0, Math.cos(2 * a)) ** 9;
      sheen.addColorStop(i / 24, `rgba(255,246,224,${(v * 0.34).toFixed(3)})`);
    }
    c.beginPath();
    c.arc(0, 0, R - 3, 0, TAU);
    c.arc(0, 0, lr, 0, TAU, true);
    c.fillStyle = sheen;
    c.fill();
    disc(c, 0, 0, lr + 9, null, 'rgba(0,0,0,.6)', 8);
    disc(c, 0, 0, lr, label);
    c.save();
    c.beginPath();
    c.arc(0, 0, lr, 0, TAU);
    c.clip();
    fn?.();
    disc(c, 0, 0, lr, radial(c, -lr * 0.3, -lr * 0.4, lr * 0.2, lr * 1.3, [0, 'rgba(255,255,255,.12)'], [1, 'rgba(0,0,0,.24)']));
    c.restore();
    disc(c, 0, 0, lr, null, 'rgba(0,0,0,.45)', 1.6);
    disc(c, 0, 0, Math.max(5, R * 0.017), '#cfc3aa', 'rgba(0,0,0,.6)', 2);
  });
}
/** Потёртости конверта: круг от диска, белёсые края, заломанные уголки. */
function worn(c: Ctx, r: Rng, x: number, y: number, S: number, a = 1): void {
  c.save();
  c.beginPath();
  c.rect(x, y, S, S);
  c.clip();
  for (let i = 0; i < 26; i++) {
    const s = r.float(0, TAU);
    c.beginPath();
    c.arc(x + S * 0.5, y + S * 0.5, S * 0.452 + r.float(-6, 6), s, s + r.float(0.15, 0.7));
    c.strokeStyle = `rgba(255,248,228,${r.float(0.05, 0.2) * a})`;
    c.lineWidth = r.float(0.8, 4);
    c.stroke();
  }
  for (let i = 0; i < 150; i++) {
    const side = r.int(0, 3),
      t = r.float(0, S),
      q = r.float(0.6, 3),
      len = r.float(3, 30);
    c.fillStyle = `rgba(255,248,230,${r.float(0.1, 0.5) * a})`;
    if (side < 2) c.fillRect(x + t, side ? y + S - q : y, len, q);
    else c.fillRect(side === 2 ? x : x + S - q, y + t, q, len);
  }
  for (const [cx, cy, sx, sy] of [
    [x, y, 1, 1],
    [x + S, y, -1, 1],
    [x, y + S, 1, -1],
    [x + S, y + S, -1, -1],
  ] as const) {
    // prettier-ignore
    const k = r.float(12, 44);
    draw(c, `M${cx} ${cy + sy * k}L${cx + sx * k * r.float(0.7, 1.2)} ${cy}`, null, `rgba(255,250,235,${0.55 * a})`, 1.8);
    draw(c, `M${cx} ${cy}h${sx * 9}l${-sx * 9} ${sy * 9}Z`, '#d9cba8');
  }
  for (let i = 0; i < 9; i++) {
    const sx = r.float(x, x + S),
      sy = r.float(y, y + S);
    line(c, sx, sy, sx + r.float(-90, 90), sy + r.float(-60, 60), `rgba(255,250,235,${r.float(0.1, 0.28) * a})`, 1);
  }
  c.restore();
}
interface Sleeve {
  x: number;
  y: number;
  S: number;
}
/** Конверт, рисунок в координатах 0…600, и вход для диска справа. */
function sleeve(c: Ctx, r: Rng, { x, y, S }: Sleeve, base: string, fn: () => void, wear = 1): void {
  shadowed(c, 22, 11, 'rgba(0,0,0,.7)', () => rect(c, x, y, S, S, base));
  c.save();
  c.beginPath();
  c.rect(x, y, S, S);
  c.clip();
  c.translate(x, y);
  c.scale(S / 600, S / 600);
  fn();
  c.restore();
  worn(c, r, x, y, S, wear);
  rect(c, x, y, S, S, linear(c, x, y, x + S, y + S, [0, 'rgba(255,255,255,.14)'], [0.4, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,.2)']));
}

export const louie: Painter = (c, w, h, item, r) => {
  table(c, w, h, '#2f6a68', '#173b3d');
  const S = 580,
    x = 38,
    y = 60,
    cx = x + S / 2,
    cy = y + S / 2;
  vinyl(c, cx + 80, cy, 276, 108, '#e8b23a');
  sleeve(c, r, { x, y, S }, '#c79a5c', () => {
    rect(c, 0, 0, 600, 600, '#cfa365');
    texture(c, 600, 600, 'fibre', 0.4);
    for (let i = 0; i < 9; i++) rect(c, 0, 26 + i * 13, 600, 6, i % 2 ? '#b4362a' : '#1f5b5a');
    for (let i = 0; i < 9; i++) rect(c, 0, 466 + i * 13, 600, 6, i % 2 ? '#1f5b5a' : '#b4362a');
    c.fillStyle = '#2b1a10';
    c.textAlign = 'center';
    font(c, 30, WOOD);
    c.fillText('45', 62, 312);
    c.fillText('45', 538, 312);
    font(c, 15, WOOD);
    c.fillText('ОБОРОТОВ', 62, 334);
    c.fillText('ОБОРОТОВ', 538, 334);
  });
  // окно конверта, в нём яблочко
  c.save();
  c.beginPath();
  c.arc(cx, cy, 158, 0, TAU);
  c.clip();
  vinyl(c, cx, cy, 276, 136, '#eab63e', () => {
    rect(c, -140, 14, 280, 4, '#2a1710');
    rect(c, -140, 22, 280, 2, '#2a1710');
    c.fillStyle = '#2a1710';
    c.textAlign = 'center';
    font(c, 47, WOOD);
    c.fillText('LOUIE', 0, -62);
    c.fillText('LOUIE', 0, -18);
    font(c, 17, SERIF, 700);
    c.fillText('слова: неразборчиво', 0, 48);
    fit(c, item.author, 190, 22, SERIF, 700);
    c.fillText(item.author, 0, 74);
    font(c, 14, MONO);
    c.fillText('сторона А', 0, 98);
  });
  rect(c, cx - 170, cy - 170, 340, 340, radial(c, cx, cy + 8, 138, 160, [0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.55)']));
  c.restore();
  disc(c, cx, cy, 158, null, 'rgba(255,240,210,.55)', 2.4);
  // протокол прослушивания и лупа
  at(c, 330, 742, -0.05, 1, () => {
    shadowed(c, 12, 6, 'rgba(0,0,0,.55)', () => rect(c, -262, -84, 500, 176, '#f1ead6'));
    for (let i = 0; i < 5; i++) {
      font(c, 24, MONO);
      c.fillStyle = '#2b2622';
      c.textAlign = 'left';
      c.fillText(
        ['1. ??? ?? ?????, ???', '2. ?? ???? ??????', '3. ????? (вздох)', '4. ??? ???? ?? ??', '5. см. строку 1'][i]!,
        -240,
        -50 + i * 32,
      );
    }
  });
  at(c, 548, 768, 0.72, 1, () => {
    shadowed(c, 12, 8, 'rgba(0,0,0,.6)', () => draw(c, 'M72 -11H176Q190 0 176 11H72Z', '#3b2013'));
    c.save();
    c.beginPath();
    c.arc(0, 0, 70, 0, TAU);
    c.clip();
    rect(c, -80, -80, 160, 160, '#f6f1e2');
    c.rotate(-0.77);
    font(c, 104, MONO);
    c.fillStyle = '#231d18';
    c.textAlign = 'center';
    c.fillText('??', 0, 36);
    c.restore();
    disc(c, 0, 0, 72, null, '#b98f42', 12);
    disc(c, 0, 0, 77, null, '#f0d692', 2);
    draw(c, 'M-50 18A54 54 0 0 1 -6 -54A70 70 0 0 0 -50 18Z', 'rgba(255,255,255,.65)');
  });
  card(c, item, w / 2 - 20, 942, 520, { rot: 0.01 });
};

/** Волнистая надпись шестидесятых: буквы прыгают и пухнут. */
function groovy(c: Ctx, text: string, x: number, y: number, size: number, W: number, colors: string[], edge: string, amp = 0.09): void {
  const s = fit(c, text, W, size, WOOD),
    chars = [...text];
  let px = x - c.measureText(text).width / 2;
  c.save();
  c.textAlign = 'left';
  c.lineJoin = 'round';
  chars.forEach((ch, i) => {
    const adv = c.measureText(ch).width;
    at(c, px + adv / 2, y - Math.sin(i * 1.3) * s * amp, Math.sin(i * 2.1) * 0.09, 1 + 0.09 * Math.cos(i * 1.7), () => {
      c.textAlign = 'center';
      c.strokeStyle = edge;
      c.lineWidth = s * 0.17;
      c.strokeText(ch, 0, 0);
      c.fillStyle = colors[i % colors.length]!;
      c.fillText(ch, 0, 0);
    });
    px += adv;
  });
  c.restore();
}
const bat = (c: Ctx, x: number, y: number, s: number, rot: number, color: string) =>
  at(c, x, y, rot, s, () => {
    draw(
      c,
      'M0 -8L-4 -15L-7 -7C-20 -20 -36 -20 -52 -8C-42 -8 -38 -2 -38 6C-30 0 -22 2 -19 10C-13 6 -6 8 0 16C6 8 13 6 19 10C22 2 30 0 38 6C38 -2 42 -8 52 -8C36 -20 20 -20 7 -7L4 -15Z',
      color,
    );
    disc(c, -3, -3, 1.4, '#ffe46a');
    disc(c, 3, -3, 1.4, '#ffe46a');
  });

export const monster: Painter = (c, w, h, item, r) => {
  table(c, w, h, '#5a3a6e', '#24162f');
  const S = 604,
    x = 28,
    y = 66;
  vinyl(c, x + S / 2 + 74, y + S / 2, 290, 100, '#7fc04a');
  sleeve(c, r, { x, y, S }, '#2b1746', () => {
    rect(c, 0, 0, 600, 600, linear(c, 0, 0, 0, 600, [0, '#2a1450'], [0.6, '#7a2f7c'], [1, '#d5563f']));
    disc(c, 452, 206, 92, '#f7dd7a');
    disc(c, 452, 206, 116, null, 'rgba(247,221,122,.25)', 14);
    // окно лаборатории и каменный пол
    rect(c, 0, 474, 600, 126, '#1c1030');
    for (let i = -7; i < 8; i++) draw(c, `M300 420L${300 + i * 130} 600`, null, 'rgba(160,224,96,.3)', 2);
    for (const q of [492, 520, 560]) rect(c, 0, q, 600, 2, 'rgba(160,224,96,.3)');
    for (const q of [
      [86, 236, 1.1, -0.2],
      [186, 188, 0.6, 0.2],
      [540, 300, 0.7, -0.15],
      [430, 190, 0.8, 0.12],
    ] as const)
      bat(c, q[0], q[1], q[2], q[3], '#140a24');
    // колбы
    const flask = (fx: number, s: number, col: string) =>
      at(c, fx, 480, 0, s, () => {
        glow(c, 0, -30, 70, '190,255,120', 0.4);
        draw(c, 'M-9 -96H9V-58C36 -46 42 -8 24 0H-24C-42 -8 -36 -46 -9 -58Z', 'rgba(214,255,226,.25)', '#e4ffe0', 3);
        draw(c, 'M-33 -28H33C36 -10 30 0 24 0H-24C-30 0 -36 -10 -33 -28Z', col);
        for (const [bx, by, b] of [[-8, -40, 5], [8, -62, 4], [-2, -84, 3], [4, -112, 6], [-8, -132, 4]] as const) disc(c, bx, by, b, null, col, 2.4); // prettier-ignore
      });
    flask(76, 1, '#8ee04c');
    flask(150, 0.72, '#ff8c42');
    flask(530, 1.05, '#ffd24a');
    // чудовище танцует: свой силуэт, швы, болтающиеся рукава
    glow(c, 318, 360, 210, '160,255,110', 0.35);
    at(c, 318, 352, 0.09, 1.06, () => {
      draw(c, 'M-34 86L-62 158H-22L2 98L34 142L12 172H58L74 132L38 78Z', '#1a1230');
      draw(c, 'M-70 160H-14V176H-78ZM6 170H66L70 186H0Z', '#0c0718');
      draw(c, 'M-54 -34C-30 -50 34 -50 58 -34L50 92H-44Z', '#352052');
      draw(c, 'M-54 -34L-112 -70L-124 -142L-94 -146L-86 -88L-38 -40ZM58 -34L120 0L152 -52L126 -68L108 -36L46 -46Z', '#432a66');
      draw(
        c,
        'M-126 -140L-132 -172L-120 -168L-116 -184L-106 -168L-94 -178L-90 -146ZM150 -48L172 -76L160 -76L160 -92L146 -80L134 -88L126 -66Z',
        '#8fd158',
      );
      draw(c, 'M-14 -46L2 6L18 -46Z', '#f2e6c6');
      draw(c, 'M-2 -40L2 0L7 -40Z', '#d5563f');
      draw(c, 'M-42 -138L36 -142L44 -76C40 -46 -34 -42 -42 -74Z', '#8fd158');
      draw(c, 'M-48 -120L-48 -148C-44 -168 38 -170 42 -148L42 -124L32 -134L20 -120L6 -136L-8 -120L-22 -136L-34 -120Z', '#140a24');
      draw(c, 'M-36 -108H-6M8 -110H38', null, '#140a24', 7);
      disc(c, -20, -94, 7, '#fff3c0');
      disc(c, 24, -96, 7, '#fff3c0');
      disc(c, -18, -93, 3, '#140a24');
      disc(c, 26, -95, 3, '#140a24');
      draw(c, 'M-22 -66C-8 -54 16 -56 30 -70M-14 -66V-56M0 -62V-52M14 -64V-55', null, '#140a24', 3.4);
      draw(c, 'M-56 -86H-40V-74H-56ZM44 -90H58V-78H44Z', '#c9c3d6');
      draw(c, 'M12 -132L30 -116M14 -122L22 -130M20 -115L28 -124', null, '#3a6a20', 2.4);
    });
    // ноты
    for (const [nx, ny, s] of [
      [150, 330, 1],
      [500, 392, 0.8],
      [206, 282, 0.7],
    ] as const)
      // prettier-ignore
      at(c, nx, ny, 0.12, s, () => {
        disc(c, 0, 0, 11, '#ffe46a', null, 0, 8, -0.4);
        disc(c, 34, -5, 11, '#ffe46a', null, 0, 8, -0.4);
        draw(c, 'M10 -2V-46L44 -52V-8', null, '#ffe46a', 5);
        draw(c, 'M10 -46L44 -52V-41L10 -35Z', '#ffe46a');
      });
    groovy(c, 'MONSTER', 300, 122, 118, 500, ['#a8e85a', '#ffd24a', '#ff8c42'], '#140a24');
    groovy(c, 'MASH', 300, 572, 104, 300, ['#ffd24a', '#a8e85a', '#ff8c42', '#f2e6c6'], '#140a24');
    texture(c, 600, 600, 'wear', 0.14);
  });
  // ограничение для эфира: полоска поперёк уголка
  at(c, 566, 706, -0.06, 1, () => {
    shadowed(c, 7, 4, 'rgba(0,0,0,.5)', () => draw(c, ragged(r, -128, -28, 256, 56, 2), '#efe5cc'));
    c.fillStyle = '#7a2417';
    c.textAlign = 'center';
    font(c, 25, MONO);
    c.fillText('слишком мрачно', 0, 9);
  });
  card(c, item, w / 2, 862, 560);
};

export const queen: Painter = (c, w, h, item, r) => {
  table(c, w, h, '#a99c8c', '#5c5148');
  const S = 604,
    x = 28,
    y = 62;
  vinyl(c, x + S / 2 + 74, y + S / 2, 290, 98, '#d9d2c2');
  sleeve(c, r, { x, y, S }, '#157a74', () => {
    rect(c, 0, 0, 600, 600, '#178079');
    texture(c, 600, 600, 'halftone', 0.13, 'source-over', 1.4);
    // рваная газета
    at(c, 300, 316, -0.05, 1, () => {
      draw(c, ragged(r, -206, -196, 412, 420, 9, 9, 12), '#fffdf4');
      draw(c, ragged(r, -198, -188, 396, 404, 9, 9, 12), '#e4dcc6');
      for (let i = 0; i < 27; i++) for (const q of [-184, -58, 68]) rect(c, q, -172 + i * 14, r.float(80, 112), 5, 'rgba(40,34,30,.32)');
    });
    // бюст: корона есть, лица нет
    draw(c, 'M168 600C172 520 240 500 262 478L262 440H338V478C360 500 428 520 432 600Z', '#17120f');
    draw(c, 'M206 330C202 250 236 220 300 220C364 220 398 250 394 330C394 400 352 462 300 462C248 462 206 400 206 330Z', '#17120f');
    draw(c, 'M232 316C230 268 262 252 300 252C338 252 370 268 368 316C368 384 336 440 300 440C264 440 232 384 232 316Z', '#f0e9d8');
    draw(c, 'M196 232L170 128L232 182L262 106L300 172L338 106L368 182L430 128L404 232Z', '#f2c53a', '#17120f', 7);
    draw(c, 'M194 230H406V256H194Z', '#d8372c', '#17120f', 6);
    for (const [jx, jy] of [[170, 124], [262, 102], [338, 102], [430, 124]] as const) disc(c, jx, jy, 11, '#f0e9d8', '#17120f', 5); // prettier-ignore
    for (const q of [230, 265, 300, 335, 370]) disc(c, q, 243, 6, '#f0e9d8');
    // чистая полоса вместо лица и булавка
    at(c, 300, 338, -0.045, 1, () => {
      shadowed(c, 5, 3, 'rgba(0,0,0,.6)', () => draw(c, ragged(r, -152, -34, 304, 68, 5, 2.5, 9), '#fffaf0'));
    });
    at(c, 322, 408, 0.3, 1, () => {
      draw(c, 'M-62 4H52C72 4 72 -20 54 -20L-58 0', null, 'rgba(0,0,0,.55)', 7);
      draw(c, 'M-62 0H52C72 0 72 -24 54 -24L-58 -4', null, '#c9ced4', 5);
      disc(c, -62, -2, 8, '#e9edf0', '#6c7278', 3);
    });
    // буквы из газет: у каждой свой лоскут
    const ransom = (text: string, cx: number, cy: number, size: number) => {
      const inks: [string, string][] = [['#17120f', '#f4ecd8'], ['#f4ecd8', '#17120f'], ['#d8372c', '#f4ecd8'], ['#17120f', '#f2c53a'], ['#f4ecd8', '#d8372c'], ['#17120f', '#e4b7a0']]; // prettier-ignore
      const set = [...text].map(ch => ({
          ch,
          f: r.pick([WOOD, SERIF, MONO, WOOD, SERIF]),
          s: size * r.float(0.86, 1.14),
          ink: r.pick(inks),
        })),
        wd = set.map(q => {
          font(c, q.s, q.f, q.f === SERIF ? 700 : undefined);
          return c.measureText(q.ch).width + size * 0.26;
        });
      let px = cx - wd.reduce((a, b) => a + b, 0) / 2;
      set.forEach((q, i) => {
        at(c, px + wd[i]! / 2, cy + r.float(-6, 6), r.float(-0.12, 0.12), 1, () => {
          shadowed(c, 4, 3, 'rgba(0,0,0,.55)', () =>
            draw(c, ragged(r, -wd[i]! / 2 + 1, -size * 0.62, wd[i]! - 2, size * 1.24, 2, 2, 14), q.ink[1]),
          );
          font(c, q.s, q.f, q.f === SERIF ? 700 : undefined);
          c.fillStyle = q.ink[0];
          c.textAlign = 'center';
          c.fillText(q.ch, 0, q.s * 0.36);
        });
        px += wd[i]!;
      });
    };
    ransom('GOD', 118, 66, 70);
    ransom('SAVE', 446, 62, 66);
    ransom('THE', 110, 488, 62);
    ransom('QUEEN', 392, 540, 80);
    texture(c, 600, 600, 'grain', 0.3);
  });
  card(c, item, w / 2, 836, 560, { mono: true, rot: -0.012, h: 90 });
};

export const zombie: Painter = (c, w, h, item, r) => {
  table(c, w, h, '#3f5a34', '#1c2b18');
  const S = 604,
    x = 28,
    y = 66;
  vinyl(c, x + S / 2 + 74, y + S / 2, 290, 100, '#d03a22');
  sleeve(c, r, { x, y, S }, '#f0b322', () => {
    rect(c, 0, 0, 600, 600, '#f2b624');
    for (let i = 0; i < 20; i++) at(c, 300, 330, (i * TAU) / 20, 1, () => draw(c, 'M0 0L-62 -640H62Z', i % 2 ? '#e7781f' : '#f2b624'));
    disc(c, 300, 330, 196, '#d8371f');
    disc(c, 300, 330, 208, null, '#5b1410', 5);
    // три шеренги одинаковых, задние мельче
    const soldier = (sx: number, sy: number, s: number, body: string, dark: string) =>
      at(c, sx, sy, 0, s, () => {
        draw(c, 'M-4 0L-22 62L-46 58L-50 74L-12 82L12 20ZM2 0L20 56L12 104H40L44 50L22 -4Z', dark);
        draw(c, 'M-52 56L-46 76L-8 84V72L-22 60ZM10 92H40L56 104V112H10Z', '#1a0d0a');
        draw(c, 'M-22 -72H22L24 6H-22Z', body);
        draw(c, 'M22 -68L40 -30L64 -38L60 -50L46 -48L34 -72ZM-22 -68L-40 -32L-34 -4L-24 -6L-28 -32L-14 -60Z', body);
        rect(c, -23, -14, 48, 8, '#1a0d0a');
        draw(c, 'M-15 -104C-15 -120 17 -120 17 -104V-84C12 -72 -8 -72 -15 -84Z', '#5b2a18');
        draw(c, 'M-22 -104C-20 -128 22 -128 24 -106L30 -100H-22Z', dark);
        rect(c, -2, -98, 20, 5, '#f2e2b0');
      });
    for (let i = 0; i < 7; i++) soldier(66 + i * 80, 300, 0.62, '#a03a1c', '#6e2114');
    for (let i = 0; i < 5; i++) soldier(72 + i * 116, 392, 0.9, '#3f6a34', '#254420');
    for (let i = 0; i < 4; i++) soldier(66 + i * 160, 512, 1.24, '#2f5a3c', '#16301f');
    // саксофон поперёк строя
    at(c, 420, 372, 0.2, 1.24, () => {
      const brass = linear(c, -60, -100, 80, 100, [0, '#fff1b0'], [0.35, '#e8b030'], [0.65, '#a8660e'], [1, '#ffe28a']),
        d =
          'M-76 -148L-62 -156L-30 -132C-8 -112 -2 -86 2 -50L18 74C24 112 62 108 60 74L54 6C52 -10 40 -22 26 -26L104 -48C94 -34 88 -18 90 2L98 76C102 148 -14 160 -26 84L-42 -46C-46 -80 -54 -112 -72 -132Z';
      draw(c, d, null, '#3a0f0a', 13);
      draw(c, d, brass, '#5a2a08', 2.4);
      for (const [kx, ky, k] of [
        [-14, -40, 9],
        [-9, -10, 9],
        [-5, 20, 10],
        [0, 52, 11],
        [10, 86, 9],
      ] as const) {
        // prettier-ignore
        disc(c, kx, ky, k, '#fff1c0', '#7a4a10', 2.4);
        disc(c, kx, ky, k * 0.45, '#c88a24');
      }
      draw(c, 'M-82 -156L-60 -166L-56 -152L-74 -140Z', '#1a0d0a');
      draw(c, 'M34 -24C60 -20 80 -32 100 -46', null, '#fff6cc', 3);
    });
    // заголовок
    draw(c, 'M0 0H600V116L0 146Z', '#5b1410');
    at(c, 300, 108, -0.05, 1, () => {
      c.textAlign = 'center';
      fit(c, 'ZOMBIE', 398, 150, WOOD);
      c.save();
      c.scale(1.36, 0.92);
      c.fillStyle = '#d8371f';
      c.fillText('ZOMBIE', 5, 9);
      c.fillStyle = '#f7d44a';
      c.fillText('ZOMBIE', 0, 0);
      c.restore();
    });
    texture(c, 600, 600, 'wear', 0.2);
    texture(c, 600, 600, 'grain', 0.35);
  });
  card(c, item, w / 2, 842, 560, { paper: '#f0dfae' });
};

export const tango: Painter = (c, w, h, item, r) => {
  // яблочко крупно: диск не влезает в кадр
  rect(c, 0, 0, w, h, '#3a1a16');
  texture(c, w, h, 'fibre', 0.8);
  const cx = w / 2,
    cy = 432,
    R = 292,
    gold = linear(c, -R, -R, R, R, [0, '#f6dd98'], [0.4, '#c99a3e'], [0.6, '#f3d88c'], [1, '#a87a28']);
  vinyl(c, cx, cy, 470, R, '#141210', () => {
    disc(c, 0, 0, R - 12, null, gold, 3);
    disc(c, 0, 0, R - 20, null, gold, 1.2);
    c.fillStyle = gold;
    c.textAlign = 'center';
    font(c, 84, SERIF, 700);
    spaced(c, 'TANGO', 0, -168, 12, 420);
    font(c, 21, SERIF, 400);
    arcText(c, '78 ОБОРОТОВ · МЕНЯТЬ ИГЛУ', 0, 0, R - 34, Math.PI / 2, 5, true);
    // бандонеон слева: раскрытые мехи дугой
    at(c, -138, -64, 0, 0.88, () => {
      for (let i = 0; i < 11; i++) {
        const a = -0.62 + i * 0.124;
        at(c, 0, 110, a, 1, () => draw(c, 'M-6 -148L6 -148L5 -76L-5 -76Z', i % 2 ? '#7a5a1e' : gold, '#141210', 1.4));
      }
      for (const s of [-1, 1])
        at(c, 0, 110, s * 0.86, 1, () => {
          draw(c, 'M-18 -156H18V-68H-18Z', '#141210', gold, 3.4);
          for (let k = 0; k < 8; k++) disc(c, k % 2 ? 6 : -6, -142 + k * 9.6, 3.2, gold);
        });
    });
    // пара справа, силуэтом
    at(c, 138, -42, 0, 1.02, () => {
      draw(
        c,
        'M-26 -76C-26 -92 -6 -94 -4 -78C-4 -68 -8 -62 -12 -60L6 -46L34 -58L38 -50L8 -30L-2 -34L4 14L-4 78L6 84H-16L-14 20L-26 -2L-34 78L-26 84H-48L-42 0C-44 -30 -42 -52 -28 -60C-26 -64 -26 -68 -26 -76Z',
        gold,
      );
      draw(c, 'M-34 -84C-28 -100 4 -100 6 -84Z', gold);
      draw(
        c,
        'M10 -66C10 -82 30 -82 30 -66C30 -56 26 -52 22 -50C34 -44 36 -26 30 -8C44 14 58 40 52 58L34 40L42 84H34L18 34L0 72C2 40 6 14 12 -8C4 -20 2 -34 8 -48C12 -52 10 -58 10 -66Z',
        gold,
        '#141210',
        2,
      );
      disc(c, 30, -76, 6, '#b3261b');
    });
    // название и исполнитель набором, поперёк правка
    c.fillStyle = gold;
    fit(c, item.title, 470, 40, SERIF, 700);
    c.fillText(item.title, 0, 92);
    fit(c, item.author, 400, 24, SERIF, 400);
    c.fillText(item.author, 0, 124);
  });
  // красный карандаш: жаргон заменить приличным
  c.lineCap = 'round';
  c.globalAlpha = 0.9;
  const pencil = '#ee5a48';
  draw(
    c,
    `M${cx - 196} 520C${cx - 110} 500 ${cx + 60} 526 ${cx + 198} 502M${cx - 190} 508C${cx - 60} 522 ${cx + 90} 500 ${cx + 192} 516`,
    null,
    pencil,
    5,
  );
  at(c, cx, 618, -0.05, 1, () => {
    c.fillStyle = c.strokeStyle = pencil;
    c.textAlign = 'center';
    font(c, 46, HAND);
    c.lineWidth = 1.4;
    c.fillText('петь прилично', 0, 0);
    c.strokeText('петь прилично', 0, 0);
  });
  c.globalAlpha = 1;
  vignette(c, w, h, '0,0,0', 0.45);
  card(c, item, w / 2, 938, 560, { rot: r.float(-0.012, 0.012), paper: '#ecdfbf' });
};
