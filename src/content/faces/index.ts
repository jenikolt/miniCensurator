// Лица архивных документов: картины по id и типографские шаблоны разных эпох. Владелец — график архива.
import type { Rng } from '../../core/rng.ts';
import type { ArchiveItem, Ctx } from '../../types.ts';

/** Рисует лист целиком в прямоугольнике 0,0,w,h. */
export function paintFace(c: Ctx, w: number, h: number, item: ArchiveItem, _r: Rng): void {
  c.fillStyle = '#e9dcc0';
  c.fillRect(0, 0, w, h);
  c.fillStyle = '#2a211a';
  c.textAlign = 'center';
  c.font = '700 44px "Old Standard TT"';
  c.fillText(item.title, w / 2, h * 0.4, w - 80);
  c.font = '400 26px "Old Standard TT"';
  c.fillText(item.author, w / 2, h * 0.47, w - 80);
}
/** Картина висит в раме, бумага лежит листом. */
export const isFramed = (item: ArchiveItem): boolean => item.face.type === 'picture';
/** Какие picture-id нарисованы. */
export const PICTURES: string[] = ['veronese'];
