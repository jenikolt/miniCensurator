// Пневмопочта. Владелец — аниматор.
import type { Tweens } from '../core/tween.ts';
import type { Audio } from '../core/audio.ts';
import type { Mats } from './materials.ts';
import type { Tube } from './api.ts';
import { cyl, group, hitBox, mesh } from './kit.ts';
import { TOP } from './desk.ts';

export function createTube(mats: Mats, tweens: Tweens, _audio: Audio): Tube {
  const root = group(mesh(cyl(0.05, 0.05, 1.6), mats.brass, 0, 1.0, 0));
  hitBox(root, 0.2, 0.4, 0.2, { type: 'tube', label: 'Пневмопочта' }, 0, 0.2, 0);
  root.position.set(0.72, TOP, -0.52);
  return { root, layout() {}, deliver: () => tweens.wait(0.5), reset() {} };
}
