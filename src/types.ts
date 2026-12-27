// Контракт между модулями. Меняет только ведущий.
import type { Rng } from './core/rng.ts';

// ─────────── документы ───────────
export type Ctx = CanvasRenderingContext2D;
export type Font = 'serif' | 'mono' | 'hand';
/** Что можно заметить в документе. По меткам срабатывают указания руководства. */
export const TAGS = [
  'birch', 'cucumber', 'fence', 'tractor', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs',
  'red', 'circles', 'squares', 'face', 'tree', 'bottle', 'handwriting', 'verse', 'numbers', 'exclaim',
] as const; // prettier-ignore
export type Tag = (typeof TAGS)[number];

/** Сгенерированный текст. */
export interface TextDoc {
  kind: string; // «Стихотворение»
  title: string;
  body: string;
  font: Font;
  center?: boolean;
  tags: Tag[];
  /** Подпись, если автор ясен из текста (Костик, судовой кот). Иначе имя придумает лист. */
  author?: string;
}
export interface TextGen {
  id: string;
  /** Метки, которые генератор вообще способен выдать: по ним его выбирают под указание. */
  can: Tag[];
  make(r: Rng): TextDoc;
}
/** Сгенерированная картина. */
export interface ArtDoc {
  title: string;
  medium: string;
  tags: Tag[];
}
export interface ArtGen {
  id: string;
  can: Tag[];
  /** Рисует в прямоугольнике 0,0,w,h. Состояние ctx портить можно: снаружи save/restore. want — метка, которую картина обязана содержать. */
  paint(c: Ctx, w: number, h: number, r: Rng, want?: Tag): ArtDoc;
}

/** Паспорт документа на столе. */
export interface Meta {
  origin: 'made' | 'archive' | 'own';
  gen: string; // id генератора или карточки архива
  kind: string;
  title: string;
  author: string;
  tags: Tag[];
}
/** Каким должен быть документ. Все заданные поля обязаны совпасть. */
export interface Want {
  gen?: string;
  tag?: Tag;
  author?: string;
}
export const matches = (m: Meta, w: Want) =>
  m.origin === 'made' && (!w.gen || m.gen === w.gen) && (!w.tag || m.tags.includes(w.tag)) && (!w.author || m.author === w.author);

// ─────────── архив: настоящие произведения, которые запрещали ───────────
/** Как выглядит лист. picture — рисует художник по id, остальное — типографские шаблоны src/content/archive/faces. */
export type Face =
  | { type: 'picture'; id: string }
  | {
      type: 'scroll' | 'titlepage' | 'typescript' | 'print' | 'playbill' | 'manuscript' | 'telegram' | 'tablet';
      lines: string[];
      ornament?: string;
    };
export interface ArchiveItem {
  id: string;
  face: Face;
  /** Как документ записан во «Входящих»: «Роман», «Обложка пластинки». */
  kind: string;
  title: string;
  author: string;
  /** Когда и где: «1573, Венеция». Видно только в справке. */
  when: string;
  region: 'europe' | 'asia' | 'africa' | 'namerica' | 'samerica' | 'mena' | 'oceania' | 'russia';
  era: 'ancient' | 'medieval' | 'early' | 'c19' | 'c20a' | 'c20b' | 'c21';
  /** Что с ним сделали: 1–3 предложения, проверенные факты. */
  banned: string;
  /** Как оно всё равно стало известно всем: 1–2 предложения. */
  after: string;
  /** Сухая строчка от канцелярии, необязательно. */
  quip?: string;
  /** Где проверено. */
  sources: { title: string; url: string }[];
}

// ─────────── печати и решения ───────────
export type RejectShape = 'round' | 'square' | 'triangle';
/** pass — спецпечать «Пропустить» (по указанию руководства); approve — засохшая «Одобрено» из ящика. */
export type Shape = RejectShape | 'pass' | 'approve';
/** both — и запрещено, и пропущено. */
export type Verdict = 'rejected' | 'passed' | 'both';
/**
 * routine — запретил как обычно; obeyed — пропустил по указанию; missed — указание не выполнил;
 * smuggled — пропустил сам, без указания; muddled — обе печати сразу.
 */
export type Outcome = 'routine' | 'obeyed' | 'missed' | 'smuggled' | 'muddled';

// ─────────── сюжет дня ───────────
export interface Directive {
  id: string;
  no: string; // «Указание № 14-у»
  from: string; // подпись
  text: string; // письмо, до 260 знаков
  short: string; // напоминание на экране, до 46 знаков: «Пропустить: всё, где есть забор»
  need: Want | null; // null — отменяет предыдущее, нового нет
}
/** Реплика игрока; set — флаг, который запомнит день. */
export type Reply = string | { t: string; set: string };
export interface Call {
  who: string;
  /** Высота голоса: 1 — мужской, 1.9 — женский. */
  pitch?: number;
  lines: [text: string, replies: Reply[]][];
  /** Приговор: заполнен только у звонков после печати «Одобрено». */
  end?: string;
}
export interface Slip {
  no: string;
  title: string;
  text: string;
}
/** at — игровые минуты от полуночи (9:00 = 540, 18:00 = 1080). */
export type Beat = { at: number } & (
  | { type: 'directive'; directive: Directive }
  | { type: 'call'; call: Call }
  | { type: 'say'; text: string } // реплика секретарши при следующем визите
  | { type: 'slip'; slip: Slip } // бумажка по пневмопочте
);
/** Работа самого Пал Палыча, 19 лет: приносят под конец дня. */
export interface OwnWork {
  title: string;
  kind: string;
  body: string;
  /** Записка архивариуса, приколотая к листу. */
  note: string;
}
export interface Day {
  id: string;
  title: string; // «День открытых дверей (закрытых)»
  morning: string; // первая реплика секретарши
  beats: Beat[];
  own: OwnWork;
}
export interface Stats {
  done: number;
  outcomes: Record<Outcome, number>;
  /** Карточки архива, попавшие сегодня на стол, и что с ними сделали. */
  archive: { id: string; verdict: Verdict }[];
  own: Verdict | null; // null — до своей работы не дошёл
  flags: Set<string>;
  ate: boolean;
}
export interface Reaction {
  say?: string; // реплика секретарши
  toast?: string; // слух из коридора
  slip?: Slip; // выговор по пневмопочте
  call?: Call; // звонок
}
export interface Ending {
  no: string;
  title: string;
  text: string;
}
export const newStats = (): Stats => ({
  done: 0,
  outcomes: { routine: 0, obeyed: 0, missed: 0, smuggled: 0, muddled: 0 },
  archive: [],
  own: null,
  flags: new Set(),
  ate: false,
});
