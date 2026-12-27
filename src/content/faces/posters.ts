// Киноплакаты и печать: литография, трафарет, комикс, кроссворд. Композиции свои, названия настоящие.
import type { Rng } from '../../core/rng.ts';
import type { Ctx } from '../../types.ts';
import type { Painter } from './tools.ts';
import {
  at,
  card,
  crease,
  disc,
  draw,
  fit,
  font,
  foxing,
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

/** Лист плаката на стене: сгибы, потёртости, кнопки. Рисунок в координатах 0…640 × 0…860. */
function bill(c: Ctx, r: Rng, w: number, h: number, wall: [string, string], paper: string, fn: () => void): void {
  rect(c, 0, 0, w, h, linear(c, 0, 0, w, h, [0, wall[0]], [1, wall[1]]));
  texture(c, w, h, 'grain', 0.55);
  const x = 40,
    y = 30;
  shadowed(c, 18, 9, 'rgba(0,0,0,.6)', () => rect(c, x, y, 640, 860, paper));
  c.save();
  c.beginPath();
  c.rect(x, y, 640, 860);
  c.clip();
  c.translate(x, y);
  fn();
  c.translate(-x, -y);
  texture(c, w, h, 'grain', 0.45);
  texture(c, w, h, 'wear', 0.12);
  crease(c, x, y + 430, x + 640, y + 430, 0.4);
  crease(c, x, y + 215, x + 640, y + 214, 0.24);
  crease(c, x, y + 645, x + 640, y + 646, 0.24);
  crease(c, x + 320, y, x + 321, y + 860, 0.36);
  for (let i = 0; i < 40; i++) {
    const q = r.float(0.06, 0.4);
    rect(c, x + 319 + r.float(-3, 3), y + r.float(0, 860), r.float(1, 4), r.float(3, 22), `rgba(255,250,232,${q})`);
    rect(c, x + r.float(0, 640), y + 429 + r.float(-3, 3), r.float(3, 26), r.float(1, 4), `rgba(255,250,232,${q})`);
  }
  c.restore();
  for (const [px, py] of [
    [x + 14, y + 13],
    [x + 626, y + 13],
    [x + 14, y + 847],
    [x + 626, y + 847],
  ] as const) {
    // prettier-ignore
    glow(c, px + 3, py + 5, 14, '0,0,0', 0.6);
    disc(c, px, py, 7, radial(c, px - 2, py - 2, 0, 8, [0, '#fff0bd'], [1, '#7a5518']));
  }
}

export const frankenstein: Painter = (c, w, h, item, r) => {
  bill(c, r, w, h, ['#4c4038', '#241d18'], '#10231c', () => {
    rect(c, 0, 0, 640, 860, linear(c, 0, 0, 0, 860, [0, '#0c1a1c'], [0.6, '#1d3a2c'], [1, '#0a1210']));
    // зелёный луч прожектора
    draw(c, 'M40 0H150L640 610V860H0V330Z', 'rgba(168,214,74,.28)');
    draw(c, 'M70 0H124L560 720L120 760Z', 'rgba(196,232,96,.36)');
    // башня и молния
    draw(c, 'M470 470L484 240L476 236V196H494V210H510V196H528V210H544V196H562V236L554 240L576 470Z', '#081110');
    rect(c, 512, 262, 14, 30, '#f2b632');
    rect(c, 504, 344, 12, 26, '#f2b632');
    draw(c, 'M612 0L560 74L588 78L528 176L556 176L520 200', null, '#fff7c4', 7);
    draw(c, 'M588 78L632 130M556 130L500 110', null, 'rgba(255,247,196,.7)', 3);
    glow(c, 530, 180, 90, '255,247,190', 0.75);
    // лицо: плоский лоб, тяжёлые веки, свет слева
    at(c, 300, 400, -0.03, 1.12, () => {
      const skin = linear(c, -150, 0, 160, 0, [0, '#e2ee9a'], [0.4, '#9cc05a'], [0.62, '#4d7a42'], [1, '#12281e']);
      draw(c, 'M-250 420C-236 300 -150 268 -84 246L-78 170H90L98 246C170 268 246 300 262 420Z', '#0a1312');
      draw(c, 'M-76 150H86L92 262L4 330L-84 262Z', linear(c, -80, 0, 90, 0, [0, '#a9c566'], [0.5, '#4f7a40'], [1, '#0f2018']));
      draw(c, 'M-250 420C-240 316 -160 284 -92 260L-20 420Z', '#1c302a');
      for (const s of [-1, 1]) {
        draw(c, `M${s * 74} 196H${s * 120}V188H${s * 128}V220H${s * 120}V212H${s * 74}Z`, s < 0 ? '#dfe6d6' : '#6c7a74', '#0a1312', 3);
      }
      draw(
        c,
        'M-124 -156C-130 -90 -132 -30 -122 30C-116 92 -96 150 -58 182C-24 206 40 206 70 182C108 150 126 92 130 30C140 -30 138 -90 130 -156Z',
        skin,
      );
      draw(
        c,
        'M40 -156H130C138 -90 140 -30 130 30C126 92 108 150 70 182C52 196 30 202 14 200C60 150 66 90 58 30C50 -30 46 -90 40 -156Z',
        'rgba(8,26,20,.62)',
      );
      // волосы чёлкой по линейке
      draw(
        c,
        'M-138 -148C-146 -196 -120 -214 0 -216C124 -214 152 -196 142 -148L136 -84L124 -128L110 -104L96 -130L78 -102L58 -132L38 -106L16 -134L-6 -108L-28 -132L-48 -104L-68 -130L-88 -104L-104 -128L-122 -92Z',
        '#070d0d',
      );
      draw(c, 'M-126 -174C-90 -196 -20 -202 40 -200', null, 'rgba(190,226,110,.55)', 5);
      // надбровье
      draw(
        c,
        'M-122 -48C-90 -76 -30 -72 -6 -46C26 -72 90 -76 130 -48L126 -24C90 -44 40 -42 18 -22L4 -28L-14 -22C-40 -42 -90 -44 -120 -22Z',
        '#2e5230',
      );
      for (const [x, d] of [
        [-62, 1],
        [68, 0],
      ] as const) {
        // prettier-ignore
        draw(c, `M${x - 42} -16C${x - 20} -36 ${x + 22} -36 ${x + 42} -14C${x + 22} 10 ${x - 22} 10 ${x - 42} -16Z`, '#0c1c14');
        draw(c, `M${x - 30} -8C${x - 12} 0 ${x + 14} 0 ${x + 30} -8C${x + 14} 10 ${x - 14} 10 ${x - 30} -8Z`, d ? '#f7f3c8' : '#c9cf9a');
        disc(c, x + 5, -4, 6, '#0c1c14');
        draw(
          c,
          `M${x - 44} -18C${x - 20} -38 ${x + 22} -38 ${x + 44} -16L${x + 36} -8C${x + 18} -14 ${x - 18} -14 ${x - 36} -8Z`,
          d ? '#86aa4e' : '#34563a',
        );
      }
      draw(c, 'M-6 -20C-10 20 -30 52 -22 66C-10 76 24 76 34 64C38 50 16 20 14 -20Z', 'rgba(30,66,40,.55)');
      draw(c, 'M-20 66C-8 56 -6 72 4 72C14 72 16 56 30 64', null, '#16301f', 5);
      draw(c, 'M-60 120C-30 106 -6 112 6 116C22 110 46 106 72 122C44 130 -30 132 -60 120Z', '#1a2c20');
      draw(c, 'M-38 138C-10 148 26 148 50 138', null, 'rgba(16,40,26,.7)', 5);
      draw(c, 'M-104 54C-84 84 -78 112 -76 140M108 54C96 84 90 112 86 140', null, 'rgba(14,36,24,.55)', 9);
      // скобы на лбу
      draw(c, 'M78 -134C88 -108 84 -84 96 -58', null, '#0b1a14', 4.4);
      for (const q of [-122, -100, -78]) line(c, 72 + (q + 122) * 0.2, q + 6, 100 + (q + 122) * 0.2, q - 4, '#dfe6d6', 4.4);
      draw(c, 'M-112 60L-84 74M-104 76L-90 58', null, '#0b1a14', 3.6);
    });
    // литографское зерно
    texture(c, 640, 860, 'halftone', 0.1, 'source-over', 1.2);
    // название зигзагом
    rect(c, 0, 640, 640, 220, linear(c, 0, 640, 0, 720, [0, 'rgba(6,12,12,0)'], [1, 'rgba(6,12,12,.94)']));
    const t = 'FRANKENSTEIN',
      s = fit(c, t, 568, 124, WOOD);
    let px = 320 - c.measureText(t).width / 2;
    c.textAlign = 'left';
    [...t].forEach((ch, i) => {
      at(c, px, 768 + (i % 2 ? 11 : -7), i % 2 ? 0.045 : -0.045, 1, () => {
        c.fillStyle = '#5b120c';
        c.fillText(ch, 5, 6);
        c.fillStyle = linear(c, 0, -s * 0.8, 0, 0, [0, '#ffd84a'], [1, '#e8481f']);
        c.fillText(ch, 0, 0);
      });
      px += c.measureText(ch).width;
    });
    c.fillStyle = '#d9e6a0';
    c.textAlign = 'center';
    font(c, 27, SERIF, 700);
    spaced(c, 'ДАМАМ СО СЛАБЫМ СЕРДЦЕМ ВЫХОД СЛЕВА', 320, 826, 1, 570);
  });
  card(c, item, w / 2, 950, 520, { h: 74 });
};

export const brian: Painter = (c, w, h, item, r) => {
  bill(c, r, w, h, ['#8a9a8c', '#4c5a50'], '#e9d2a0', () => {
    rect(c, 0, 0, 640, 860, linear(c, 0, 0, 0, 860, [0, '#3f8fb0'], [0.45, '#bfe0d6'], [0.62, '#f4dfa6'], [1, '#d9a85a']));
    // облака барочной гравюры
    for (const [x, y, s] of [
      [96, 250, 1],
      [560, 214, 1.2],
      [330, 296, 0.7],
    ] as const)
      // prettier-ignore
      at(c, x, y, 0, s, () => {
        draw(c, 'M-90 20C-104 -6 -70 -26 -52 -14C-46 -44 0 -48 10 -22C30 -40 70 -26 62 0C92 -4 98 24 74 28H-76Z', '#fff6e0', '#3a5a60', 2.6);
        draw(c, 'M-60 18C-64 4 -46 -4 -36 4M-10 14C-14 -8 14 -14 22 2M40 18C40 6 54 4 60 10', null, '#3a5a60', 2);
      });
    // буквы, вытесанные из камня: стоят на холме как город
    const block3 = (text: string, x: number, y: number, size: number, W: number) => {
      fit(c, text, W, size, WOOD);
      c.textAlign = 'center';
      c.lineJoin = 'round';
      for (let i = 22; i > 0; i -= 2) {
        c.fillStyle = i > 18 ? '#4a3018' : '#8a6234';
        c.fillText(text, x + i * 0.75, y + i);
      }
      c.strokeStyle = '#3a2412';
      c.lineWidth = 5;
      c.strokeText(text, x, y);
      c.fillStyle = linear(c, 0, y - size, 0, y, [0, '#fff0c8'], [0.6, '#e6c688'], [1, '#c4975a']);
      c.fillText(text, x, y);
    };
    block3('LIFE OF', 320, 118, 112, 380);
    block3('BRIAN', 320, 292, 206, 540);
    // трещины и плющ
    draw(c, 'M118 150L132 190L122 214L138 250M420 190L408 224L424 250M250 66L262 92', null, '#4a3018', 3);
    for (const [x, y] of [[96, 292], [108, 276], [90, 264], [112, 250], [540, 300], [552, 286], [536, 272]] as const) draw(c, `M${x} ${y}c10 -14 22 -8 20 4c-6 8 -16 8 -20 -4Z`, '#5a8a3c', '#24401c', 1.6); // prettier-ignore
    // колонны по краям
    for (const s of [-1, 1])
      at(c, 320 + s * 268, 0, 0, 1, () => {
        const m = linear(c, -44, 0, 44, 0, [0, '#fff4da'], [0.5, '#dcc096'], [1, '#8f6c42']);
        rect(c, -58, 382, 116, 22, '#e9d3a8');
        draw(c, 'M-50 404H50L40 428H-40Z', '#c9a872', '#4a3018', 2.4);
        rect(c, -38, 428, 76, 344, m);
        for (let i = -2; i < 3; i++) rect(c, i * 15 - 2, 432, 4, 336, 'rgba(90,58,26,.4)');
        rect(c, -52, 770, 104, 30, '#d9bd8c');
        c.strokeStyle = '#4a3018';
        c.lineWidth = 2.4;
        c.strokeRect(-58, 382, 116, 22);
        c.strokeRect(-52, 770, 104, 30);
      });
    // толпа: сплошные задранные лица
    for (let row = 0; row < 5; row++)
      for (let i = 0; i < 11 - (row % 2); i++) {
        const x = 118 + i * 42 + (row % 2) * 20,
          y = 640 + row * 36,
          col = r.pick(['#b5533a', '#5a7f86', '#d9a441', '#7a8a4a', '#8a5a7a', '#e6d3ae']);
        draw(c, `M${x - 24} ${y + 50}C${x - 24} ${y + 14} ${x + 24} ${y + 14} ${x + 24} ${y + 50}Z`, col, '#3a2412', 2);
        disc(c, x, y, 15, r.pick(['#e0ab7c', '#c98a5a', '#a8683e']), '#3a2412', 2, 17);
        draw(
          c,
          `M${x - 16} ${y - 2}C${x - 18} ${y - 26} ${x + 18} ${y - 26} ${x + 16} ${y - 2}C${x + 8} ${y - 12} ${x - 8} ${y - 12} ${x - 16} ${y - 2}Z`,
          r.pick(['#3a2412', '#6a4422', '#1f1712', col]),
        );
        disc(c, x - 5, y - 1, 1.9, '#2a1a10');
        disc(c, x + 5, y - 1, 1.9, '#2a1a10');
        disc(c, x, y + 8, 3.6, '#5a2418', null, 0, 4.4);
      }
    // герой в одной сандалии, вторую подняла толпа
    at(c, 320, 520, 0, 1.12, () => {
      draw(c, 'M-104 118H104L122 146H-122Z', '#cfae78', '#3a2412', 3);
      draw(c, 'M-20 60L-24 112H-8L-4 60ZM4 60L10 112H26L20 60Z', '#e0ab7c', '#3a2412', 2.6);
      draw(c, 'M-32 110H-4V120H-38Z', '#7a4a22', '#3a2412', 2.4);
      draw(c, 'M-24 96L-8 108M-8 96L-24 108', null, '#7a4a22', 4);
      draw(c, 'M10 110H28L40 119H10Z', '#e0ab7c', '#3a2412', 2.4);
      draw(c, 'M-36 -44C-22 -54 22 -54 36 -44L44 74C20 84 -20 84 -44 74Z', '#f2e6c8', '#3a2412', 3);
      draw(c, 'M-40 14C-14 24 14 24 41 14L42 26C14 36 -14 36 -41 26Z', '#b5533a', '#3a2412', 2.4);
      draw(c, 'M-20 34L-24 76M0 38V80M20 34L24 76M-12 -44C-8 -30 8 -30 12 -44', null, '#a88c5c', 2.6);
      // руки разведены
      draw(
        c,
        'M-34 -42C-62 -34 -78 -56 -96 -76L-86 -88C-70 -70 -56 -62 -34 -62ZM34 -42C62 -34 78 -56 96 -76L86 -88C70 -70 56 -62 34 -62Z',
        '#e0ab7c',
        '#3a2412',
        2.8,
      );
      draw(c, 'M-96 -76L-112 -92M-92 -80L-100 -102M-88 -86L-84 -104M96 -76L112 -92M92 -80L100 -102M88 -86L84 -104', null, '#e0ab7c', 6);
      draw(c, 'M-26 -92C-28 -124 28 -124 26 -92C26 -66 14 -54 0 -54C-14 -54 -26 -66 -26 -92Z', '#e0ab7c', '#3a2412', 3);
      draw(c, 'M-30 -84C-40 -132 40 -136 31 -84C26 -102 12 -110 -4 -108C-16 -106 -26 -100 -30 -84Z', '#4a2c16', '#2a180c', 2);
      disc(c, -10, -88, 7.4, '#fffaf0', '#3a2412', 2);
      disc(c, 11, -88, 7.4, '#fffaf0', '#3a2412', 2);
      disc(c, -9, -86, 2.7, '#2a180c');
      disc(c, 10, -86, 2.7, '#2a180c');
      draw(c, 'M-18 -102L-6 -103M6 -103L18 -102M0 -84L-3 -74H4', null, '#3a2412', 2.6);
      disc(c, 1, -65, 5, '#5a2418', '#3a2412', 1.8, 6);
    });
    at(c, 486, 604, -0.22, 1.1, () => {
      line(c, 0, 10, 0, 64, '#c98a5a', 9);
      draw(c, 'M-34 0H28C38 0 38 12 28 12H-34C-42 12 -42 0 -34 0Z', '#7a4a22', '#3a2412', 2.6);
      draw(c, 'M-22 0C-18 -20 -2 -20 2 0M10 0C14 -12 22 -12 26 0', null, '#7a4a22', 5);
    });
    // стрелка-ремарка вместо рекламной фразы
    draw(c, 'M0 806H640V860H0Z', '#3a2412');
    c.fillStyle = '#f4dfa6';
    c.textAlign = 'center';
    font(c, 27, SERIF, 700);
    spaced(c, 'ЭТО НЕ ОН. ОН ПРОСТО ЖИЛ ПО СОСЕДСТВУ', 320, 842, 1, 590);
  });
  card(c, item, w / 2, 950, 520, { h: 74 });
};

export const dictator: Painter = (c, w, h, item, r) => {
  bill(c, r, w, h, ['#6d2f26', '#331411'], '#e8dcc0', () => {
    rect(c, 0, 0, 640, 860, '#e9ddc2');
    // красный клин света и половицы кабинета
    draw(c, 'M0 0H640V560L0 760Z', '#c8361f');
    draw(c, 'M320 0L640 560V0Z', '#a82a18');
    for (let i = 0; i < 9; i++) draw(c, `M${-60 + i * 96} 860L${200 + i * 36} 640`, null, 'rgba(60,34,18,.3)', 2.4);
    // тень огромная, сам он маленький
    draw(
      c,
      'M96 700C70 560 96 470 150 430C130 380 150 330 196 326C244 330 262 380 244 428C300 440 330 400 392 330L418 350C380 430 340 490 296 512C300 580 300 640 330 720Z',
      'rgba(60,14,8,.42)',
    );
    disc(c, 470, 214, 150, 'rgba(60,14,8,.36)');
    // глобус-шар
    const gx = 420,
      gy = 238,
      R = 142;
    disc(c, gx, gy, R, radial(c, gx - 50, gy - 60, 10, R * 1.15, [0, '#d8f0ec'], [0.35, '#5aa6ae'], [1, '#164a58']));
    c.save();
    c.beginPath();
    c.arc(gx, gy, R, 0, TAU);
    c.clip();
    c.translate(gx, gy);
    // материки выдуманные: похожи на пятна от чая
    draw(
      c,
      'M-120 -60C-90 -110 -40 -100 -30 -70C-10 -60 -30 -30 -50 -30C-60 0 -90 0 -96 -20C-120 -20 -130 -40 -120 -60ZM10 -90C50 -120 100 -90 110 -50C120 -20 80 -20 70 0C60 30 30 20 26 -10C0 -20 -10 -60 10 -90ZM-60 30C-30 10 0 30 -6 60C-10 100 -40 120 -56 96C-70 80 -80 50 -60 30ZM50 50C80 40 100 60 90 84C70 100 40 90 50 50Z',
      '#e8c15a',
      '#5a3a14',
      2.4,
    );
    for (const q of [0.34, 0.72]) disc(c, 0, 0, R * q, null, 'rgba(255,255,255,.35)', 2, R);
    for (const q of [-70, 0, 70]) draw(c, `M${-R} ${q}Q0 ${q + 24} ${R} ${q}`, null, 'rgba(255,255,255,.35)', 2);
    c.restore();
    disc(c, gx, gy, R, null, '#17120f', 5);
    draw(
      c,
      `M${gx - 98} ${gy - 34}C${gx - 90} ${gy - 80} ${gx - 60} ${gy - 104} ${gx - 26} ${gy - 114}`,
      null,
      'rgba(255,255,255,.85)',
      11,
    );
    draw(c, `M${gx - 6} ${gy + R - 2}L${gx - 14} ${gy + R + 18}H${gx + 14}L${gx + 6} ${gy + R - 2}Z`, '#d8b04a', '#17120f', 4);
    draw(c, `M${gx} ${gy + R + 18}C${gx + 20} ${gy + R + 60} ${gx - 24} ${gy + R + 90} ${gx + 6} ${gy + R + 130}`, null, '#17120f', 2.6);
    // человечек на носке
    at(c, 262, 566, 0.1, 1.14, () => {
      const ink = '#17120f',
        cloth = '#6f7a5a',
        dark = '#4a5440';
      draw(c, 'M-8 62C-16 100 -14 130 -8 158L8 158C10 130 14 104 20 66Z', dark, ink, 3.4);
      draw(c, 'M-10 118H12L10 164L16 184H-6L-12 162Z', '#17120f');
      draw(c, 'M6 58C40 74 66 74 96 56L104 70C74 100 34 104 4 92Z', cloth, ink, 3.4);
      draw(c, 'M70 62L98 50L124 30L134 40L112 74L84 88Z', '#17120f');
      draw(c, 'M-38 -34C-20 -46 22 -46 38 -34L32 70C10 80 -18 80 -34 70Z', cloth, ink, 3.4);
      rect(c, -36, 24, 70, 13, '#2a1c12');
      rect(c, -6, 22, 14, 17, '#e8c15a');
      draw(c, 'M-28 -30L26 24', null, '#2a1c12', 7);
      for (const q of [-20, -4, 12]) disc(c, 2, q, 3, '#e8c15a');
      // медали до пояса и на спине
      for (let i = 0; i < 7; i++) {
        const mx = 12 + (i % 3) * 9,
          my = -20 + Math.floor(i / 3) * 16;
        rect(c, mx - 3, my - 7, 6, 7, i % 2 ? '#c8361f' : '#5aa6ae');
        disc(c, mx, my + 2, 4.4, '#e8c15a', ink, 1.2);
      }
      // руки вверх, к шару
      draw(
        c,
        'M28 -36C50 -56 66 -80 84 -112L100 -104C88 -66 66 -34 36 -14ZM-30 -36C-20 -66 0 -96 26 -122L38 -110C20 -84 6 -58 -4 -34Z',
        cloth,
        ink,
        3.4,
      );
      disc(c, 94, -118, 11, '#e8bc94', ink, 3);
      disc(c, 36, -126, 11, '#e8bc94', ink, 3);
      // голова запрокинута
      at(c, -6, -76, 0.2, 1, () => {
        draw(c, 'M-24 -4C-26 -34 26 -34 26 -4C28 22 12 34 0 34C-14 34 -24 20 -24 -4Z', '#e8bc94', ink, 3.4);
        draw(c, 'M-30 -14C-34 -50 34 -52 32 -16L40 -10H-30Z', cloth, ink, 3.4);
        draw(c, 'M-28 -18H34V-10H-28Z', '#c8361f', ink, 2);
        disc(c, 4, -32, 6, '#e8c15a', ink, 2);
        draw(c, 'M-12 0C-8 -4 -4 -4 0 0M12 0C16 -4 20 -4 23 0', null, ink, 3);
        draw(c, 'M8 2L15 11H7', null, ink, 2.6);
        rect(c, 2, 14, 12, 8, ink);
        draw(c, 'M0 27C6 30 12 29 17 25', null, ink, 2.6);
      });
    });
    glow(c, 262, 772, 90, '40,16,8', 0.5, 14);
    // название трафаретом
    c.fillStyle = '#17120f';
    c.textAlign = 'left';
    font(c, 52, WOOD);
    c.fillText('THE', 30, 66);
    fit(c, 'GREAT', 210, 88, WOOD);
    c.fillText('GREAT', 30, 146);
    c.textAlign = 'center';
    const s = fit(c, 'DICTATOR', 584, 170, WOOD),
      ty = 842;
    c.fillStyle = '#c8361f';
    c.fillText('DICTATOR', 325, ty + 4);
    c.fillStyle = '#17120f';
    c.fillText('DICTATOR', 320, ty);
    // перемычки трафарета
    rect(c, 24, ty - s * 0.44, 596, 5, '#e9ddc2');
    texture(c, 640, 860, 'wear', 0.3);
  });
  card(c, item, w / 2, 950, 520, { h: 74 });
};

export const comics: Painter = (c, w, h, item, r) => {
  bill(c, r, w, h, ['#7a6a58', '#3f342a'], '#e9d9a6', () => {
    rect(c, 0, 0, 640, 860, linear(c, 0, 0, 0, 860, [0, '#1f2a5a'], [0.5, '#5a2f6e'], [1, '#1a1430']));
    // шапка обложки
    rect(c, 0, 0, 640, 236, '#e8c52f');
    texture(c, 640, 236, 'halftone', 0.1, 'source-over', 1.3);
    const drip = (text: string, x: number, y: number, size: number, W: number) => {
      const s = fit(c, text, W, size, WOOD);
      c.textAlign = 'center';
      c.lineJoin = 'round';
      const tw = c.measureText(text).width;
      const run = (grow: number, col: string) => {
        for (let i = 0; i < 9; i++) {
          const dx = x - tw / 2 + 14 + (i * (tw - 26)) / 8,
            len = [30, 12, 44, 20, 8, 36, 16, 48, 22][i]!;
          draw(c, `M${dx - 7 - grow} ${y - 10}V${y + len}a${7 + grow} ${8 + grow} 0 0 0 ${14 + grow * 2} 0V${y - 10}Z`, col);
        }
      };
      run(5, '#17120f');
      c.strokeStyle = '#17120f';
      c.lineWidth = s * 0.15;
      c.strokeText(text, x, y);
      run(0, '#3fa04a');
      c.fillStyle = '#3fa04a';
      c.fillText(text, x, y);
      c.save();
      c.globalAlpha = 0.5;
      c.fillStyle = '#c8f08a';
      c.beginPath();
      c.rect(x - tw / 2 - 5, y - s, tw + 10, s * 0.42);
      c.clip();
      c.fillText(text, x, y);
      c.restore();
    };
    c.fillStyle = '#17120f';
    c.textAlign = 'left';
    font(c, 29, WOOD);
    c.fillText('ЖУТКИЕ ИСТОРИИ ИЗ', 30, 40);
    drip('СКЛЕПА', 286, 180, 134, 480);
    // цена и номер
    disc(c, 578, 62, 44, '#c8361f', '#17120f', 4);
    c.fillStyle = '#fff6da';
    c.textAlign = 'center';
    font(c, 40, WOOD);
    c.fillText('10¢', 578, 77);
    // своды склепа
    rect(c, 0, 236, 640, 624, '#2a2450');
    draw(c, 'M60 860V470C60 330 180 262 320 262C460 262 580 330 580 470V860Z', linear(c, 0, 262, 0, 860, [0, '#101028'], [1, '#2f5a4a']));
    for (let i = 0; i < 13; i++) {
      const a = Math.PI + (i / 12) * Math.PI;
      at(c, 320 + Math.cos(a) * 284, 500 + Math.sin(a) * 240, a + Math.PI / 2, 1, () =>
        draw(c, 'M-34 -26H34L30 26H-30Z', i % 2 ? '#6a62a0' : '#57508a', '#17120f', 3.4),
      );
    }
    for (let row = 0; row < 8; row++)
      for (const s of [0, 1])
        draw(c, `M${s ? 584 : 0} ${506 + row * 46}h${s ? 56 : 56}v42h-56Z`, row % 2 ? '#6a62a0' : '#57508a', '#17120f', 3.4);
    // луна в щели, паутина
    disc(c, 432, 372, 40, '#f4e9a0');
    draw(c, 'M400 340V404M432 330V414M464 340V404', null, '#17120f', 7);
    draw(
      c,
      'M84 470C120 460 150 420 160 380M84 420C110 410 128 392 134 366M76 520C140 500 190 440 206 352M72 344L250 470M72 344L190 540M72 344L300 390',
      null,
      'rgba(230,230,250,.45)',
      2,
    );
    // ступени
    for (let i = 0; i < 4; i++)
      draw(
        c,
        `M${120 - i * 28} ${724 + i * 36}H${520 + i * 28}V${762 + i * 36}H${120 - i * 28}Z`,
        ['#7f78b4', '#6a62a0', '#57508a', '#453f72'][i],
        '#17120f',
        3.6,
      );
    // рассказчик с фонарём
    glow(c, 450, 566, 250, '255,226,110', 0.7);
    at(c, 296, 560, 0, 1.18, () => {
      const ink = '#17120f';
      draw(
        c,
        'M-84 190C-96 60 -84 -30 -40 -96C-20 -126 34 -126 54 -92C92 -30 100 70 92 190L66 172L44 192L20 172L-4 192L-30 172L-54 192Z',
        '#4a3f8a',
        ink,
        5,
      );
      draw(c, 'M-44 -70C-40 -108 48 -108 52 -68C54 -26 28 -4 4 -4C-22 -4 -44 -28 -44 -70Z', '#120e20');
      draw(c, 'M-32 -56C-34 -92 40 -92 40 -56C42 -36 34 -30 32 -18C18 2 -10 2 -24 -18C-26 -30 -32 -36 -32 -56Z', '#cfd99a', ink, 4);
      draw(c, 'M-24 -56C-20 -70 -4 -68 -4 -54C-8 -44 -20 -44 -24 -56ZM12 -54C12 -68 30 -70 34 -56C30 -44 16 -44 12 -54Z', ink);
      disc(c, -13, -55, 4, '#ffcf3a');
      disc(c, 23, -55, 4, '#ffcf3a');
      draw(c, 'M3 -44L-2 -34H9Z', ink);
      draw(c, 'M-20 -24C-6 -14 16 -14 28 -26L24 -14C14 -4 -8 -4 -16 -14Z', '#fff6da', ink, 3);
      draw(c, 'M-10 -20V-9M0 -18V-6M10 -18V-7M18 -21V-11', null, ink, 2.4);
      draw(c, 'M-30 -44L-22 -36M36 -44L30 -36M-6 -78H14', null, '#7a8a50', 2.6);
      // рука с фонарём
      draw(c, 'M60 -40C92 -34 112 -44 128 -62L142 -46C124 -14 96 0 66 0Z', '#4a3f8a', ink, 4.6);
      draw(c, 'M128 -62L142 -78L148 -70L156 -72L154 -58L142 -46Z', '#cfd99a', ink, 3.4);
      draw(c, 'M128 -58C130 -88 170 -88 172 -58', null, ink, 4);
      draw(c, 'M126 -52H174L166 -40H134ZM130 22H170L176 34H124Z', '#8a5a1e', ink, 3.6);
      rect(c, 132, -40, 36, 62, '#ffe98a');
      draw(c, 'M150 -30C164 -12 158 8 150 12C142 8 136 -12 150 -30Z', '#ff9a2a');
      draw(c, 'M132 -40V22M168 -40V22M150 -40V22', null, ink, 3);
      // другая рука зовёт
      draw(c, 'M-66 -20C-100 0 -112 26 -108 54L-88 56C-88 34 -76 20 -54 10Z', '#4a3f8a', ink, 4.6);
      draw(c, 'M-110 52L-118 78L-110 78L-108 90L-100 78L-94 88L-90 74L-86 56Z', '#cfd99a', ink, 3.4);
    });
    // крысы читают
    for (const [x, y, s] of [
      [118, 842, 1],
      [548, 838, -1],
    ] as const)
      // prettier-ignore
      at(c, x, y, 0, 1, () => {
        c.scale(s, 1);
        draw(c, 'M-34 6C-36 -22 -10 -30 8 -20C20 -30 32 -24 32 -14L44 -4C36 6 10 8 -34 6Z', '#8a80a8', '#17120f', 3.4);
        draw(c, 'M-34 4C-60 6 -58 -20 -74 -14', null, '#17120f', 4);
        disc(c, 28, -12, 2.8, '#ffcf3a');
      });
    // красный ярлык
    at(c, 520, 256, 0.08, 1, () => {
      draw(c, 'M-104 -24H96L112 0L96 24H-104Z', '#c8361f', '#17120f', 4);
      c.fillStyle = '#fff6da';
      c.textAlign = 'center';
      font(c, 27, WOOD);
      c.fillText('ВСЁ ВЫДУМАНО', -2, 10, 184);
    });
    texture(c, 640, 860, 'halftone', 0.09, 'source-over', 1.5);
  });
  card(c, item, w / 2, 950, 520, { h: 74 });
};

export const crossword: Painter = (c, w, h, item, r) => {
  // утренняя газета на столе
  rect(c, 0, 0, w, h, linear(c, 0, 0, w, h, [0, '#4d3a2a'], [1, '#2a1d13']));
  texture(c, w, h, 'fibre', 0.8);
  const ink = '#1d1a17';
  shadowed(c, 16, 8, 'rgba(0,0,0,.6)', () => draw(c, ragged(r, 26, 24, w - 52, 836, 1.6, 1.6, 10), '#e4dcc4'));
  c.save();
  c.beginPath();
  c.rect(28, 26, w - 56, 832);
  c.clip();
  texture(c, w, h, 'grain', 0.5);
  foxing(c, r, w, h, 7);
  // просвечивает оборот и соседние колонки
  for (let y = 40; y < 850; y += 13) {
    rect(c, 30, y, r.float(8, 20), 4, 'rgba(40,34,30,.4)');
    rect(c, w - 48, y, 30, 4, 'rgba(40,34,30,.4)');
  }
  line(c, 58, 40, 58, 850, ink, 1.2);
  line(c, w - 56, 40, w - 56, 850, ink, 1.2);
  c.fillStyle = ink;
  c.textAlign = 'center';
  font(c, 46, SERIF, 700);
  c.fillText('КРОССВОРД', w / 2, 82);
  rect(c, 76, 96, w - 152, 3, ink);
  rect(c, 76, 102, w - 152, 1.2, ink);
  // сетка: слова настоящие, расстановка наша
  const N = 13,
    q = 43,
    gx = (w - N * q) / 2,
    gy = 116,
    cells = new Map<string, string>(),
    put = (word: string, x: number, y: number, down: boolean) =>
      [...word].forEach((ch, i) => cells.set(`${x + (down ? 0 : i)},${y + (down ? i : 0)}`, ch));
  put('OVERLORD', 2, 6, false);
  put('MULBERRY', 6, 4, true);
  put('NEPTUNE', 4, 0, true);
  put('UTAH', 0, 8, false);
  put('OMAHA', 2, 6, true);
  rect(c, gx - 3, gy - 3, N * q + 6, N * q + 6, ink);
  // симметричный узор чёрных клеток, слова его перебивают; нумерация по правилам
  const walls = new Set(['1,6', '10,6', '4,8', '6,3', '6,12', '4,7', '2,5', '2,11']),
    black = (x: number, y: number) =>
      x < 0 ||
      y < 0 ||
      x >= N ||
      y >= N ||
      (!cells.has(`${x},${y}`) &&
        (walls.has(`${x},${y}`) ||
          (x % 2 === 1 && y % 2 === 1) ||
          (x * 7 + y * 3) % 11 === 0 ||
          ((N - 1 - x) * 7 + (N - 1 - y) * 3) % 11 === 0)),
    numbers = new Map<string, number>();
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const key = `${x},${y}`,
        ch = cells.get(key),
        dark = black(x, y);
      rect(c, gx + x * q + 1, gy + y * q + 1, q - 2, q - 2, dark ? ink : '#f2ecda');
      if (!dark && ((black(x - 1, y) && !black(x + 1, y)) || (black(x, y - 1) && !black(x, y + 1)))) {
        numbers.set(key, numbers.size + 1);
        font(c, 12, SERIF, 700);
        c.textAlign = 'left';
        c.fillStyle = ink;
        c.fillText(String(numbers.size), gx + x * q + 4, gy + y * q + 13);
      }
      if (ch) {
        at(c, gx + x * q + q / 2 + r.float(-1.5, 1.5), gy + y * q + q * 0.82, r.float(-0.08, 0.08), 1, () => {
          c.textAlign = 'center';
          font(c, 35, MONO);
          c.fillStyle = c.strokeStyle = 'rgba(48,52,66,.92)';
          c.lineWidth = 0.9;
          c.fillText(ch, 0, 0);
          c.strokeText(ch, 0, 0);
        });
      }
    }
  // два слова обвела чужая рука
  c.lineCap = 'round';
  const loop = (x: number, y: number, lw: number, lh: number) => {
    const X = gx + x * q,
      Y = gy + y * q,
      W = lw * q,
      H = lh * q;
    draw(
      c,
      `M${X + W * 0.4} ${Y - 9}C${X - 40} ${Y - 14} ${X - 36} ${Y + H + 12} ${X + W * 0.5} ${Y + H + 9}C${X + W + 44} ${Y + H + 10} ${X + W + 40} ${Y - 12} ${X + W * 0.28} ${Y - 5}`,
      null,
      'rgba(196,34,24,.88)',
      5,
    );
  };
  loop(2, 6, 8, 1);
  loop(0, 8, 4, 1);
  at(c, gx + N * q - 74, gy + 3.1 * q, -0.1, 1, () => {
    c.fillStyle = 'rgba(196,34,24,.92)';
    font(c, 50, HAND);
    c.textAlign = 'center';
    c.fillText('откуда?!', 0, 0);
  });
  // определения мелким набором
  const no = (key: string) => numbers.get(key) ?? 1;
  const clue = [
    'По горизонтали:',
    `${no('0,8')}. Один из штатов`,
    `${no('2,6')}. Большая шишка`,
    'По вертикали:',
    `${no('4,0')}. Держит трезубец`,
    `${no('6,4')}. Куст из детской песни`,
  ];
  clue.forEach((t, i) => {
    const col = i < 3 ? 0 : 1,
      x = 80 + col * 292,
      y = 722 + (i % 3) * 32;
    c.textAlign = 'left';
    c.fillStyle = ink;
    fit(c, t, 270, i % 3 ? 24 : 25, SERIF, i % 3 ? 400 : 700);
    c.fillText(t, x, y);
  });
  line(c, 360, 700, 360, 800, ink, 1.2);
  rule3(c, w, ink);
  crease(c, 28, 440, w - 28, 444, 0.34);
  vignette(c, w, 900, '70,46,20', 0.3);
  c.restore();
  // карандаш со следами зубов
  at(c, 556, 846, -0.2, 1, () => {
    shadowed(c, 8, 6, 'rgba(0,0,0,.55)', () => rect(c, -160, -10, 260, 20, '#d8a62e'));
    rect(c, -160, -10, 260, 20, linear(c, 0, -10, 0, 10, [0, '#f4d060'], [0.4, '#d8a62e'], [1, '#8a6012']));
    draw(c, 'M100 -10L138 0L100 10Z', '#ecd2a0');
    draw(c, 'M126 -3.2L138 0L126 3.2Z', '#26221e');
    rect(c, -178, -10, 20, 20, '#c9ced4');
    draw(c, 'M-178 -10H-196C-204 -10 -204 10 -196 10H-178Z', '#d88a80');
  });
  card(c, item, w / 2 - 20, 944, 540, { h: 76, mono: true, rot: 0.008 });
};
const rule3 = (c: Ctx, w: number, ink: string) => {
  rect(c, 76, 820, w - 152, 1.2, ink);
  rect(c, 76, 824, w - 152, 3, ink);
};
