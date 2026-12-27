// Общие инструменты графика архива: кегли, фактуры, паспарту, этикетки. Всё по seed, без ctx.filter и getImageData.
import { Rng } from '../../core/rng.ts';
import type { ArchiveItem, Ctx } from '../../types.ts';

export const SERIF = '"Old Standard TT"',
  MONO = '"PT Mono"',
  HAND = '"Marck Script"',
  WOOD = 'Oswald',
  TAU = Math.PI * 2;
/** Рисует содержимое листа целиком. */
export type Painter = (c: Ctx, w: number, h: number, item: ArchiveItem, r: Rng) => void;
export type Paint = string | CanvasGradient | CanvasPattern;

// ─────────── контуры ───────────
/** Путь в SVG-записи: заливка и (или) обводка. */
export function draw(c: Ctx, d: string | Path2D, fill?: Paint | null, stroke?: Paint | null, lw = 2): void {
  const p = typeof d === 'string' ? new Path2D(d) : d;
  if (fill) {
    c.fillStyle = fill;
    c.fill(p);
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.stroke(p);
  }
}
export function disc(
  c: Ctx,
  x: number,
  y: number,
  rad: number,
  fill?: Paint | null,
  stroke?: Paint | null,
  lw = 2,
  ry = rad,
  rot = 0,
): void {
  c.beginPath();
  c.ellipse(x, y, rad, ry, rot, 0, TAU);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.stroke();
  }
}
export function rect(c: Ctx, x: number, y: number, w: number, h: number, fill: Paint): void {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}
export function line(c: Ctx, x1: number, y1: number, x2: number, y2: number, color: Paint, lw = 2): void {
  c.strokeStyle = color;
  c.lineWidth = lw;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}
/** Рисовать в сдвинутой и повёрнутой системе. */
export function at(c: Ctx, x: number, y: number, rot: number, scale: number, fn: () => void): void {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(scale, scale);
  fn();
  c.restore();
}
/** Тень под одной фигурой. */
export function shadowed(c: Ctx, blur: number, dy: number, color: string, fn: () => void): void {
  c.save();
  c.shadowColor = color;
  c.shadowBlur = blur;
  c.shadowOffsetX = dy * 0.35;
  c.shadowOffsetY = dy;
  fn();
  c.restore();
}
/** Прямоугольник с рваным или обрезанным от руки краем. */
export function ragged(r: Rng, x: number, y: number, w: number, h: number, ampX: number, ampY = ampX, step = 16): Path2D {
  const p = new Path2D(),
    edge = (len: number, amp: number) => {
      const n = Math.max(2, Math.round(len / step)),
        out: number[] = [];
      let v = 0;
      for (let i = 0; i <= n; i++) {
        v = v * 0.6 + r.float(-amp, amp) * 0.6;
        out.push(v);
      }
      return out;
    };
  const top = edge(w, ampY),
    right = edge(h, ampX),
    bottom = edge(w, ampY),
    left = edge(h, ampX);
  top.forEach((v, i) => (i ? p.lineTo(x + (w * i) / (top.length - 1), y + v) : p.moveTo(x, y + v)));
  right.forEach((v, i) => p.lineTo(x + w + v, y + (h * i) / (right.length - 1)));
  bottom.forEach((v, i) => p.lineTo(x + w - (w * i) / (bottom.length - 1), y + h + v));
  left.forEach((v, i) => p.lineTo(x + v, y + h - (h * i) / (left.length - 1)));
  p.closePath();
  return p;
}

// ─────────── свет и фактура ───────────
export function linear(c: Ctx, x1: number, y1: number, x2: number, y2: number, ...stops: [number, string][]): CanvasGradient {
  const g = c.createLinearGradient(x1, y1, x2, y2);
  for (const [o, s] of stops) g.addColorStop(o, s);
  return g;
}
export function radial(c: Ctx, x: number, y: number, r1: number, r2: number, ...stops: [number, string][]): CanvasGradient {
  const g = c.createRadialGradient(x, y, r1, x, y, r2);
  for (const [o, s] of stops) g.addColorStop(o, s);
  return g;
}
/** Мягкое пятно; rgb — «120,80,30». */
export function glow(c: Ctx, x: number, y: number, rad: number, rgb: string, a: number, ry = rad): void {
  c.save();
  c.translate(x, y);
  c.scale(1, ry / rad);
  c.fillStyle = radial(c, 0, 0, 0, rad, [0, `rgba(${rgb},${a})`], [0.5, `rgba(${rgb},${a * 0.42})`], [1, `rgba(${rgb},0)`]);
  c.fillRect(-rad, -rad, rad * 2, rad * 2);
  c.restore();
}
export function vignette(c: Ctx, w: number, h: number, rgb: string, a: number, from = 0.34): void {
  rect(c, 0, 0, w, h, radial(c, w / 2, h / 2, h * from, h * 0.72, [0, `rgba(${rgb},0)`], [1, `rgba(${rgb},${a})`]));
}

type Tile = 'grain' | 'speck' | 'weave' | 'fibre' | 'halftone' | 'wear';
const tiles = new Map<Tile, HTMLCanvasElement>();
/** Плитки фактур рисуются один раз на всю игру. */
function tile(kind: Tile): HTMLCanvasElement {
  const ready = tiles.get(kind);
  if (ready) return ready;
  const el = document.createElement('canvas'),
    S = kind === 'halftone' ? 8 : 384,
    r = new Rng(7 + kind.length * 131);
  el.width = el.height = S;
  const c = el.getContext('2d')!;
  const dots = (n: number, size: [number, number], long: number, dark: string, light: string, a: [number, number]) => {
    for (let i = 0; i < n; i++) {
      c.fillStyle = `rgba(${r.chance(0.5) ? dark : light},${r.float(...a)})`;
      c.fillRect(r.float(-4, S), r.float(0, S), r.float(...size) * long, r.float(...size));
    }
  };
  if (kind === 'grain') dots(14000, [0.7, 2], 1, '40,24,8', '255,250,235', [0.05, 0.32]);
  else if (kind === 'speck') {
    for (let i = 0; i < 260; i++) disc(c, r.float(0, S), r.float(0, S), r.float(0.4, 1.8), `rgba(60,36,12,${r.float(0.1, 0.5)})`);
  } else if (kind === 'weave') {
    for (let y = 0; y < S; y += 3) rect(c, 0, y, S, 1.3, `rgba(${y % 2 ? '0,0,0' : '255,255,255'},${r.float(0.05, 0.22)})`);
    for (let x = 0; x < S; x += 3) rect(c, x, 0, 1.3, S, `rgba(${x % 2 ? '0,0,0' : '255,255,255'},${r.float(0.05, 0.22)})`);
  } else if (kind === 'fibre') dots(3600, [0.6, 1.7], 34, '80,48,12', '255,240,200', [0.04, 0.2]);
  else if (kind === 'halftone') {
    disc(c, 2, 2, 1.7, '#000');
    disc(c, 6, 6, 1.7, '#000');
  } else {
    // потёртость тиража: краска не легла
    for (let i = 0; i < 1500; i++) disc(c, r.float(0, S), r.float(0, S), r.float(0.3, 1.9) ** 1.4, `rgba(255,255,255,${r.float(0.25, 1)})`);
  }
  tiles.set(kind, el);
  return el;
}
/** Готовит плитки и прогоняет их через холст, чтобы первый лист не ждал. */
export function warmTiles(): void {
  const c = document.createElement('canvas').getContext('2d')!;
  c.canvas.width = c.canvas.height = 384;
  for (const kind of ['grain', 'speck', 'weave', 'fibre', 'halftone', 'wear'] as Tile[]) texture(c, 384, 384, kind, 1);
}
export function texture(
  c: Ctx,
  w: number,
  h: number,
  kind: Tile,
  alpha: number,
  mode: GlobalCompositeOperation = 'source-over',
  scale = 1,
): void {
  c.save();
  c.globalAlpha = alpha;
  c.globalCompositeOperation = mode;
  c.fillStyle = c.createPattern(tile(kind), 'repeat')!;
  c.scale(scale, scale);
  c.fillRect(0, 0, w / scale, h / scale);
  c.restore();
}
/** Рыжие пятна старой бумаги. */
export function foxing(c: Ctx, r: Rng, w: number, h: number, n: number, rgb = '140,84,28'): void {
  for (let i = 0; i < n; i++) glow(c, r.float(0, w), r.float(0, h), r.float(5, 34), rgb, r.float(0.08, 0.3), r.float(5, 30));
}
/** Сгиб: светлая и тёмная грань. */
export function crease(c: Ctx, x1: number, y1: number, x2: number, y2: number, a = 0.3): void {
  line(c, x1, y1, x2, y2, `rgba(70,45,20,${a})`, 1.6);
  const off = Math.abs(x2 - x1) > Math.abs(y2 - y1) ? [0, 2] : [2, 0];
  line(c, x1 + off[0]!, y1 + off[1]!, x2 + off[0]!, y2 + off[1]!, `rgba(255,250,230,${a * 1.3})`, 1.6);
}

// ─────────── набор ───────────
export function font(c: Ctx, size: number, family = SERIF, weight = family === WOOD ? 600 : 400, italic = false): void {
  c.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${family}`;
}
/** Самый крупный кегль, при котором строка не шире max. */
export function fit(
  c: Ctx,
  text: string,
  max: number,
  size: number,
  family = SERIF,
  weight = family === WOOD ? 600 : 400,
  italic = false,
): number {
  font(c, size, family, weight, italic);
  const w = c.measureText(text).width;
  const s = w > max ? Math.floor((size * max * 10) / w) / 10 : size;
  font(c, s, family, weight, italic);
  return s;
}
export function wrapWords(c: Ctx, text: string, width: number): string[] {
  const out: string[] = [];
  let cur = '';
  for (const word of text.trim().split(/\s+/)) {
    const next = cur ? `${cur} ${word}` : word;
    if (cur && c.measureText(next).width > width) {
      out.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}
export interface Heading {
  size: number;
  rows: string[];
}
/** Заголовок не длиннее rows строк; шрифт остаётся выставлен. */
export function heading(c: Ctx, text: string, W: number, size: number, rows: number, family = SERIF, weight = 700): Heading {
  // сразу прыгаем к кеглю, при котором влезает самое длинное слово
  font(c, size, family, weight);
  const word = Math.max(...text.split(/\s+/).map(t => c.measureText(t).width));
  for (let s = Math.min(size, Math.ceil((size * W) / word)); ; s -= 2) {
    font(c, s, family, weight);
    const list = wrapWords(c, text, W);
    if (s <= 14 || (list.length <= rows && list.every(t => c.measureText(t).width <= W))) return { size: s, rows: list };
  }
}
export interface Row {
  t: string;
  /** Продолжение перенесённой строки. */
  cont: boolean;
  /** Верх строки от начала блока. */
  y: number;
}
export interface Block {
  size: number;
  lh: number;
  /** Высота всего набора. */
  h: number;
  rows: Row[];
}
/** Строки карточки без повтора заглавия; пустая строка означает отбивку. */
export function linesOf(item: ArchiveItem): string[] {
  if (item.face.type === 'picture') return [];
  const plain = (s: string) => s.toLowerCase().replace(/[^а-яёa-z0-9]/g, ''),
    out = item.face.lines.map(s => s.trim());
  while (out.length && (!out[0] || plain(out[0]) === plain(item.title))) out.shift();
  while (out.length && !out.at(-1)) out.pop();
  return out.filter((s, i) => s || out[i - 1]);
}
/** Строки в прямоугольнике: сначала пробуем без переноса, мелкий кегль меняем на перенос. */
export function block(c: Ctx, lines: string[], W: number, H: number, max: number, family = SERIF, weight = 400, lead = 1.3): Block {
  const set = (s: number, wrap: boolean): Block | null => {
    font(c, s, family, weight);
    const lh = s * lead,
      rows: Row[] = [];
    let y = 0;
    for (const text of lines) {
      if (!text) y += lh * 0.5;
      else
        for (const [i, t] of (wrap ? wrapWords(c, text, W) : [text]).entries()) {
          if (c.measureText(t).width > W) return null;
          rows.push({ t, cont: i > 0, y });
          y += lh;
        }
    }
    return y <= H ? { size: s, lh, h: y, rows } : null;
  };
  let best: Block | null = null;
  font(c, max, family, weight);
  const wide = Math.max(1, ...lines.map(t => c.measureText(t).width));
  for (let s = Math.min(max, Math.ceil((max * W) / wide)); s > 13 && !best; s--) best = set(s, false);
  if (!best || best.size < 26)
    for (let s = Math.min(max, 32); s > (best?.size ?? 11) + 4; s--) {
      const b = set(s, true);
      if (b) {
        best = b;
        break;
      }
    }
  best ??= { size: 12, lh: 15, h: lines.length * 15, rows: lines.filter(Boolean).map((t, i) => ({ t, cont: false, y: i * 15 })) };
  font(c, best.size, family, weight);
  return best;
}
/** Разрядка: letterSpacing есть не во всех Safari. */
export function spaced(c: Ctx, text: string, x: number, y: number, gap: number, max = Infinity): void {
  const chars = [...text],
    ws = chars.map(ch => c.measureText(ch).width),
    natural = ws.reduce((a, b) => a + b, 0),
    g = Math.max(0, Math.min(gap, (max - natural) / Math.max(1, chars.length - 1))),
    total = natural + g * (chars.length - 1);
  if (total > max) {
    c.save();
    c.textAlign = 'center';
    c.fillText(text, x, y, max);
    c.restore();
    return;
  }
  let px = x - total / 2;
  c.save();
  c.textAlign = 'left';
  chars.forEach((ch, i) => {
    c.fillText(ch, px, y);
    px += ws[i]! + g;
  });
  c.restore();
}
/** Набор старой печати: утолщает волосяные штрихи, чтобы читались на телефоне. */
export function inked(c: Ctx, text: string, x: number, y: number, lw = 0.7, max?: number): void {
  c.strokeStyle = c.fillStyle;
  c.lineWidth = lw;
  c.lineJoin = 'round';
  c.fillText(text, x, y, max);
  c.strokeText(text, x, y, max);
}

// ─────────── паспарту и этикетки ───────────
export type Box = { x: number; y: number; w: number; h: number };
/** Паспарту со скошенным окном; рисунок обрезан по окну. */
export function mat(c: Ctx, w: number, h: number, color: string, box: Box, fn: () => void, dark = false): void {
  rect(c, 0, 0, w, h, color);
  texture(c, w, h, 'grain', dark ? 0.2 : 0.34);
  vignette(c, w, h, '30,18,6', 0.22);
  const { x, y, w: bw, h: bh } = box,
    b = 9;
  // скос картона: сверху тень, снизу свет
  const side = (d: string, col: string) => draw(c, d, col);
  side(`M${x - b} ${y - b}H${x + bw + b}L${x + bw} ${y}H${x}Z`, '#b9ab92');
  side(`M${x - b} ${y - b}V${y + bh + b}L${x} ${y + bh}V${y}Z`, '#cbbfa8');
  side(`M${x + bw + b} ${y - b}V${y + bh + b}L${x + bw} ${y + bh}V${y}Z`, '#efe7d6');
  side(`M${x - b} ${y + bh + b}H${x + bw + b}L${x + bw} ${y + bh}H${x}Z`, '#fffaf0');
  c.save();
  c.beginPath();
  c.rect(x, y, bw, bh);
  c.clip();
  fn();
  rect(c, x, y, bw, 16, linear(c, 0, y, 0, y + 16, [0, 'rgba(20,10,0,.45)'], [1, 'rgba(20,10,0,0)']));
  rect(c, x, y, 12, bh, linear(c, x, 0, x + 12, 0, [0, 'rgba(20,10,0,.3)'], [1, 'rgba(20,10,0,0)']));
  c.restore();
}
const names = (
  c: Ctx,
  item: ArchiveItem,
  x: number,
  y: number,
  W: number,
  title: number,
  sub: number,
  family: string,
  color: string,
  gap: number,
) => {
  c.fillStyle = color;
  c.textAlign = 'center';
  const t = item.title.includes('«') ? item.title : `«${item.title}»`,
    head = heading(c, t, W, title, 1, family, family === SERIF ? 700 : family === WOOD ? 600 : 400);
  c.fillText(head.rows.join(' '), x, y, W);
  fit(c, item.author, W, sub, family === MONO ? MONO : SERIF);
  c.fillText(item.author, x, y + gap, W);
};
/** Латунная табличка с гравировкой. */
export function brass(c: Ctx, item: ArchiveItem, x: number, y: number, w: number, h = 78): void {
  shadowed(c, 7, 3, 'rgba(20,10,0,.55)', () =>
    rect(
      c,
      x - w / 2,
      y - h / 2,
      w,
      h,
      linear(c, x - w / 2, y, x + w / 2, y + h, [0, '#a97f34'], [0.3, '#efd28a'], [0.55, '#c79b48'], [1, '#8f6826']),
    ),
  );
  c.strokeStyle = 'rgba(70,44,8,.6)';
  c.lineWidth = 1.2;
  c.strokeRect(x - w / 2 + 6, y - h / 2 + 6, w - 12, h - 12);
  for (const sx of [-1, 1]) {
    disc(c, x + sx * (w / 2 - 17), y, 5, '#7d5a1e');
    disc(c, x + sx * (w / 2 - 17) - 1, y - 1, 3.6, '#e8c878');
    line(c, x + sx * (w / 2 - 17) - 3, y + 2, x + sx * (w / 2 - 17) + 3, y - 2, '#6b4a14', 1.4);
  }
  names(c, item, x, y - 2, w - 66, 31, 22, SERIF, '#33200a', 26);
}
/** Бумажная карточка: наклейка (serif) или машинописная бирка (mono). */
export function card(
  c: Ctx,
  item: ArchiveItem,
  x: number,
  y: number,
  w: number,
  opt: { h?: number; rot?: number; mono?: boolean; paper?: string; string?: boolean } = {},
): void {
  const { h = 80, rot = 0, mono = false, paper = '#f3ead3', string = false } = opt;
  at(c, x, y, rot, 1, () => {
    const cut = string ? 20 : 0,
      d = `M${-w / 2 + cut} ${-h / 2}H${w / 2}V${h / 2}H${-w / 2 + cut}L${-w / 2} ${h / 2 - cut}V${-h / 2 + cut}Z`;
    shadowed(c, 8, 4, 'rgba(20,10,0,.5)', () => draw(c, d, paper));
    draw(c, `M${-w / 2 + cut + 6} ${-h / 2 + 6}H${w / 2 - 6}V${h / 2 - 6}H${-w / 2 + cut + 6}`, null, 'rgba(120,40,24,.5)', 1.2);
    if (string) {
      disc(c, -w / 2 + 20, 0, 8, '#a5562c');
      disc(c, -w / 2 + 20, 0, 4, '#3a2a1a');
      draw(c, `M${-w / 2 + 20} 0C${-w / 2 - 10} -10 ${-w / 2 - 24} -40 ${-w / 2 - 14} ${-h}`, null, '#d9c9a4', 2.4);
    }
    names(c, item, string ? 12 : 0, -4, w - (string ? 74 : 40), mono ? 27 : 32, mono ? 21 : 23, mono ? MONO : SERIF, '#2a1c10', 27);
  });
}
/** Надпись по дуге: этикетки пластинок. */
export function arcText(c: Ctx, text: string, x: number, y: number, rad: number, mid: number, gap = 1, inside = false): void {
  const chars = [...text],
    dir = inside ? -1 : 1,
    ws = chars.map(ch => (c.measureText(ch).width + gap) / rad);
  let a = mid - (dir * ws.reduce((p, q) => p + q, 0)) / 2;
  c.save();
  c.textAlign = 'center';
  chars.forEach((ch, i) => {
    a += (dir * ws[i]!) / 2;
    c.save();
    c.translate(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    c.rotate(a + (dir * Math.PI) / 2);
    c.fillText(ch, 0, 0);
    c.restore();
    a += (dir * ws[i]!) / 2;
  });
  c.restore();
}
