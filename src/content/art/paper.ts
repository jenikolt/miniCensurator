// Печатная бумага: растр и сгибы.
import type { Rng } from '../../core/rng.ts';
import type { Ctx } from '../../types.ts';
import { canvas, dot, fill, line } from './kit.ts';
import type { Pt } from './kit.ts';

/** Растр: точки типографской краски поверх листа. */
export function screen(c: Ctx, w: number, h: number, step: number, R: number, col: string, a = 1): void {
  const [el, x] = canvas(step * 2, step * 2);
  for (const [px, py] of [
    [0, 0],
    [2, 0],
    [0, 2],
    [2, 2],
    [1, 1],
  ] as const)
    dot(x, px * step, py * step, R, col);
  c.save();
  c.globalAlpha = a;
  fill(c, w, h, c.createPattern(el, 'repeat')!);
  c.restore();
}
/** Сгибы и потёртость. */
export function folds(c: Ctx, w: number, h: number, r: Rng): void {
  for (const [a, b] of [
    [
      [0, h / 2],
      [w, h / 2 + 3],
    ],
    [
      [w / 2, 0],
      [w / 2 - 2, h],
    ],
  ] as [Pt, Pt][]) {
    line(c, [a, b], 'rgba(255,250,235,.4)', 2.4);
    line(
      c,
      [
        [a[0] + 2, a[1] + 2],
        [b[0] + 2, b[1] + 2],
      ],
      'rgba(40,20,10,.22)',
      2,
    );
  }
  for (let i = 0; i < 60; i++)
    dot(
      c,
      r.chance(0.5) ? r.float(0, w) : w / 2 + r.float(-5, 5),
      r.chance(0.5) ? h / 2 + r.float(-4, 4) : r.float(0, h),
      r.float(0.8, 3),
      'rgba(240,228,200,.8)',
    );
}
