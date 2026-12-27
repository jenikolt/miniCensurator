// Настоящие произведения, которые запрещали. Источники и степень уверенности: docs/ARCHIVE.md.
import type { ArchiveItem } from '../../types.ts';
import { ANCIENT } from './ancient.ts';
import { C19 } from './c19.ts';
import { C20A } from './c20a.ts';
import { C20B } from './c20b.ts';
import { C21 } from './c21.ts';
import { EARLY } from './early.ts';

/** По порядку эпох: от Атона до соцсетей. */
export const ARCHIVE: ArchiveItem[] = [...ANCIENT, ...EARLY, ...C19, ...C20A, ...C20B, ...C21];
