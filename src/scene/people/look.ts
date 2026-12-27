// Докуда можно повернуть голову: взгляд не должен выйти за край стен (позади кресла комнаты нет) и упереться в собственную шею.
import { narrowness, roomView } from '../../views.ts';
import { mix } from './pulse.ts';

const WALL = 3.1, // боковые стены
  END = 2.36, // где они кончаются
  CEIL = 3.05,
  MAX = 1.05;

export const upLimit = 0.3;
export const downLimit = (aspect: number): number => mix(0.35, 0.3, narrowness(aspect));

/** Видна ли пустота за концом стены, если смотреть так. */
function leaks(aspect: number, yaw: number, pitch: number): boolean {
  const v = roomView(aspect),
    [px, py, pz] = v.pos,
    base = Math.atan2(v.target[1] - py, Math.hypot(v.target[0] - px, v.target[2] - pz)),
    p = base + pitch,
    ty = Math.tan((v.fov * Math.PI) / 360),
    tx = ty * aspect;
  for (let i = -8; i <= 8; i++) {
    // край кадра, дальний по ходу поворота
    const y = (i / 8) * ty,
      up = Math.sin(p) + y * Math.cos(p),
      fwd = Math.cos(p) - y * Math.sin(p),
      dx = fwd * Math.sin(yaw) + tx * Math.cos(yaw),
      dz = -fwd * Math.cos(yaw) + tx * Math.sin(yaw);
    if (dz <= 0) continue;
    const reach = Math.min(dx > 0 ? (WALL - px) / dx : Infinity, up < 0 ? -py / up : up > 0 ? (CEIL - py) / up : Infinity);
    if (pz + dz * reach > END) return true;
  }
  return false;
}
let known = 0,
  limit = MAX;
export function yawLimit(aspect: number): number {
  if (aspect === known) return limit;
  known = aspect;
  const pitches = [-downLimit(aspect), -downLimit(aspect) / 2, 0, upLimit];
  for (limit = MAX; limit > 0.5; limit -= 0.01) if (!pitches.some(p => leaks(aspect, limit, p))) break;
  return limit;
}
