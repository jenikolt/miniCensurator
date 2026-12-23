import { Rng, Bag } from '../core/rng.js';
import { TEXTS, author } from './textgen.js';
import { ARTS } from './artgen.js';

export const SHEET_W = 720, SHEET_H = 1018;
const FONT = { serif: '"Old Standard TT"', mono: '"PT Mono"', hand: '"Marck Script"' };

/** Перенос по словам; ведущие пробелы строки сохраняются (нужно для «лесенки»). */
export function wrap(ctx, text, width) {
  const out = [];
  for (const raw of text.split('\n')) {
    let line = raw.match(/^ */)[0], empty = true;
    for (const word of raw.trim().split(' ')) {
      const next = empty ? line + word : `${line} ${word}`;
      if (!empty && ctx.measureText(next).width > width) { out.push(line); line = word; } else line = next;
      empty = false;
    }
    out.push(line);
  }
  return out;
}

function paper(ctx, r) {
  const [w, h] = [SHEET_W, SHEET_H];
  ctx.fillStyle = r.pick(['#f1e8d2', '#ece2c8', '#f3eddd', '#e9dfc9']);
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(${r.chance(0.5) ? '90,60,20' : '255,255,255'},${r.float(0.03, 0.12)})`;
    ctx.fillRect(r.float(0, w), r.float(0, h), r.float(1, 12), r.float(1, 2));
  }
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.72);
  g.addColorStop(0, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,.2)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  if (r.chance(0.4)) { // след от стакана
    ctx.strokeStyle = 'rgba(110,60,15,.24)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(r.float(80, w - 80), r.float(500, h - 80), 74, r.float(0, 2), r.float(5, 6.2)); ctx.stroke();
  }
}

function paintText(ctx, r, no) {
  const d = r.textGen(r), who = author(r), M = 56, W = SHEET_W - M * 2;
  paper(ctx, r);
  ctx.fillStyle = '#140e08';
  ctx.font = '400 20px "PT Mono"'; ctx.textAlign = 'left'; ctx.fillText('В ГЛАВЦЕНЗУРУ', M, 62);
  ctx.textAlign = 'right'; ctx.fillText(`вх. № ${no}`, SHEET_W - M, 62);
  ctx.fillRect(M, 76, W, 2); ctx.fillRect(M, 81, W, 1);
  ctx.textAlign = 'center'; ctx.fillStyle = '#7a4b2a'; ctx.fillText(d.kind.toUpperCase(), SHEET_W / 2, 120);
  ctx.fillStyle = '#0f0a06';
  let ts = 48, title;
  do { ctx.font = `700 ${ts}px "Old Standard TT"`; title = wrap(ctx, d.title, W); ts -= 3; } while (title.length > 2 && ts > 24);
  title.forEach((l, i) => ctx.fillText(l, SHEET_W / 2, 172 + i * ts * 1.1));
  const top = 172 + title.length * ts * 1.1 + 18, bottom = SHEET_H - 118;
  let size = d.font === 'hand' ? 42 : d.font === 'mono' ? 30 : 36, lines, lh;
  do { size -= 1; ctx.font = `400 ${size}px ${FONT[d.font]}`; lh = size * 1.24; lines = wrap(ctx, d.body, W); } while (lines.length * lh > bottom - top && size > 15);
  ctx.fillStyle = ctx.strokeStyle = d.font === 'hand' ? '#142c78' : '#0f0a06'; ctx.lineWidth = d.font === 'serif' ? 0.9 : 0.6;
  ctx.textAlign = d.center ? 'center' : 'left';
  lines.forEach((l, i) => { // обводка спасает тонкие штрихи при уменьшении
    const x = d.center ? SHEET_W / 2 : M, y = top + size + i * lh; ctx.fillText(l, x, y); ctx.strokeText(l, x, y);
  });
  ctx.textAlign = 'left'; ctx.fillStyle = '#140e08'; ctx.font = '400 20px "PT Mono"'; ctx.fillText('Автор:', M, SHEET_H - 52);
  ctx.fillStyle = '#142c78'; ctx.font = '40px "Marck Script"'; ctx.fillText(who, M + 88, SHEET_H - 50);
  return { ...d, author: who };
}

function paintArt(ctx, r) {
  const H = SHEET_H - 104, who = author(r);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, SHEET_W, H); ctx.clip();
  const d = r.artGen(ctx, SHEET_W, H, r);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.03; // фактура холста
  for (let y = 0; y < H; y += 4) { ctx.fillStyle = y % 8 ? '#000' : '#fff'; ctx.fillRect(0, y, SHEET_W, 2); }
  for (let x = 0; x < SHEET_W; x += 4) { ctx.fillStyle = x % 8 ? '#000' : '#fff'; ctx.fillRect(x, 0, 2, H); }
  ctx.restore();
  const g = ctx.createLinearGradient(0, H, 0, SHEET_H); g.addColorStop(0, '#d9b45c'); g.addColorStop(0.5, '#f0d791'); g.addColorStop(1, '#b48b36');
  ctx.fillStyle = g; ctx.fillRect(0, H, SHEET_W, 104);
  ctx.fillStyle = '#2b1c0a'; ctx.textAlign = 'center';
  let s = 38; do { ctx.font = `700 ${--s}px "Old Standard TT"`; } while (ctx.measureText(`«${d.title}»`).width > SHEET_W - 50);
  ctx.fillText(`«${d.title}»`, SHEET_W / 2, H + 46);
  ctx.font = '400 21px "PT Mono"'; ctx.fillText(`${who}. ${d.medium}`, SHEET_W / 2, H + 82, SHEET_W - 40);
  return { ...d, kind: 'Картина', author: who };
}

/** Фабрика документов: не повторяет генератор, пока не использует все остальные. */
export class SheetFactory {
  constructor() {
    this.rng = new Rng();
    this.texts = new Bag(TEXTS, this.rng);
    this.arts = new Bag(ARTS, this.rng);
    this.no = this.rng.int(1200, 8800);
  }
  make(isArt = this.rng.chance(0.48)) {
    const canvas = document.createElement('canvas');
    canvas.width = SHEET_W; canvas.height = SHEET_H;
    const ctx = canvas.getContext('2d'), r = new Rng((this.rng.next() * 2 ** 32) >>> 0);
    r.textGen = isArt ? null : this.texts.draw();
    r.artGen = isArt ? this.arts.draw() : null;
    const meta = isArt ? paintArt(ctx, r) : paintText(ctx, r, ++this.no);
    return { canvas, ctx, meta, isArt };
  }
}
