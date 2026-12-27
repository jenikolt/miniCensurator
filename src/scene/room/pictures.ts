// Картины, плакаты и стенды кабинета: рисунки для атласа.
import type { Draw } from './atlas.ts';

type Ctx = CanvasRenderingContext2D;
export const text = (c: Ctx, t: string, x: number, y: number, font: string, color?: string, max?: number) => {
  if (color) c.fillStyle = color;
  c.font = font;
  c.textAlign = 'center';
  c.fillText(t, x, y, max);
};
const oval = (c: Ctx, x: number, y: number, rx: number, ry: number, color: string, rot = 0) => {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, 7);
  c.fill();
};
const poly = (c: Ctx, color: string, ...p: number[]) => {
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i]!, p[i + 1]!);
  c.fill();
};
/** Повторяемый «случай» для рисунков обстановки. */
const noise = (i: number) => {
  const s = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};
/** Бумажная заплата на полосках клея. */
function patch(c: Ctx, x: number, y: number, w: number, h: number, rot: number, lines: string[], size: number) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.fillStyle = 'rgba(30,15,5,.35)';
  c.fillRect(-w / 2 + 5, -h / 2 + 7, w, h);
  c.fillStyle = '#efe6cd';
  c.fillRect(-w / 2, -h / 2, w, h);
  c.fillStyle = 'rgba(206,180,110,.85)';
  for (const [a, b] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    c.save();
    c.translate((a! * w) / 2, (b! * h) / 2);
    c.rotate((a! * b! * Math.PI) / 4);
    c.fillRect(-10, -26, 20, 52);
    c.restore();
  }
  lines.forEach((t, i) =>
    text(c, t, 0, (i - (lines.length - 1) / 2) * size * 1.25 + size * 0.35, `600 ${size}px Oswald`, '#8e1c18', w - 24),
  );
  c.restore();
}

export const leader: Draw = (c, w, h) => {
  const g = c.createRadialGradient(w / 2, 250, 40, w / 2, 280, 430);
  g.addColorStop(0, '#9a6842');
  g.addColorStop(1, '#1d0f0b');
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  oval(c, w / 2, 660, 270, 230, '#39404f');
  poly(c, '#2c323f', 60, 600, 180, 452, 214, 640, 60, 640);
  poly(c, '#2c323f', w - 60, 600, w - 180, 452, w - 214, 640, w - 60, 640);
  poly(c, '#e8e1d0', 200, 440, 312, 440, 256, 545);
  poly(c, '#7e1a1c', 246, 462, 266, 462, 274, 540, 256, 556, 238, 540);
  for (const s of [-1, 1]) {
    c.save();
    c.translate(w / 2 + s * 176, 494);
    c.rotate(s * 0.34);
    c.fillStyle = '#d6a43e';
    c.fillRect(-52, -14, 104, 26);
    for (let i = 0; i < 9; i++) c.fillRect(-52 + i * 12, 10, 7, 24);
    c.restore();
  }
  oval(c, w / 2, 400, 128, 74, '#cf8e6b');
  for (const s of [-1, 1]) oval(c, w / 2 + s * 122, 285, 20, 34, '#d08f6d');
  const f = c.createRadialGradient(220, 230, 20, w / 2, 280, 190);
  f.addColorStop(0, '#f2bf9d');
  f.addColorStop(1, '#d6946f');
  c.fillStyle = f;
  c.beginPath();
  c.ellipse(w / 2, 280, 122, 158, 0, 0, 7);
  c.fill();
  c.strokeStyle = '#b06f52';
  c.lineWidth = 5;
  c.beginPath();
  c.arc(w / 2, 330, 92, 0.5, 2.6);
  c.stroke();
  for (const s of [-1, 1]) oval(c, w / 2 + s * 80, 312, 26, 18, 'rgba(200,80,60,.28)');
  oval(c, w / 2, 295, 27, 36, '#d98b6c');
  oval(c, w / 2 - 8, 284, 9, 14, '#eab393');
  oval(c, w / 2 - 42, 340, 56, 19, '#2a1a14', -0.22);
  oval(c, w / 2 + 42, 340, 56, 19, '#2a1a14', 0.22);
  for (const s of [-1, 1]) {
    oval(c, w / 2 + s * 50, 238, 26, 15, '#b97a5c');
    oval(c, w / 2 + s * 50, 238, 22, 11, '#f4ead8'); // зрачки — отдельной деталью, они следят
    c.save();
    c.translate(w / 2 + s * 52, 206);
    c.rotate(s * -0.34);
    c.fillStyle = '#1b110d';
    c.fillRect(-38, -9, 76, 17);
    c.restore();
  }
  c.fillStyle = '#2a1a14';
  c.beginPath();
  c.ellipse(w / 2, 152, 114, 44, 0, Math.PI, 0);
  c.fill();
  for (let i = 0; i < 6; i++) {
    const x = 322 + (i % 3) * 38,
      y = 544 + Math.floor(i / 3) * 46;
    c.fillStyle = i % 2 ? '#8e1c18' : '#2d5a44';
    c.fillRect(x - 9, y - 30, 18, 18);
    oval(c, x, y, 14, 14, '#e0b04a');
    oval(c, x, y, 7, 7, '#a9771f');
  }
};

const poster =
  (bg: string, fg: string, lines: [string, number, number][], icon: Draw): Draw =>
  (c, w, h) => {
    c.save();
    c.scale(w / 384, h / 540);
    c.fillStyle = bg;
    c.fillRect(0, 0, 384, 540);
    c.strokeStyle = c.fillStyle = fg;
    c.lineWidth = 8;
    c.strokeRect(16, 16, 352, 508);
    icon(c, 384, 540);
    for (const [t, size, y] of lines) text(c, t, 192, y, `600 ${size}px Oswald`, fg, 312);
    c.restore();
  };
export const stop = poster('#b3231d', '#f6e7c4', [['НЕ ПУЩАТЬ!', 78, 500]], (c, w) => {
  oval(c, w / 2, 215, 135, 135, '#f6e7c4');
  c.fillStyle = '#b3231d';
  c.fillRect(w / 2 - 98, 188, 196, 54);
});
export const sparrow = poster(
  '#e9d9b0',
  '#8e1c18',
  [
    ['СЛОВО —', 66, 330],
    ['НЕ ВОРОБЕЙ:', 56, 400],
    ['ВЫЛЕТИТ — СТАТЬЯ', 46, 462],
  ],
  (c, w) => {
    oval(c, w / 2, 170, 82, 56, '#8e1c18', -0.2);
    oval(c, w / 2 + 76, 118, 36, 36, '#8e1c18');
    poly(c, '#8e1c18', w / 2 + 104, 106, w / 2 + 146, 118, w / 2 + 104, 132);
    poly(c, '#8e1c18', w / 2 - 60, 160, w / 2 - 140, 206, w / 2 - 128, 226, w / 2 - 40, 210);
    oval(c, w / 2 + 84, 112, 6, 6, '#e9d9b0');
    c.lineWidth = 11;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(62 + i * 52, 52);
      c.lineTo(62 + i * 52, 258);
      c.stroke();
    }
  },
);

/** «Отдых богини»: видно голову, пятки и яблоко, да и то с листком. */
export const venus: Draw = (c, w, h) => {
  c.save();
  c.scale(w / 800, h / 520);
  const g = c.createLinearGradient(0, 0, 0, 520);
  g.addColorStop(0, '#3c4a35');
  g.addColorStop(0.5, '#8a7440');
  g.addColorStop(1, '#3a2114');
  c.fillStyle = g;
  c.fillRect(0, 0, 800, 520);
  for (let i = 0; i < 46; i++)
    oval(
      c,
      470 + noise(i) * 330,
      noise(i + 60) * 170,
      34 + noise(i + 9) * 30,
      26,
      `rgba(${40 + noise(i) * 40},${66 + noise(i + 3) * 40},38,.75)`,
    );
  poly(c, '#6b1d22', 0, 0, 250, 0, 180, 120, 120, 300, 0, 380);
  poly(c, '#541419', 60, 0, 110, 0, 70, 180, 20, 340, 0, 340);
  poly(c, '#e9dfca', 60, 330, 740, 356, 790, 460, 700, 500, 90, 490, 30, 420);
  for (let i = 0; i < 9; i++) poly(c, 'rgba(150,130,100,.35)', 90 + i * 74, 350, 104 + i * 74, 350, 130 + i * 78, 490, 100 + i * 78, 490);
  oval(c, 170, 330, 120, 58, '#c9a24e', -0.12);
  // богиня
  oval(c, 420, 372, 290, 56, '#e7b592', 0.05);
  oval(c, 640, 366, 110, 34, '#dda680', 0.1);
  oval(c, 742, 372, 34, 19, '#e7b592', -0.7);
  oval(c, 722, 398, 32, 17, '#dda680', -0.4);
  oval(c, 226, 330, 40, 26, '#e0aa86', -0.6);
  oval(c, 178, 242, 74, 82, '#7a3a1c');
  oval(c, 120, 300, 40, 70, '#7a3a1c', 0.4);
  oval(c, 190, 258, 48, 60, '#efc19f');
  c.strokeStyle = '#5b2a16';
  c.lineWidth = 5;
  for (const s of [-1, 1]) {
    c.beginPath();
    c.arc(192 + s * 21, 252, 11, 0.2, 2.9);
    c.stroke();
  }
  oval(c, 193, 290, 12, 5, '#b3372e');
  oval(c, 192, 270, 6, 9, '#dda07b');
  // яблоко — тоже с листком
  oval(c, 560, 452, 28, 27, '#b3231d');
  oval(c, 560, 460, 20, 13, '#3e6b34', 0.2);
  patch(c, 440, 322, 380, 190, -0.045, ['ЗДЕСЬ НИЧЕГО НЕТ.', 'И БЫТЬ НЕ МОЖЕТ'], 40);
  patch(c, 730, 392, 116, 54, 0.12, ['ПЯТКИ'], 28);
  c.restore();
};

export const landscape: Draw = (c, w, h) => {
  c.save();
  c.scale(w / 400, h / 300);
  const g = c.createLinearGradient(0, 0, 0, 180);
  g.addColorStop(0, '#7fa6b4');
  g.addColorStop(1, '#f2ddae');
  c.fillStyle = g;
  c.fillRect(0, 0, 400, 300);
  oval(c, 90, 210, 190, 60, '#6f8a4a');
  oval(c, 330, 220, 190, 70, '#577a3f');
  c.fillStyle = '#8f9a4c';
  c.fillRect(0, 220, 400, 80);
  poly(c, '#9cc0c4', 170, 206, 208, 206, 300, 300, 120, 300);
  for (const x of [48, 74, 340]) {
    c.fillStyle = '#ece7da';
    c.fillRect(x, 80, 9, 160);
    c.fillStyle = '#332820';
    for (let i = 0; i < 6; i++) c.fillRect(x + (i % 2) * 4, 96 + i * 24, 5, 5);
    for (let i = 0; i < 9; i++)
      oval(c, x + 4 + (noise(i + x) - 0.5) * 70, 70 + noise(i * 3 + x) * 74, 20, 13, i % 2 ? '#5c8a3a' : '#7da24a');
  }
  patch(c, 214, 78, 176, 88, 0.05, ['СОЛНЦЕ', 'НЕ СОГЛАСОВАНО'], 24);
  c.restore();
};

export const honor: Draw = (c, w, h) => {
  c.save();
  c.scale(w / 896, h / 600);
  c.fillStyle = '#7a1c1e';
  c.fillRect(0, 0, 896, 600);
  for (let i = 0; i < 900; i++) {
    c.fillStyle = i % 2 ? 'rgba(255,200,150,.05)' : 'rgba(20,0,0,.12)';
    c.fillRect(noise(i) * 896, noise(i + 999) * 600, 3, 3);
  }
  c.strokeStyle = '#e0b04a';
  c.lineWidth = 5;
  c.strokeRect(16, 16, 864, 568);
  text(c, 'ДОСКА ПОЧЁТА', 448, 82, '600 60px Oswald', '#f0cf7c');
  const names = [
    'Лучший по отделу',
    'Снят. И фото снято',
    'Герой пометок',
    'Личность уточняется',
    'Отвернулся сам',
    'Засекречен',
    'Не было такого',
    'Заслуженный',
  ];
  names.forEach((name, i) => {
    const x = 128 + (i % 4) * 214,
      y = 200 + Math.floor(i / 4) * 246;
    c.save();
    c.translate(x, y);
    c.rotate((noise(i + 4) - 0.5) * 0.05);
    c.fillStyle = 'rgba(0,0,0,.35)';
    c.fillRect(-72, -84, 154, 178);
    c.fillStyle = '#efe4c8';
    c.fillRect(-78, -90, 154, 178);
    c.beginPath();
    c.rect(-68, -80, 134, 158);
    c.clip();
    c.fillStyle = ['#a9a48e', '#9aa39a', '#b1a184', '#8f9a98'][i % 4]!;
    c.fillRect(-68, -80, 134, 158);
    const coat = ['#33383f', '#4a3a34', '#2f3f38', '#3b3348'][(i + 1) % 4]!;
    oval(c, 0, 92, 66, 62, coat);
    poly(c, '#e9e2d0', -16, 34, 16, 34, 0, 66);
    oval(c, 0, -6, 36, 44, '#cbb49b');
    oval(c, 0, -40, 38, 20, ['#3a2b22', '#77736c', '#5a3a20', '#26201d'][i % 4]!);
    if (i === 0) {
      c.fillStyle = '#0e0c0c';
      c.fillRect(-62, -28, 124, 40);
    } else if (i === 1) {
      oval(c, 0, -10, 46, 56, '#5b1416'); // вырезан ножницами
      oval(c, 0, -6, 43, 53, '#7a1c1e');
    } else if (i === 2) {
      c.strokeStyle = '#15131a';
      c.lineWidth = 11;
      c.beginPath();
      for (let k = 0; k < 26; k++) c.lineTo((k % 2 ? 1 : -1) * (30 + noise(k) * 22), -58 + k * 4.2);
      c.stroke();
    } else if (i === 3) {
      c.fillStyle = '#f3ecd8';
      c.fillRect(-56, -58, 112, 96);
      text(c, 'ФОТО', 0, -20, '600 30px Oswald', '#8e1c18');
      text(c, 'УТОЧНЯЕТСЯ', 0, 14, '600 21px Oswald', '#8e1c18');
    } else if (i === 4) {
      c.fillStyle = '#d9cba6';
      c.fillRect(-68, -80, 134, 158);
      text(c, 'лицом', 0, -6, '34px "Marck Script"', '#4a4a6a');
      text(c, 'к стене', 0, 32, '34px "Marck Script"', '#4a4a6a');
    } else if (i === 5) {
      for (let a = 0; a < 5; a++)
        for (let b = 0; b < 6; b++) {
          c.fillStyle = ['#c9ad90', '#a98c72', '#5a4334', '#d8c0a4', '#8a7360'][Math.floor(noise(a * 7 + b * 3) * 5)]!;
          c.fillRect(-50 + a * 20, -62 + b * 18, 20, 18);
        }
    } else if (i === 6) {
      c.fillStyle = '#8c2a2a';
      c.fillRect(-68, -80, 134, 158);
      oval(c, 0, -60, 5, 5, '#d9c79a');
    } else {
      poly(c, '#b99a66', -46, 44, -40, -52, -14, -66, 18, -64, 42, -50, 47, 44); // мешок
      oval(c, -15, -14, 7, 9, '#241a16');
      oval(c, 16, -14, 7, 9, '#241a16');
    }
    c.restore();
    text(c, name, x, y + 122, '600 21px Oswald', '#f3ddb0', 200);
  });
  c.restore();
};

/** Стенгазета: после правки осталось «и». */
export const gazette: Draw = (c, w, h) => {
  c.save();
  c.scale(w / 640, h / 440);
  c.fillStyle = '#e9dcb8';
  c.fillRect(0, 0, 640, 440);
  c.fillStyle = '#a3201d';
  c.fillRect(20, 20, 600, 74);
  text(c, 'НАШЕ СЛОВО', 320, 78, '600 58px Oswald', '#f6e7c4');
  c.fillStyle = '#14110f';
  for (let k = 0; k < 4; k++)
    for (let i = 0; i < 15; i++) {
      const x = 24 + k * 151,
        y = 112 + i * 18;
      if (k === 1 && i > 2 && i < 10) continue;
      if (k === 2 && i === 7) {
        c.fillRect(x, y, 52, 12);
        text(c, 'и', x + 68, y + 12, '700 22px "Old Standard TT"', '#a3201d');
        c.fillStyle = '#14110f';
        c.fillRect(x + 84, y, 54, 12);
      } else c.fillRect(x, y, i % 5 === 4 ? 60 + noise(i + k * 9) * 60 : 138, 12);
    }
  c.fillStyle = '#14110f';
  c.fillRect(175, 164, 138, 122);
  text(c, 'фото редактора', 244, 300 - 4, '15px "PT Mono"', '#4a3a2a');
  text(c, 'Тираж 1 экз. Изъят. Ответственный за выпуск не выпущен.', 320, 412, '600 22px Oswald', '#4a3020', 590);
  c.restore();
};

/** Линия уходит за край листа: дальше её продолжает деталь на стене. */
export const chart: Draw = (c, w, h) => {
  c.save();
  c.scale(w / 560, h / 400);
  c.fillStyle = '#eee4c9';
  c.fillRect(0, 0, 560, 400);
  c.strokeStyle = 'rgba(70,110,120,.28)';
  c.lineWidth = 1.5;
  c.beginPath();
  for (let x = 40; x < 540; x += 25) (c.moveTo(x, 80), c.lineTo(x, 352));
  for (let y = 77; y < 360; y += 25) (c.moveTo(40, y), c.lineTo(540, y));
  c.stroke();
  c.strokeStyle = '#2b2018';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(40, 76);
  c.lineTo(40, 352);
  c.lineTo(540, 352);
  c.stroke();
  text(c, 'ПЛАН ЗАПРЕТОВ, %', 230, 54, '600 40px Oswald', '#8e1c18');
  ['было', 'есть', 'мало', 'надо'].forEach((t, i) => {
    text(c, t, 100 + i * 112, 384, '600 25px Oswald', '#2b2018');
    c.fillStyle = ['#7d8f6a', '#c29a3e', '#b8632c', '#8e1c18'][i]!;
    c.fillRect(74 + i * 112, 352 - [36, 78, 130, 196][i]!, 52, [36, 78, 130, 196][i]!);
  });
  c.strokeStyle = '#c01f1f';
  c.lineWidth = 11;
  c.lineJoin = 'round';
  c.beginPath();
  [44, 330, 100, 296, 212, 246, 324, 196, 420, 116, 488, 0].forEach((v, i, a) => i % 2 && c.lineTo(a[i - 1]!, v));
  c.stroke();
  c.restore();
};

export const rules: Draw = (c, w, h) => {
  c.fillStyle = '#efe6cc';
  c.fillRect(0, 0, w, h);
  c.strokeStyle = '#8e1c18';
  c.lineWidth = 4;
  c.strokeRect(9, 9, w - 18, h - 18);
  text(c, 'ПРАВИЛА', w / 2, 58, '600 42px Oswald', '#8e1c18');
  c.textAlign = 'left';
  c.font = '600 24px Oswald';
  c.fillStyle = '#2b2018';
  ['1. Нельзя.', '2. См. пункт 1.', '3.', '4. О п. 3 не', '    спрашивать.'].forEach((t, i) => c.fillText(t, 24, 98 + i * 36));
  c.fillStyle = '#14110f';
  c.fillRect(52, 150, w - 84, 22);
};

export const globe: Draw = (c, w, h) => {
  c.save();
  c.scale(w / 512, h / 256);
  c.fillStyle = '#5f9490';
  c.fillRect(0, 0, 512, 256);
  c.strokeStyle = 'rgba(240,230,190,.35)';
  c.beginPath();
  for (let x = 0; x <= 512; x += 32) (c.moveTo(x, 0), c.lineTo(x, 256));
  for (let y = 32; y < 256; y += 32) (c.moveTo(0, y), c.lineTo(512, y));
  c.stroke();
  const land = ['#c9a25a', '#a8a05a', '#b9774a', '#8f9a5a', '#c4b27a'];
  for (let i = 0; i < 11; i++) {
    const x = 30 + i * 44,
      y = 70 + noise(i) * 110;
    for (let k = 0; k < 6; k++)
      oval(
        c,
        x + (noise(i * 9 + k) - 0.5) * 60,
        y + (noise(i * 5 + k) - 0.5) * 60,
        14 + noise(k + i) * 18,
        10 + noise(k * 3 + i) * 14,
        land[i % 5]!,
        k,
      );
  }
  c.fillStyle = '#14110f';
  for (const [x, y, a, b] of [
    [96, 88, 74, 34],
    [240, 130, 92, 28],
    [330, 70, 50, 44],
    [420, 142, 70, 30],
  ])
    c.fillRect(x!, y!, a!, b!);
  text(c, 'НЕ ПРИДУМАНО', 170, 206, '600 20px Oswald', '#4a2a1a');
  text(c, 'ТУДА НЕЛЬЗЯ', 340, 50, '600 20px Oswald', '#4a2a1a');
  c.restore();
};

export const rug: Draw = (c, w, h) => {
  c.fillStyle = '#7e1a1c';
  c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 4) {
    c.fillStyle = y % 8 ? 'rgba(0,0,0,.07)' : 'rgba(255,180,120,.05)';
    c.fillRect(0, y, w, 2);
  }
  c.strokeStyle = '#d3a548';
  c.lineWidth = 7;
  c.strokeRect(18, 18, w - 36, h - 36);
  c.lineWidth = 2;
  c.strokeRect(34, 34, w - 68, h - 68);
  c.strokeStyle = '#2d4a3a';
  c.lineWidth = 6;
  c.strokeRect(27, 27, w - 54, h - 54);
  for (let y = 80; y < h - 40; y += 72) {
    c.save();
    c.translate(w / 2, y);
    c.rotate(Math.PI / 4);
    c.strokeStyle = '#d3a548';
    c.lineWidth = 3;
    c.strokeRect(-22, -22, 44, 44);
    c.fillStyle = '#d3a548';
    c.fillRect(-8, -8, 16, 16);
    for (const s of [-1, 1]) {
      c.fillRect(s * 52 - 5, -s * 52 - 5, 10, 10);
      c.strokeRect(s * 52 - 10, -s * 52 - 10, 20, 20);
    }
    c.restore();
  }
};

/** Коридор за дверью: очередь авторов, ждут со вчера. */
export const hall: Draw = (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#8d9a7a');
  g.addColorStop(0.55, '#a9b08c');
  g.addColorStop(0.56, '#3e5a49');
  g.addColorStop(1, '#1f2d25');
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.fillStyle = '#4a2c18';
  c.fillRect(w * 0.05, h * 0.7, w * 0.9, h * 0.035);
  for (let i = 0; i < 7; i++) {
    const x = w * (0.12 + i * 0.13),
      y = h * (0.52 + noise(i) * 0.03),
      s = h * 0.055;
    c.fillStyle = ['#2b2f38', '#3b2a2a', '#28352f', '#3a3426'][i % 4]!;
    c.beginPath();
    c.ellipse(x, y + s * 2.6, s * 1.15, s * 2, 0, 0, 7);
    c.fill();
    c.fillRect(x - s, h * 0.7, s * 0.7, h * 0.16);
    c.fillRect(x + s * 0.3, h * 0.7, s * 0.7, h * 0.16);
    oval(c, x, y, s * 0.72, s * 0.86, '#c79f80');
    oval(c, x, y - s * 0.5, s * 0.86, s * 0.5, i % 3 ? '#2a211d' : '#8a857a');
    c.fillStyle = '#efe6cc';
    c.fillRect(x - s * 0.7, y + s * 2.4, s * 1.4, s * 1.7);
  }
};
