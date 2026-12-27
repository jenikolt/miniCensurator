// Лица архивных документов: картины по id и типографские шаблоны разных эпох. Владелец — график архива.
import type { Rng } from '../../core/rng.ts';
import type { ArchiveItem, Ctx, Face } from '../../types.ts';
import type { Painter } from './tools.ts';
import { warmTiles } from './tools.ts';
import { scroll, tablet } from './antique.ts';
import { playbill, print, titlepage } from './letterpress.ts';
import { manuscript, telegram, typescript } from './office.ts';
import { decoded, SCANS } from './scans.ts';
import { louie, monster, queen, tango, zombie } from './records.ts';
import { ribs } from './ribs.ts';
import { bird, crossroads, fountain, mockery } from './objects.ts';
import { brian, comics, crossword, dictator, frankenstein } from './posters.ts';

const TEMPLATES: Record<Exclude<Face['type'], 'picture'>, Painter> = {
  scroll,
  tablet,
  titlepage,
  print,
  playbill,
  typescript,
  manuscript,
  telegram,
};
const PAINTED: Record<string, Painter> = {
  ...SCANS,
  ribs,
  record_louie: louie,
  record_monster: monster,
  record_queen: queen,
  record_zombie: zombie,
  record_tango: tango,
  fountain,
  bird,
  crossroads,
  caricature1937: mockery,
  comics,
  crossword,
  poster_brian: brian,
  poster_frankenstein: frankenstein,
  poster_dictator: dictator,
};

/** Рисует лист целиком в прямоугольнике 0,0,w,h. */
export function paintFace(c: Ctx, w: number, h: number, item: ArchiveItem, r: Rng): void {
  const f = item.face,
    paint = f.type === 'picture' ? PAINTED[f.id] : TEMPLATES[f.type];
  if (paint) paint(c, w, h, item, r);
  else print(c, w, h, { ...item, face: { type: 'print', lines: ['Изображение изъято.'] } }, r);
}
/** Картина висит в раме, бумага лежит листом. */
export const isFramed = (item: ArchiveItem): boolean => item.face.type === 'picture';
/** Какие picture-id нарисованы. */
export const PICTURES: string[] = Object.keys(PAINTED);
/** Сканы раскодированы, фактуры готовы: дождаться до первого paintFace. */
export const ready: Promise<void> = decoded.then(warmTiles);
