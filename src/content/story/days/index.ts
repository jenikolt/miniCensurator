// Все дни. Новый день: файл рядом и строка здесь.
import { commission } from './commission.ts';
import { expo } from './expo.ts';
import { list } from './list.ts';
import { machine } from './machine.ts';
import { nephew } from './nephew.ts';
import { quota } from './quota.ts';
import { retire } from './retire.ts';
import { two } from './two.ts';
import type { Script } from './kit.ts';

export const SCRIPTS: readonly Script[] = [commission, nephew, two, quota, list, machine, expo, retire];
