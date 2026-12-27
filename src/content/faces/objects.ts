// Вещи, которые не признали искусством: «Фонтан», «Птица», фреска на стройке, стена насмешек.
import type { Rng } from '../../core/rng.ts';
import type { Ctx } from '../../types.ts';
import type { Painter } from './tools.ts';
import {
  at,
  brass,
  card,
  crease,
  disc,
  draw,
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
  shadowed,
  TAU,
  texture,
  vignette,
  WOOD,
} from './tools.ts';
import { scan } from './scans.ts';

export const fountain: Painter = (c, w, h, item, r) => {
  rect(c, 0, 0, w, h, linear(c, 0, 0, w, h, [0, '#3c3a36'], [1, '#1f1d1a']));
  texture(c, w, h, 'weave', 0.4);
  // выцветшая фотография с зубчатым краем
  const px = 58,
    py = 40,
    pw = w - 116,
    ph = 790;
  shadowed(c, 18, 9, 'rgba(0,0,0,.65)', () => draw(c, ragged(r, px, py, pw, ph, 1.6, 1.6, 7), '#efe4c9'));
  c.save();
  c.beginPath();
  c.rect(px + 22, py + 22, pw - 44, ph - 44);
  c.clip();
  rect(c, 0, 0, w, h, linear(c, 0, 60, 0, 800, [0, '#4a3f30'], [0.6, '#7a6a51'], [0.62, '#3a3024'], [1, '#241d15']));
  // задник: размытые тени чужих картин
  for (const [x, y, q, k] of [
    [110, 90, 150, 200],
    [470, 76, 160, 250],
    [300, 60, 110, 120],
  ] as const) {
    // prettier-ignore
    rect(c, x, y, q, k, 'rgba(30,22,14,.35)');
    rect(c, x + 14, y + 14, q - 28, k - 28, 'rgba(190,166,124,.16)');
  }
  glow(c, 330, 330, 360, '236,214,170', 0.5);
  // подставка
  const box = linear(c, 130, 0, 590, 0, [0, '#c9b58e'], [0.5, '#a08a65'], [1, '#594a34']);
  draw(c, 'M150 604L570 604L602 640L118 640Z', '#d8c6a0');
  rect(c, 118, 640, 484, 190, box);
  rect(c, 118, 640, 484, 8, 'rgba(40,28,14,.35)');
  glow(c, 370, 616, 230, '20,12,4', 0.7, 26);
  // писсуар на спине: чаша, борт, выпуск
  const china = linear(c, 190, 260, 560, 620, [0, '#fffaf0'], [0.4, '#eadfca'], [0.75, '#b5a58a'], [1, '#75664e']);
  draw(
    c,
    'M360 214C402 214 420 250 446 288C500 340 566 420 566 506C566 578 500 616 360 616C220 616 154 578 154 506C154 420 220 340 274 288C300 250 318 214 360 214Z',
    china,
    'rgba(50,36,20,.5)',
    2,
  );
  draw(
    c,
    'M360 262C392 262 404 296 428 324C472 368 518 424 518 486C518 540 456 566 360 566C264 566 202 540 202 486C202 424 248 368 292 324C316 296 328 262 360 262Z',
    linear(c, 220, 300, 520, 580, [0, '#6e5f48'], [0.45, '#a8987c'], [1, '#efe5d1']),
    'rgba(60,44,24,.6)',
    2,
  );
  draw(
    c,
    'M360 300C384 300 394 326 414 350C450 390 480 432 480 478C480 518 430 536 360 536C290 536 240 518 240 478C240 432 270 390 306 350C326 326 336 300 360 300Z',
    radial(c, 340, 420, 20, 180, [0, '#5b4d38'], [1, 'rgba(110,95,72,.2)']),
  );
  for (const [dx, dy] of [[0, 0], [-17, 11], [17, 11], [-34, 24], [0, 24], [34, 24], [-17, 37], [17, 37]] as const) disc(c, 360 + dx, 452 + dy, 5.4, '#1c140b', 'rgba(255,248,230,.5)', 1.2); // prettier-ignore
  draw(c, 'M330 236C330 214 390 214 390 236L384 262H336Z', '#d9cbb0', 'rgba(50,36,20,.6)', 2);
  disc(c, 360, 230, 17, '#2a1f13', null, 0, 9);
  for (const s of [-1, 1])
    draw(c, `M${360 + s * 200} 500C${360 + s * 222} 496 ${360 + s * 224} 534 ${360 + s * 200} 540Z`, '#8f7f63', 'rgba(50,36,20,.6)', 2);
  draw(c, 'M190 440C214 372 262 334 292 296', null, 'rgba(255,255,255,.9)', 9);
  draw(c, 'M182 520C190 566 250 594 330 600', null, 'rgba(255,255,255,.45)', 6);
  at(c, 232, 590, 0.06, 1, () => {
    c.fillStyle = '#17110b';
    c.textAlign = 'left';
    font(c, 40, WOOD);
    c.fillText('R. MUTT', 0, 0);
    font(c, 26, WOOD);
    c.fillText('1917', 150, 0);
  });
  // бирка выставкома на верёвке
  at(c, 520, 446, 0.18, 1, () => {
    draw(c, 'M0 -60C-14 -30 -10 -14 0 0', null, '#e8dcc0', 2.4);
    shadowed(c, 8, 5, 'rgba(0,0,0,.5)', () => draw(c, 'M-14 -2L0 -18L14 -2V118H-86V-2Z', '#e9dcb9'));
    disc(c, 0, -4, 4, '#4a3820');
    c.fillStyle = '#3a2a18';
    c.textAlign = 'center';
    font(c, 19, MONO);
    ['ВЗНОС', 'УПЛАЧЕН.', 'НЕ', 'ВЫСТАВЛЯТЬ'].forEach((t, i) => c.fillText(t, -36, 32 + i * 23, 92));
  });
  texture(c, w, h, 'grain', 0.8);
  rect(c, 0, 0, w, h, 'rgba(150,104,44,.16)');
  for (let i = 0; i < 14; i++) line(c, r.float(80, 640), r.float(60, 800), r.float(80, 640), r.float(60, 800), 'rgba(255,248,226,.09)', 1);
  vignette(c, w, 880, '24,14,4', 0.6);
  c.restore();
  // уголки фотоальбома
  for (const [x, y, a] of [[px, py, 0], [px + pw, py, 1], [px + pw, py + ph, 2], [px, py + ph, 3]] as const) at(c, x, y, (a * Math.PI) / 2, 1, () => draw(c, 'M-9 -9H52L-9 52Z', '#15130f', 'rgba(255,255,255,.12)', 1.4)); // prettier-ignore
  card(c, item, w / 2, 926, 560, { h: 84 });
};

export const bird: Painter = (c, w, h, item) => {
  rect(c, 0, 0, w, h, linear(c, 0, 0, w, h, [0, '#8d9a92'], [0.6, '#5d6b66'], [1, '#2c3634']));
  texture(c, w, h, 'grain', 0.4);
  // сноп света и пакгауз в глубине
  draw(c, 'M0 0H300L620 800H120Z', 'rgba(255,248,214,.16)');
  draw(c, 'M70 0H220L470 800H240Z', 'rgba(255,248,214,.14)');
  rect(c, 0, 770, w, 260, linear(c, 0, 770, 0, h, [0, '#4d453a'], [1, '#211b14']));
  // ящик, из которого вынули
  at(c, 118, 716, 0, 1, () => {
    rect(c, -96, -190, 178, 276, '#8b6840');
    for (let i = 0; i < 5; i++) rect(c, -96 + i * 36, -190, 3, 276, 'rgba(40,22,8,.6)');
    rect(c, -96, -190, 178, 24, '#a67f50');
    rect(c, -96, 62, 178, 24, '#a67f50');
    rect(c, -104, -204, 194, 20, '#1d140b');
    for (let i = 0; i < 15; i++)
      draw(c, `M${-94 + i * 13} -190q${(i % 3) * 9 - 9} -26 ${(i % 4) * 8 - 10} -${30 + (i % 5) * 8}`, null, '#d9b96c', 2.4);
    c.fillStyle = 'rgba(28,16,6,.85)';
    c.textAlign = 'center';
    font(c, 30, WOOD);
    c.fillText('НЕ КАНТОВАТЬ', -7, -86, 158);
    font(c, 24, WOOD);
    c.fillText('КУХОННАЯ', -7, -30, 150);
    c.fillText('УТВАРЬ?', -7, 0, 150);
  });
  texture(c, w, h, 'grain', 0.3);
  const bx = 392;
  glow(c, bx + 40, 858, 230, '0,0,0', 0.7, 30);
  // каменный цилиндр
  const stone = linear(c, bx - 92, 0, bx + 92, 0, [0, '#8d8474'], [0.25, '#e8dfcd'], [0.6, '#b7ab96'], [1, '#554c3f']);
  disc(c, bx, 846, 92, '#4a4236', null, 0, 20);
  rect(c, bx - 92, 700, 184, 146, stone);
  disc(c, bx, 846, 92, stone, null, 0, 20);
  disc(c, bx, 700, 92, '#d9cfbb', 'rgba(60,50,36,.4)', 1.4, 20);
  // птица: перо бронзы, раздутое посередине, срез наверху
  const body =
      'M384 694C378 674 374 664 380 650C388 634 384 622 378 604C338 470 338 300 372 164C384 116 400 74 420 44C428 66 434 90 438 116C458 300 440 480 402 606C396 624 394 636 400 650C406 664 404 676 400 694Z',
    metal = linear(
      c,
      340,
      0,
      456,
      0,
      [0, '#4a2705'],
      [0.12, '#c98a22'],
      [0.26, '#fff3bd'],
      [0.36, '#f2c14e'],
      [0.55, '#a5650f'],
      [0.72, '#5a2f06'],
      [0.88, '#e9b344'],
      [1, '#7a4a0c'],
    );
  shadowed(c, 26, 14, 'rgba(0,0,0,.5)', () => draw(c, body, metal));
  c.save();
  c.clip(new Path2D(body));
  rect(
    c,
    0,
    0,
    w,
    h,
    linear(
      c,
      0,
      40,
      0,
      694,
      [0, 'rgba(255,250,214,.65)'],
      [0.22, 'rgba(255,240,180,0)'],
      [0.7, 'rgba(80,36,0,0)'],
      [1, 'rgba(60,26,0,.55)'],
    ),
  );
  draw(c, 'M398 110C362 250 356 420 386 580', null, 'rgba(255,255,244,.85)', 5);
  draw(c, 'M430 130C444 300 432 440 402 580', null, 'rgba(255,214,120,.55)', 3);
  c.restore();
  glow(c, 404, 150, 120, '255,244,196', 0.35);
  disc(c, bx, 694, 16, '#5a2f06', null, 0, 4);
  // таможенная бирка
  at(c, 556, 372, 0.07, 1, () => {
    draw(c, 'M-26 -84C-80 -110 -110 -40 -132 -20', null, '#d9c9a4', 2.6);
    shadowed(c, 12, 7, 'rgba(0,0,0,.55)', () => draw(c, 'M-104 -66L-84 -88H124V204H-104Z', '#ecd9a6'));
    disc(c, -26, -72, 6, '#5a4526', '#a5562c', 3);
    c.strokeStyle = 'rgba(122,36,23,.7)';
    c.lineWidth = 2;
    c.strokeRect(-92, -48, 204, 240);
    c.fillStyle = '#7a2417';
    c.textAlign = 'center';
    font(c, 34, WOOD);
    c.fillText('ТАМОЖНЯ', 10, -10);
    c.textAlign = 'left';
    c.fillStyle = '#2c2116';
    font(c, 20, MONO);
    ['предмет: металл', 'форма: длинная', 'перья: 0', 'клюв: нет', 'пошлина: 40%'].forEach((t, i) => c.fillText(t, -82, 28 + i * 31, 184));
    line(c, -92, 164, 112, 164, 'rgba(122,36,23,.5)', 1.4);
  });
  vignette(c, w, h, '6,8,6', 0.45);
  brass(c, item, w / 2, 946, 560);
};

export const crossroads: Painter = (c, w, h, item, r) => {
  rect(c, 0, 0, w, h, '#c9b99a');
  texture(c, w, h, 'grain', 0.6);
  const H = 842;
  c.save();
  c.beginPath();
  c.rect(20, 20, w - 40, H - 20);
  c.clip();
  rect(c, 0, 0, w, h, linear(c, 0, 0, 0, H, [0, '#2b3f52'], [0.5, '#5b4436'], [1, '#7a3a24']));
  // толпы по бокам: одинаковые головы, разные кепки
  for (const s of [-1, 1])
    for (let row = 0; row < 6; row++)
      for (let i = 0; i < 5; i++) {
        const x = w / 2 + s * (178 + i * 44 + (row % 2) * 20),
          y = 250 + row * 82,
          skin = r.pick(['#b9774a', '#8f5534', '#d39a68', '#a8653c']),
          coat = r.pick(s < 0 ? ['#35506a', '#4b6a7c', '#2c3e52'] : ['#a83c24', '#c4672f', '#7a2c1c']);
        draw(
          c,
          `M${x - 28} ${y + 70}C${x - 28} ${y + 22} ${x - 16} ${y + 18} ${x} ${y + 18}C${x + 16} ${y + 18} ${x + 28} ${y + 22} ${x + 28} ${y + 70}Z`,
          coat,
          'rgba(24,14,8,.4)',
          1.6,
        );
        disc(c, x, y, 16, skin, 'rgba(24,14,8,.45)', 1.6, 20);
        draw(
          c,
          `M${x - 17} ${y - 5}C${x - 17} ${y - 27} ${x + 17} ${y - 27} ${x + 17} ${y - 5}L${x + s * -24} ${y - 3}Z`,
          r.pick(['#3a2c22', '#6a5a3c', '#241c18']),
        );
        draw(c, `M${x - 7} ${y + 1}h4M${x + 4} ${y + 1}h4M${x - 5} ${y + 10}h10`, null, 'rgba(24,14,8,.7)', 2);
      }
  // машина за спиной
  const steel = linear(c, 0, 80, 0, 760, [0, '#a9b0a8'], [0.5, '#5f6a68'], [1, '#2d3534']);
  rect(c, 236, 20, 248, 560, steel);
  rect(c, 20, 20, w - 40, 196, steel);
  for (let i = 0; i < 6; i++) {
    rect(c, 20 + i * 116, 20, 4, 196, '#2d3534');
    for (const y of [36, 196]) for (let k = 0; k < 5; k++) disc(c, 40 + i * 116 + k * 21, y, 4, '#d5dbd3', '#2d3534', 1.4);
  }
  rect(c, 20, 212, w - 40, 8, '#1c2220');
  for (let i = 0; i < 3; i++) {
    disc(c, 78 + i * 56, 118, 23, '#e9dfc4', '#1c2220', 4);
    line(c, 78 + i * 56, 118, 78 + i * 56 + 14 * Math.cos(i * 2 + 4), 118 - 12, '#b3261b', 3);
  }
  for (const [x, y, q] of [
    [262, 110, 46],
    [458, 110, 46],
    [250, 560, 64],
    [470, 560, 64],
  ] as const) {
    // prettier-ignore
    for (let i = 0; i < 12; i++) at(c, x, y, (i * TAU) / 12, 1, () => rect(c, -q * 0.14, -q * 1.2, q * 0.28, q * 0.3, '#39423f'));
    disc(c, x, y, q, '#7f8a84', '#222a28', 4);
    disc(c, x, y, q * 0.62, '#4b5551', '#222a28', 3);
    disc(c, x, y, q * 0.2, '#d8b45c', '#222a28', 3);
  }
  for (const x of [320, 360, 400])
    rect(c, x - 7, 20, 14, 190, linear(c, x - 7, 0, x + 7, 0, [0, '#59635e'], [0.4, '#dfe5dd'], [1, '#3a4340']));
  // два эллипса крест-накрест: микробы и звёзды
  for (const s of [-1, 1])
    at(c, 360, 402, s * 0.62, 1, () => {
      const g = s < 0 ? radial(c, 0, 0, 20, 330, [0, '#2a5a6e'], [1, '#0f2238']) : radial(c, 0, 0, 20, 330, [0, '#d59a4a'], [1, '#6a2c1a']);
      c.globalAlpha = 0.93;
      disc(c, 0, 0, 356, g, '#e9d9ae', 5, 72);
      c.globalAlpha = 1;
      for (let i = 0; i < 46; i++) {
        const x = r.float(-320, 320),
          y = r.float(-1, 1) * 58 * Math.sqrt(1 - (x / 350) ** 2),
          q = r.float(3, 10);
        if (s < 0) {
          if (i % 9) disc(c, x, y, q * 0.34, '#fdf0c0');
          else disc(c, x, y, q, '#f3cf7a', 'rgba(255,240,200,.6)', 1.6);
          if (!(i % 15)) disc(c, x, y, q * 2.1, null, 'rgba(255,240,200,.8)', 2, q * 0.6, 0.4);
        } else {
          disc(c, x, y, q + 2, r.pick(['#8fae4a', '#c43c2c', '#e8c65a', '#5a7f86']), '#3a160c', 1.8, q * 0.7, r.float(0, 3));
          disc(c, x + 1, y, q * 0.3, '#3a160c');
        }
      }
    });
  // рабочий за рычагами
  at(c, 360, 420, 0, 1.12, () => {
    draw(c, 'M-94 250C-100 120 -92 48 -62 34L-20 22H20L62 34C92 48 100 120 94 250Z', '#c7a064', '#2c1a10', 4);
    draw(c, 'M-40 28L-30 118H30L40 28L24 24L20 76H-20L-24 24Z', '#5d7488', '#2c1a10', 3);
    rect(c, -58, 116, 116, 140, '#5d7488');
    draw(c, 'M-58 116H58V256H-58ZM-24 130H24V164H-24Z', null, '#2c1a10', 3);
    draw(c, 'M-20 26C-20 6 -22 2 -24 -10H24C22 2 20 6 20 26C10 38 -10 38 -20 26Z', '#a8653c', '#2c1a10', 3);
    draw(c, 'M-36 -42C-38 -84 38 -84 36 -42C36 -6 22 12 0 12C-22 12 -36 -6 -36 -42Z', '#b9774a', '#2c1a10', 3.4);
    draw(c, 'M-38 -44C-46 -98 46 -98 38 -44C24 -66 -24 -66 -38 -44Z', '#d9b25a', '#2c1a10', 3.4);
    draw(c, 'M-26 -34C-20 -38 -14 -38 -8 -34M8 -34C14 -38 20 -38 26 -34M0 -30L-5 -14H4M-10 -4H10', null, '#2c1a10', 3.4);
    for (const x of [-16, 16]) disc(c, x, -27, 3.4, '#2c1a10');
    // руки в рукавицах на рычагах
    for (const s of [-1, 1]) {
      draw(
        c,
        `M${s * 74} 46C${s * 112} 74 ${s * 124} 104 ${s * 128} 140L${s * 100} 150C${s * 96} 122 ${s * 84} 108 ${s * 62} 96Z`,
        '#c7a064',
        '#2c1a10',
        3.4,
      );
      rect(c, s * 122 - 7, 104, 14, 152, '#2c3432');
      disc(c, s * 122, 104, 17, '#c43c2c', '#2c1a10', 3.4);
      draw(
        c,
        `M${s * 92} 140C${s * 92} 122 ${s * 146} 118 ${s * 146} 140C${s * 146} 164 ${s * 96} 166 ${s * 92} 140Z`,
        '#8f5534',
        '#2c1a10',
        3.4,
      );
    }
  });
  // пульт
  draw(c, 'M176 700H544L586 842H134Z', '#4a5450', '#1c2220', 4);
  for (let i = 0; i < 6; i++) {
    disc(c, 216 + i * 58, 738, 19, '#e9dfc4', '#1c2220', 3.4);
    line(c, 216 + i * 58, 738, 216 + i * 58 + Math.cos(i * 1.4 + 3.4) * 13, 738 - Math.abs(Math.sin(i * 1.4 + 3.4)) * 13, '#b3261b', 3);
    disc(c, 206 + i * 62, 788, 8, i % 2 ? '#c43c2c' : '#e8c65a', '#1c2220', 2.4);
  }
  // стенная роспись: швы дневных норм, сухая известь
  for (const q of [230, 446, 650]) crease(c, 0, q, w, q + 6, 0.3);
  texture(c, w, h, 'grain', 0.7);
  texture(c, w, h, 'wear', 0.1);
  // угол завешен холстом: работы остановлены
  shadowed(c, 24, -6, 'rgba(0,0,0,.65)', () =>
    draw(c, 'M760 -20H372C402 60 398 110 442 168C470 210 470 262 520 306C560 346 566 414 612 452C656 492 700 540 760 548Z', '#d9ccae'),
  );
  for (const d of [
    'M420 20C440 110 520 190 540 280',
    'M480 20C500 130 590 230 624 420',
    'M560 20C570 130 650 260 700 480',
    'M640 20C650 110 690 210 720 330',
  ]) {
    draw(c, d, null, 'rgba(96,74,44,.4)', 9);
    draw(c, d, null, 'rgba(255,250,232,.55)', 4);
  }
  c.restore();
  // верёвка и гвозди
  draw(c, 'M368 22C460 40 590 36 702 24', null, '#7a6238', 5);
  for (const x of [372, 540, 696]) disc(c, x, 25, 7, '#3a3a38', '#a9a9a2', 1.6);
  // ведро извести у стены
  at(c, 92, 896, 0, 1, () => {
    draw(c, 'M-40 -52C-30 -104 30 -104 40 -52', null, '#5a5f5c', 4);
    draw(c, 'M-44 -54H44L34 52H-34Z', linear(c, -44, 0, 44, 0, [0, '#59605d'], [0.35, '#cfd5d0'], [1, '#444b48']));
    disc(c, 0, -54, 44, '#f3eee0', '#444b48', 3, 10);
    draw(c, 'M30 -50C34 -20 26 -6 30 10C22 6 20 -20 18 -46Z', '#f3eee0');
  });
  card(c, item, w / 2 + 62, 926, 500, { mono: true, h: 86 });
  vignette(c, w, h, '30,16,4', 0.3);
};

/** Маленькая сочинённая картина авангардиста. */
function avant(c: Ctx, kind: number, x: number, y: number, w: number, h: number, rot: number): void {
  at(c, x, y, rot, 1, () => {
    shadowed(c, 12, 8, 'rgba(20,14,6,.55)', () => rect(c, -w / 2, -h / 2, w, h, '#d8cba8'));
    c.save();
    c.beginPath();
    c.rect(-w / 2, -h / 2, w, h);
    c.clip();
    c.scale(w / 100, h / 100);
    if (kind === 0) {
      // лицо из плоскостей
      rect(c, -50, -50, 100, 100, '#d9802e');
      draw(c, 'M-30 50L-34 -20L-6 -44L26 -30L34 12L16 50Z', '#e9c46a');
      draw(c, 'M-6 -44L26 -30L34 12L4 6Z', '#2a7f86');
      draw(c, 'M-34 -20L-6 -10L-10 20L-32 16Z', '#b5321f');
      draw(c, 'M-26 -14H-10V-4H-26ZM8 -18H24V-6H8Z', '#f7efdb', '#1b1410', 2);
      disc(c, -18, -9, 3, '#1b1410');
      disc(c, 16, -12, 3, '#1b1410');
      draw(c, 'M-4 -10L-10 16L4 18M-16 32L14 28', null, '#1b1410', 3);
    } else if (kind === 1) {
      rect(c, -50, -50, 100, 100, '#efe4c8');
      disc(c, -10, -8, 26, null, '#1b1410', 5);
      disc(c, -10, -8, 15, '#d23a2a');
      disc(c, 24, 20, 13, '#2a4f86');
      draw(c, 'M-48 40L46 -36M-40 -40L8 46', null, '#1b1410', 2.6);
      draw(c, 'M14 -44L44 -20L20 -8Z', '#e8b62e');
      for (let i = 0; i < 6; i++) line(c, -44 + i * 6, 26, -34 + i * 6, 46, '#1b1410', 1.4);
    } else if (kind === 2) {
      // город заваливается
      rect(c, -50, -50, 100, 100, '#2b2f5c');
      disc(c, 26, -30, 12, '#f2d24a');
      draw(c, 'M-50 50L-40 -20L-22 -26L-18 50ZM-16 50L-14 -34L6 -26L4 50ZM8 50L16 -8L34 -16L50 50Z', '#c8452f', '#120d1c', 2.4);
      for (const [q, k] of [[-34, -8], [-30, 12], [-8, -14], [-4, 8], [20, 4], [26, 22]] as const) rect(c, q, k, 6, 9, '#f2d24a'); // prettier-ignore
    } else if (kind === 3) {
      // деревянная голова
      rect(c, -50, -50, 100, 100, '#6d7f4a');
      draw(c, 'M-20 50L-14 24C-34 10 -30 -40 0 -42C30 -40 34 10 14 24L20 50Z', '#a5622e', '#2a160a', 3);
      draw(c, 'M-18 -12L-4 -8M18 -12L4 -8M0 -8L-6 10H6M-8 18H8', null, '#2a160a', 4);
    } else {
      rect(c, -50, -50, 100, 100, '#c94f7c');
      draw(c, 'M-50 20C-20 -10 10 30 50 0V50H-50Z', '#3c8f6a');
      draw(c, 'M-20 36C-24 -4 -10 -14 -6 -34C2 -20 2 0 20 4C30 8 24 34 16 36Z', '#f2d24a', '#1b1410', 2.6);
      disc(c, -30, -28, 9, '#f7efdb');
    }
    c.restore();
  });
}
/** Злая надпись углём: росчерк, который нельзя прочитать. */
function scrawl(c: Ctx, r: Rng, x: number, y: number, w: number, size: number, rot: number, ink: string): void {
  at(c, x, y, rot, 1, () => {
    c.lineCap = c.lineJoin = 'round';
    let px = 0,
      d = 'M0 0';
    while (px < w) {
      const s = r.float(size * 0.3, size * 0.62);
      d += r.chance(0.18)
        ? `m${s * 0.8} ${r.float(-3, 3)}`
        : `c${s * 0.2} ${-size * r.float(0.5, 1.3)} ${s * 0.6} ${-size * r.float(0.2, 1)} ${s * 0.5} 0s${s * 0.4} ${size * r.float(0, 0.3)} ${s * 0.5} ${r.float(-size * 0.12, size * 0.12)}`;
      px += s;
    }
    draw(c, d, null, ink, size * 0.13);
    if (r.chance(0.6)) draw(c, `M-4 ${size * 0.4}Q${w * 0.5} ${size * 0.2} ${w + 10} ${size * 0.42}`, null, ink, size * 0.1);
  });
}
export const mockery: Painter = (c, w, h, item, r) => {
  // мешковина и побелка
  rect(c, 0, 0, w, h, '#cfc3a6');
  texture(c, w, h, 'weave', 0.55, 'source-over', 1.6);
  texture(c, w, h, 'grain', 0.4);
  foxing(c, r, w, h, 10, '110,84,50');
  for (const [x, y, q] of [[196, 0, 0.2], [532, 0, -0.1], [360, 0, 0.05]] as const) glow(c, x, y + 120, 260, '255,246,214', 0.34 + q); // prettier-ignore
  scrawl(c, r, 40, 72, 390, 44, -0.03, '#8f1f16');
  scrawl(c, r, 486, 104, 190, 34, 0.06, '#241c18');
  // холсты висят тесно и косо, верёвки наружу
  const hang = (x: number, y: number, q: number, rot: number) => {
    line(c, x - q * 0.3, y, x + rot * 60, y - 78, '#6a5a40', 2);
    line(c, x + q * 0.3, y, x + rot * 60, y - 78, '#6a5a40', 2);
    disc(c, x + rot * 60, y - 78, 4, '#2b2622');
  };
  hang(536, 190, 150, 0.4);
  avant(c, 0, 556, 262, 196, 236, 0.09);
  hang(556, 440, 150, -0.3);
  avant(c, 2, 568, 540, 190, 214, -0.07);
  avant(c, 1, 106, 646, 178, 178, -0.1);
  avant(c, 3, 316, 706, 150, 192, 0.07);
  avant(c, 4, 506, 748, 170, 136, 0.05);
  hang(236, 128, 200, -0.2);
  at(c, 234, 330, -0.045, 1, () => {
    shadowed(c, 18, 11, 'rgba(20,14,6,.6)', () => rect(c, -166, -238, 332, 496, '#3a2c1c'));
    scan(c, 'bluehorses', -158, -230, 316, 480);
    c.strokeStyle = 'rgba(255,240,200,.25)';
    c.lineWidth = 2;
    c.strokeRect(-158, -230, 316, 480);
  });
  scrawl(c, r, 34, 818, 230, 36, -0.05, '#241c18');
  scrawl(c, r, 418, 410, 60, 26, -0.5, '#8f1f16');
  scrawl(c, r, 446, 872, 210, 38, 0.02, '#8f1f16');
  // ценники булавками: «заплачено из ваших»
  for (const [x, y, a] of [
    [424, 616, -0.12],
    [634, 402, 0.1],
    [212, 768, 0.05],
  ] as const)
    // prettier-ignore
    at(c, x, y, a, 1, () => {
      shadowed(c, 4, 3, 'rgba(0,0,0,.4)', () => rect(c, -42, -20, 84, 40, '#f3ead3'));
      disc(c, 0, -14, 3.4, '#b3261b');
      c.fillStyle = '#2a211a';
      c.textAlign = 'center';
      font(c, 24, HAND);
      c.fillText('позор', 0, 12);
    });
  vignette(c, w, h, '40,26,10', 0.45);
  card(c, item, w / 2, 950, 580, { h: 78, mono: true });
};
