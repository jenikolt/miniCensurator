// Оттиск печати: форма + фраза → прозрачный canvas с «плохой» краской.
import { Rng } from '../core/rng.js';

const S = 640, C = S / 2, TAU = Math.PI * 2;
export const SHAPES = {
  round: { name: 'Круглая', ink: '#5a2a9c', size: 400 },
  square: { name: 'Квадратная', ink: '#c01f1f', size: 390 },
  triangle: { name: 'Треугольная', ink: '#1c4fa3', size: 480 },
  approve: { name: '«Одобрено»', ink: '#177a3b', size: 440 },
};

/** Подбирает самый крупный кегль, при котором фраза влезает в форму. width(y1,y2) — доступная ширина. */
export function fitText(ctx, text, top, bottom, width) {
  const words = text.toUpperCase().split(' ');
  for (let size = 128; size > 14; size -= 2) {
    ctx.font = `600 ${size}px Oswald`;
    const lh = size * 1.08;
    for (let n = 1; n * lh <= bottom - top && n <= 8; n++) {
      const y0 = (top + bottom - n * lh) / 2, lines = [];
      let i = 0;
      for (let k = 0; k < n && i < words.length; k++) {
        const max = width(y0 + k * lh, y0 + (k + 1) * lh);
        let line = '';
        while (i < words.length) {
          const next = line ? `${line} ${words[i]}` : words[i];
          if (ctx.measureText(next).width > max) break;
          line = next; i++;
        }
        lines.push(line);
      }
      if (i === words.length && lines.every(Boolean) && lines.length === n) return { size, lh, y0, lines };
    }
  }
  return { size: 14, lh: 15, y0: top, lines: [text.toUpperCase()] };
}

function arcText(ctx, text, radius, start, step) {
  [...text].forEach((ch, i) => {
    ctx.save(); ctx.translate(C, C); ctx.rotate(start + i * step); ctx.fillText(ch, 0, -radius); ctx.restore();
  });
}
const star = (ctx, x, y, R) => {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? R * 0.42 : R; ctx.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); }
  ctx.fill();
};
const tri = (ctx, R, cy) => {
  ctx.beginPath();
  for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i * TAU) / 3; ctx.lineTo(C + Math.cos(a) * R, cy + Math.sin(a) * R); }
  ctx.closePath(); ctx.stroke();
};

export function makeImprint(shape, text, { wear = 1, date = '' } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext('2d'), r = new Rng();
  ctx.fillStyle = ctx.strokeStyle = SHAPES[shape].ink;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  let fit;
  if (shape === 'square') {
    ctx.lineWidth = 16; ctx.strokeRect(22, 22, S - 44, S - 44);
    ctx.lineWidth = 5; ctx.strokeRect(44, 44, S - 88, S - 88);
    ctx.fillRect(44, 520, S - 88, 5);
    ctx.font = '600 40px Oswald'; ctx.fillText(`ГЛАВЦЕНЗУРА  ${date}`, C, 572, 520);
    fit = fitText(ctx, text, 62, 506, () => 500);
  } else if (shape === 'round') {
    ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(C, C, 306, 0, TAU); ctx.stroke();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(C, C, 238, 0, TAU); ctx.stroke();
    ctx.font = '600 42px Oswald';
    const ring = '★ ГЛАВЦЕНЗУРА ★ ОТДЕЛ ИСКОРЕНЕНИЯ '; arcText(ctx, ring, 256, 0, TAU / ring.length);
    fit = fitText(ctx, text, C - 185, C + 185, (a, b) => 2 * Math.sqrt(Math.max(0, 222 ** 2 - Math.max(Math.abs(a - C), Math.abs(b - C)) ** 2)));
  } else if (shape === 'triangle') {
    const cy = 408, apex = cy - 390;
    ctx.lineWidth = 15; tri(ctx, 372, cy); ctx.lineWidth = 5; tri(ctx, 330, cy);
    star(ctx, C, 182, 44);
    fit = fitText(ctx, text, 236, 560, y => Math.max(0, ((y - apex) / 585) * 676 - 118));
  } else {
    ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(C, C, 308, 218, 0, 0, TAU); ctx.stroke();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(C, C, 284, 194, 0, 0, TAU); ctx.stroke();
    star(ctx, C, 176, 34); star(ctx, C - 60, 192, 18); star(ctx, C + 60, 192, 18);
    ctx.font = '600 34px Oswald'; ctx.fillText('ВПЕРВЫЕ С 1974 ГОДА', C, 464);
    fit = fitText(ctx, text, 218, 420, () => 470);
  }
  ctx.font = `600 ${fit.size}px Oswald`;
  fit.lines.forEach((l, i) => ctx.fillText(l, C, fit.y0 + i * fit.lh + fit.size * 0.92));

  // износ резины: непропечатанные точки и неровный нажим
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 1500 * wear; i++) {
    ctx.globalAlpha = r.float(0.2, 0.9); ctx.beginPath(); ctx.arc(r.float(0, S), r.float(0, S), r.float(0.6, 3), 0, TAU); ctx.fill();
  }
  const a = r.float(0, TAU), g = ctx.createLinearGradient(C - Math.cos(a) * C, C - Math.sin(a) * C, C + Math.cos(a) * C, C + Math.sin(a) * C);
  g.addColorStop(0, `rgba(0,0,0,${0.5 * wear})`); g.addColorStop(0.45, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  return canvas;
}

/** Шлёпнуть оттиск на лист. x,y — пиксели листа, alpha — сколько краски. */
export function stampOnto(ctx, imprint, shape, x, y, angle, alpha = 0.9, halo = false) {
  const size = SHAPES[shape].size, r = new Rng();
  ctx.save();
  ctx.translate(x, y); ctx.rotate(angle);
  if (halo) { // светлый кант: на пёстрой картине приговор обязан читаться
    const c = document.createElement('canvas'); c.width = c.height = S;
    const k = c.getContext('2d'); k.drawImage(imprint, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#fbf3df'; k.fillRect(0, 0, S, S);
    ctx.globalAlpha = alpha * 0.75;
    for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; ctx.drawImage(c, -size / 2 + Math.cos(a) * 5, -size / 2 + Math.sin(a) * 5, size, size); }
  }
  ctx.globalAlpha = alpha * (halo ? 1 : 0.55); ctx.drawImage(imprint, -size / 2, -size / 2, size, size); // плотный слой — виден и на тёмном
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = alpha * 0.8;
  ctx.drawImage(imprint, -size / 2, -size / 2, size, size);
  ctx.globalAlpha = alpha * 0.25; ctx.drawImage(imprint, -size / 2 + 4, -size / 2 + 3, size, size); // смаз
  if (alpha > 0.5) {
    ctx.globalAlpha = 0.8; ctx.fillStyle = SHAPES[shape].ink;
    for (let i = 0; i < 12; i++) { const a = r.float(0, TAU), d = size * r.float(0.44, 0.62); ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, r.float(1, 5), 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
