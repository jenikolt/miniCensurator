// Старые вещи из общественного достояния: сканы в паспарту. Источники — src/assets/archive/SOURCES.md.
import type { Ctx } from '../../types.ts';
import type { Painter } from './tools.ts';
import {
  at,
  brass,
  card,
  disc,
  draw,
  font,
  glow,
  HAND,
  line,
  linear,
  mat,
  radial,
  rect,
  shadowed,
  TAU,
  texture,
  vignette,
} from './tools.ts';
import veronese from '../../assets/archive/veronese.webp';
import jester from '../../assets/archive/veronese_jester.webp';
import guards from '../../assets/archive/veronese_guards.webp';
import judgement from '../../assets/archive/judgement.webp';
import catherine from '../../assets/archive/judgement_catherine.webp';
import utamaro from '../../assets/archive/utamaro.webp';
import kuniyoshi from '../../assets/archive/kuniyoshi.webp';
import caprichos from '../../assets/archive/caprichos.webp';
import pear from '../../assets/archive/pear.webp';
import bluehorses from '../../assets/archive/bluehorses.webp';
import blacksquare from '../../assets/archive/blacksquare.webp';
import map from '../../assets/archive/map.webp';

const URLS = {
  veronese,
  jester,
  guards,
  judgement,
  catherine,
  utamaro,
  kuniyoshi,
  caprichos,
  pear,

  bluehorses,
  blacksquare,
  map,
};
type Scan = keyof typeof URLS;
const images = new Map<Scan, HTMLImageElement>();
export const decoded: Promise<void> = Promise.all(
  (Object.keys(URLS) as Scan[]).map(async k => {
    const img = new Image();
    img.src = URLS[k];
    try {
      await img.decode();
      images.set(k, img);
    } catch {
      console.warn('не раскодировалась картина', k);
    }
  }),
).then(() => {});

/** Заполняет окно целиком, лишнее срезает; fy — какую часть высоты беречь. */
export function cover(c: Ctx, k: Scan, x: number, y: number, w: number, h: number, fy = 0.5): void {
  const img = images.get(k);
  if (!img) return rect(c, x, y, w, h, '#8a7a60');
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight),
    sw = w / s,
    sh = h / s;
  c.imageSmoothingQuality = 'high';
  c.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) * fy, sw, sh, x, y, w, h);
}
const ratio = (k: Scan, fallback: number) => {
  const i = images.get(k);
  return i ? i.naturalHeight / i.naturalWidth : fallback;
};
/** Лист с полями, приклеенный к паспарту бумажными лапками. */
function leaf(c: Ctx, k: Scan, cx: number, y: number, w: number, edge: number, paper: string, fallback: number): number {
  const h = w * ratio(k, fallback);
  shadowed(c, 13, 6, 'rgba(24,12,0,.5)', () => rect(c, cx - w / 2 - edge, y, w + edge * 2, h + edge * 2, paper));
  cover(c, k, cx - w / 2, y + edge, w, h);
  return y + h + edge * 2;
}
const board = (c: Ctx, w: number, h: number, a: string, b: string, weave = 0.4) => {
  rect(c, 0, 0, w, h, linear(c, 0, 0, w, h, [0, a], [1, b]));
  texture(c, w, h, 'weave', weave);
  texture(c, w, h, 'grain', 0.35);
};
/** Тонкие линейки французского паспарту. */
const wash = (c: Ctx, x: number, y: number, w: number, h: number, color: string) => {
  c.strokeStyle = color;
  c.lineWidth = 9;
  c.globalAlpha = 0.28;
  c.strokeRect(x - 21, y - 21, w + 42, h + 42);
  c.globalAlpha = 0.85;
  c.lineWidth = 1.6;
  c.strokeRect(x - 28, y - 28, w + 56, h + 56);
  c.strokeRect(x - 14.5, y - 14.5, w + 29, h + 29);
  c.globalAlpha = 1;
};

const paintVeronese: Painter = (c, w, h, item) => {
  mat(c, w, h, '#5e2320', { x: 48, y: 42, w: w - 96, h: 590 }, () => cover(c, 'veronese', 48, 42, w - 96, 590, 0.75), true);
  // две врезки: то, о чём спрашивали на допросе
  for (const [k, x] of [
    ['jester', 48],
    ['guards', 372],
  ] as const) {
    // prettier-ignore
    shadowed(c, 8, 4, 'rgba(0,0,0,.55)', () => rect(c, x - 5, 655, 310, 226, '#d6ad5c'));
    rect(c, x - 2, 658, 304, 220, '#3b1512');
    cover(c, k, x, 660, 300, 216);
  }
  c.strokeStyle = 'rgba(226,186,106,.8)';
  c.lineWidth = 2;
  c.strokeRect(26, 20, w - 52, h - 40);
  brass(c, item, w / 2, 942, 560);
};

const paintJudgement: Painter = (c, w, h, item) => {
  mat(c, w, h, '#d9cdb2', { x: 50, y: 46, w: w - 100, h: 718 }, () => cover(c, 'judgement', 50, 46, w - 100, 718));
  wash(c, 50, 46, w - 100, 718, '#7a5a2c');
  // лупа реставратора: одежда святой Екатерины дописана поверх фрески
  const x = 540,
    y = 770,
    R = 142;
  at(c, x, y, 0.7, 1, () => {
    shadowed(c, 12, 8, 'rgba(20,8,0,.5)', () =>
      rect(c, R + 4, -14, 96, 28, linear(c, 0, -14, 0, 14, [0, '#5b2f16'], [0.35, '#b06d3a'], [1, '#33170a'])),
    );
    rect(c, R + 2, -17, 22, 34, linear(c, 0, -17, 0, 17, [0, '#8d6a2a'], [0.35, '#f0d488'], [1, '#6f5019']));
  });
  shadowed(c, 20, 10, 'rgba(20,8,0,.6)', () => disc(c, x, y, R + 9, '#a37b33'));
  disc(c, x, y, R + 9, linear(c, x - R, y - R, x + R, y + R, [0, '#f7e3a6'], [0.45, '#a87e35'], [0.7, '#e7c878'], [1, '#6c4d18']));
  c.save();
  c.beginPath();
  c.arc(x, y, R, 0, TAU);
  c.clip();
  cover(c, 'catherine', x - R, y - R, R * 2, R * 2);
  disc(c, x, y, R, radial(c, x, y, R * 0.7, R, [0, 'rgba(30,14,0,0)'], [1, 'rgba(30,14,0,.5)']));
  draw(c, `M${x - 104} ${y - 40}A112 112 0 0 1 ${x - 24} ${y - 108}A150 150 0 0 0 ${x - 104} ${y - 40}Z`, 'rgba(255,255,255,.42)');
  c.restore();
  card(c, item, 212, 930, 344, { rot: -0.012 });
};

const paintUtamaro: Painter = (c, w, h, item) => {
  board(c, w, h, '#6f7f76', '#46534d');
  const y = leaf(c, 'utamaro', w / 2, 34, 566, 11, '#e6d7b4', 1.445);
  card(c, item, w / 2, Math.min(h - 56, y + 52), 520, { paper: '#efe4c8' });
};

const paintKuniyoshi: Painter = (c, w, h, item) => {
  board(c, w, h, '#4c5a78', '#2e3850');
  const y = leaf(c, 'kuniyoshi', w / 2, 36, 566, 11, '#ece2c6', 1.443);
  card(c, item, w / 2, Math.min(h - 56, y + 52), 520, { string: true, paper: '#ecdfbf' });
};

const paintCaprichos: Painter = (c, w, h, item) => {
  mat(c, w, h, '#e7dec9', { x: 76, y: 52, w: w - 152, h: 806 }, () => {
    rect(c, 0, 0, w, h, '#ece0c4');
    texture(c, w, h, 'grain', 0.3);
    // оттиск медной доски вдавлен в лист
    const s = { x: 100, y: 74, w: w - 200, h: 760 };
    rect(c, s.x - 9, s.y - 9, s.w + 18, s.h + 18, 'rgba(96,66,30,.28)');
    rect(c, s.x - 6, s.y - 6, s.w + 15, s.h + 15, '#f4ead1');
    cover(c, 'caprichos', s.x, s.y, s.w, s.h);
  });
  card(c, item, w / 2, 945, 540);
};

const paintPear: Painter = (c, w, h, item) => {
  board(c, w, h, '#8a6a3e', '#553c20', 0.2);
  texture(c, w, h, 'fibre', 0.8);
  // газетный лист на кнопках
  at(c, w / 2, 0, -0.008, 1, () => {
    const y = leaf(c, 'pear', 0, 30, 586, 8, '#efe9da', 1.41);
    for (const [x, yy] of [
      [-280, 52],
      [280, 52],
      [-280, y - 22],
      [280, y - 22],
    ] as const) {
      // prettier-ignore
      glow(c, x + 4, yy + 6, 17, '20,10,0', 0.6);
      disc(c, x, yy, 9, radial(c, x - 3, yy - 3, 0, 11, [0, '#ffe9a8'], [0.6, '#c2902f'], [1, '#6d4a10']));
    }
  });
  brass(c, item, w / 2, 950, 560, 80);
};

const paintSquare: Painter = (c, w, h, item) => {
  // стеллаж запасника: холст на решётке, бирка на верёвке
  rect(c, 0, 0, w, h, linear(c, 0, 0, 0, h, [0, '#59615f'], [1, '#2f3534']));
  c.strokeStyle = 'rgba(12,16,16,.65)';
  c.lineWidth = 5;
  for (let q = -h; q < w + h; q += 54) {
    c.beginPath();
    c.moveTo(q, 0);
    c.lineTo(q + h, h);
    c.moveTo(q + h, 0);
    c.lineTo(q, h);
    c.stroke();
  }
  c.strokeStyle = 'rgba(190,204,200,.22)';
  c.lineWidth = 1.6;
  for (let q = -h; q < w + h; q += 54) {
    c.beginPath();
    c.moveTo(q - 2, 0);
    c.lineTo(q + h - 2, h);
    c.moveTo(q + h - 2, 0);
    c.lineTo(q - 2, h);
    c.stroke();
  }
  vignette(c, w, h, '0,0,0', 0.5);
  for (const x of [210, 510]) draw(c, `M${x} 0V74C${x} 96 ${x + 22} 96 ${x + 22} 78`, null, '#c3c8c4', 7);
  at(c, w / 2, 400, 0.012, 1, () => {
    shadowed(c, 34, 18, 'rgba(0,0,0,.8)', () => rect(c, -318, -318, 636, 636, '#cfcdc2'));
    cover(c, 'blacksquare', -318, -318, 636, 636);
    c.strokeStyle = 'rgba(70,62,50,.6)';
    c.lineWidth = 3;
    c.strokeRect(-317, -317, 634, 634);
  });
  card(c, item, w / 2 + 20, 836, 560, { string: true, mono: true, rot: 0.02, h: 92, paper: '#e8d3a0' });
};

const paintMap: Painter = (c, w, h, item) => {
  board(c, w, h, '#74502f', '#432b18', 0.15);
  texture(c, w, h, 'fibre', 0.9);
  at(c, w / 2, 0, 0.007, 1, () => {
    const y = leaf(c, 'map', 0, 40, 590, 13, '#e3d0a2', 1.32);
    // роза ветров на свободном поле моря
    at(c, 156, y - 176, 0.1, 1, () => {
      disc(c, 0, 0, 62, null, 'rgba(120,34,20,.6)', 1.6);
      disc(c, 0, 0, 54, null, 'rgba(120,34,20,.6)', 1);
      for (let i = 0; i < 16; i++)
        at(c, 0, 0, (i * TAU) / 16, 1, () => {
          const q = i % 4 ? (i % 2 ? 30 : 42) : 70;
          draw(c, `M0 0L-7 -12L0 ${-q}Z`, i % 4 ? 'rgba(60,84,74,.8)' : '#7d2517');
          draw(c, `M0 0L7 -12L0 ${-q}Z`, '#efe0b6', 'rgba(70,40,16,.7)', 1);
        });
    });
  });
  // медный циркуль
  at(c, 352, 510, -0.42, 1, () => {
    shadowed(c, 9, 6, 'rgba(0,0,0,.6)', () => {
      draw(c, 'M-4 0L8 0L30 176L25 190L21 178ZM4 0L-8 0L-30 176L-25 190L-21 178Z', '#c08a3a');
      disc(c, 0, 0, 14, '#e6bd66', '#6d4a16', 3);
    });
    draw(c, 'M0 2L24 172M0 2L-24 172', null, 'rgba(255,238,180,.7)', 2);
  });
  brass(c, item, w / 2, 946, 540);
};

/** Для стены «дегенеративного искусства». */
export const scan = (c: Ctx, k: Scan, x: number, y: number, w: number, h: number): void => cover(c, k, x, y, w, h);
export const SCANS: Record<string, Painter> = {
  veronese: paintVeronese,
  lastjudgement: paintJudgement,
  utamaro: paintUtamaro,
  kuniyoshi: paintKuniyoshi,
  caprichos: paintCaprichos,
  pear: paintPear,
  blacksquare: paintSquare,
  map: paintMap,
};
