// Лист документа: сгенерированный текст, картина, архивная вещь или работа самого Пал Палыча.
import { Rng, Bag } from '../core/rng.ts';
import type { ArchiveItem, ArtGen, Ctx, Font, Meta, OwnWork, TextDoc, TextGen, Want } from '../types.ts';
import { TEXTS, author } from './text/index.ts';
import { ARTS } from './art/index.ts';
import { isFramed, paintFace } from './faces/index.ts';

export const SHEET_W = 720,
  SHEET_H = 1018;
const FONT: Record<Font, string> = { serif: '"Old Standard TT"', mono: '"PT Mono"', hand: '"Marck Script"' };

/** Нарисованный документ; framed — картина в раме, иначе бумага. */
export interface Sheet {
  canvas: HTMLCanvasElement;
  ctx: Ctx;
  meta: Meta;
  framed: boolean;
  item?: ArchiveItem;
}

/** Перенос по словам; ведущие пробелы строки сохраняются (нужно для «лесенки»). */
export function wrap(ctx: Ctx, text: string, width: number): string[] {
  const out: string[] = [];
  for (const raw of text.split('\n')) {
    let line = raw.match(/^ */)![0],
      empty = true;
    for (const word of raw.trim().split(' ')) {
      const next = empty ? line + word : `${line} ${word}`;
      if (!empty && ctx.measureText(next).width > width) {
        out.push(line);
        line = word;
      } else line = next;
      empty = false;
    }
    out.push(line);
  }
  return out;
}

export function paper(ctx: Ctx, r: Rng): void {
  const [w, h] = [SHEET_W, SHEET_H];
  ctx.fillStyle = r.pick(['#f1e8d2', '#ece2c8', '#f3eddd', '#e9dfc9']);
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(${r.chance(0.5) ? '90,60,20' : '255,255,255'},${r.float(0.03, 0.12)})`;
    ctx.fillRect(r.float(0, w), r.float(0, h), r.float(1, 12), r.float(1, 2));
  }
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.72);
  g.addColorStop(0, 'rgba(120,80,30,0)');
  g.addColorStop(1, 'rgba(120,80,30,.2)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  if (r.chance(0.4)) {
    // след от стакана
    ctx.strokeStyle = 'rgba(110,60,15,.24)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(r.float(80, w - 80), r.float(500, h - 80), 74, r.float(0, 2), r.float(5, 6.2));
    ctx.stroke();
  }
}

/** Казённый бланк: шапка, заголовок, текст с подбором кегля, подпись. */
function paintForm(ctx: Ctx, r: Rng, no: string, d: Omit<TextDoc, 'tags'>, who: string, foot = 118): void {
  const M = 56,
    W = SHEET_W - M * 2;
  paper(ctx, r);
  ctx.fillStyle = '#140e08';
  ctx.font = '400 20px "PT Mono"';
  ctx.textAlign = 'left';
  ctx.fillText('В ГЛАВЦЕНЗУРУ', M, 62);
  ctx.textAlign = 'right';
  ctx.fillText(no, SHEET_W - M, 62);
  ctx.fillRect(M, 76, W, 2);
  ctx.fillRect(M, 81, W, 1);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7a4b2a';
  ctx.fillText(d.kind.toUpperCase(), SHEET_W / 2, 120, W);
  ctx.fillStyle = '#0f0a06';
  let ts = 48,
    title: string[];
  do {
    ctx.font = `700 ${ts}px "Old Standard TT"`;
    title = wrap(ctx, d.title, W);
    ts -= 3;
  } while (title.length > 2 && ts > 24);
  title.forEach((l, i) => ctx.fillText(l, SHEET_W / 2, 172 + i * ts * 1.1));
  const top = 172 + title.length * ts * 1.1 + 18,
    bottom = SHEET_H - foot;
  let size = d.font === 'hand' ? 42 : d.font === 'mono' ? 30 : 36,
    lines: string[],
    lh: number;
  do {
    size -= 1;
    ctx.font = `400 ${size}px ${FONT[d.font]}`;
    lh = size * 1.24;
    lines = wrap(ctx, d.body, W);
  } while (lines.length * lh > bottom - top && size > 15);
  ctx.fillStyle = ctx.strokeStyle = d.font === 'hand' ? '#142c78' : '#0f0a06';
  ctx.lineWidth = d.font === 'serif' ? 0.9 : 0.6;
  ctx.textAlign = d.center ? 'center' : 'left';
  lines.forEach((l, i) => {
    // обводка спасает тонкие штрихи при уменьшении
    const x = d.center ? SHEET_W / 2 : M,
      y = top + size + i * lh;
    ctx.fillText(l, x, y);
    ctx.strokeText(l, x, y);
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = '#140e08';
  ctx.font = '400 20px "PT Mono"';
  ctx.fillText('Автор:', M, SHEET_H - 52);
  ctx.fillStyle = '#142c78';
  ctx.font = '40px "Marck Script"';
  ctx.fillText(who, M + 88, SHEET_H - 50, W - 88);
}

function paintArt(ctx: Ctx, r: Rng, gen: ArtGen, who: string, want?: Want): Meta {
  const H = SHEET_H - 104;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, SHEET_W, H);
  ctx.clip();
  const d = gen.paint(ctx, SHEET_W, H, r, want?.tag);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.03; // фактура холста
  for (let y = 0; y < H; y += 4) {
    ctx.fillStyle = y % 8 ? '#000' : '#fff';
    ctx.fillRect(0, y, SHEET_W, 2);
  }
  for (let x = 0; x < SHEET_W; x += 4) {
    ctx.fillStyle = x % 8 ? '#000' : '#fff';
    ctx.fillRect(x, 0, 2, H);
  }
  ctx.restore();
  const g = ctx.createLinearGradient(0, H, 0, SHEET_H);
  g.addColorStop(0, '#d9b45c');
  g.addColorStop(0.5, '#f0d791');
  g.addColorStop(1, '#b48b36');
  ctx.fillStyle = g;
  ctx.fillRect(0, H, SHEET_W, 104);
  ctx.fillStyle = '#2b1c0a';
  ctx.textAlign = 'center';
  let s = 38;
  do {
    ctx.font = `700 ${--s}px "Old Standard TT"`;
  } while (ctx.measureText(`«${d.title}»`).width > SHEET_W - 50 && s > 16);
  ctx.fillText(`«${d.title}»`, SHEET_W / 2, H + 46);
  ctx.font = '400 21px "PT Mono"';
  ctx.fillText(`${who}. ${d.medium}`, SHEET_W / 2, H + 82, SHEET_W - 40);
  return { origin: 'made', gen: gen.id, kind: 'Картина', title: d.title, author: who, tags: d.tags };
}

/** Фабрика документов: не повторяет генератор, пока не использует все остальные. */
export class SheetFactory {
  rng = new Rng();
  texts = new Bag<TextGen>(TEXTS, this.rng);
  arts = new Bag<ArtGen>(ARTS, this.rng);
  no = this.rng.int(1200, 8800);

  private blank(): { canvas: HTMLCanvasElement; ctx: Ctx; r: Rng } {
    const canvas = document.createElement('canvas');
    canvas.width = SHEET_W;
    canvas.height = SHEET_H;
    return { canvas, ctx: canvas.getContext('2d')!, r: new Rng((this.rng.next() * 2 ** 32) >>> 0) };
  }
  private pick(want?: Want): TextGen | ArtGen {
    const all = [...TEXTS, ...ARTS],
      fit = want?.gen ? all.filter(g => g.id === want.gen) : want?.tag ? all.filter(g => g.can.includes(want.tag!)) : [];
    return fit.length ? this.rng.pick(fit) : this.rng.chance(0.42) ? this.arts.draw() : this.texts.draw();
  }
  /** Сгенерированный документ. want — чтобы он подошёл под указание. */
  make(want?: Want): Sheet {
    const { canvas, ctx, r } = this.blank(),
      gen = this.pick(want),
      who = want?.author ?? author(r);
    if ('paint' in gen) return { canvas, ctx, meta: paintArt(ctx, r, gen, who, want), framed: true };
    let d = gen.make(r);
    for (let i = 0; i < 80 && want?.tag && !d.tags.includes(want.tag); i++) d = gen.make(r);
    paintForm(ctx, r, `вх. № ${++this.no}`, d, who);
    return { canvas, ctx, meta: { origin: 'made', gen: gen.id, kind: d.kind, title: d.title, author: who, tags: d.tags }, framed: false };
  }
  archive(item: ArchiveItem): Sheet {
    const { canvas, ctx, r } = this.blank();
    ctx.save();
    paintFace(ctx, SHEET_W, SHEET_H, item, r);
    ctx.restore();
    const { id: gen, kind, title, author: who } = item;
    return { canvas, ctx, meta: { origin: 'archive', gen, kind, title, author: who, tags: [] }, framed: isFramed(item), item };
  }
  own(work: OwnWork): Sheet {
    const { canvas, ctx, r } = this.blank(),
      who = 'П. П., 19 лет';
    paintForm(ctx, r, 'из спецхрана', { ...work, font: 'hand' }, who, 270);
    // записка архивариуса на скрепке
    ctx.save();
    ctx.translate(SHEET_W - 262, SHEET_H - 178);
    ctx.rotate(-0.045);
    ctx.shadowColor = 'rgba(40,25,10,.45)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#f7e79c';
    ctx.fillRect(-190, -62, 410, 124);
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#3a2c1a';
    ctx.font = '400 21px "PT Mono"';
    ctx.textAlign = 'left';
    wrap(ctx, work.note, 376)
      .slice(0, 4)
      .forEach((l, i) => ctx.fillText(l, -174, -28 + i * 27));
    ctx.restore();
    return { canvas, ctx, meta: { origin: 'own', gen: 'own', kind: work.kind, title: work.title, author: who, tags: [] }, framed: false };
  }
}
