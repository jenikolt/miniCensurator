// Фигура секретарши: жилет, блузка с бантом, юбка, связка ключей, руки в два звена и папка.
import * as THREE from 'three';
import { ball, box, canvasTex, cyl, group, lathe, mesh } from '../kit.ts';
import { type Mats, withGrain } from '../materials.ts';
import { drape, drop, fuse, limb, paint, painted, put, sculpt, shape, weld } from './sculpt.ts';
import { mix } from './pulse.ts';

const TAU = Math.PI * 2;
const LINEN = '#f1e7dc',
  VEST = '#bb8429',
  PLUM = '#612039',
  RED = '#b3182c',
  GOLD = '#dca93e',
  DARK = '#1d1518',
  SKIN = '#efc0a2',
  STOCKING = '#cf9a80';

// высота, полуширина, полуглубина
const BODY: [number, number, number][] = [
  [0.96, 0.122, 0.1],
  [1.03, 0.11, 0.09],
  [1.1, 0.114, 0.093],
  [1.2, 0.134, 0.108],
  [1.28, 0.14, 0.108],
  [1.335, 0.13, 0.088],
  [1.372, 0.082, 0.064],
  [1.405, 0.05, 0.047],
  [1.44, 0.044, 0.042],
];
const spline = (i: 1 | 2) => new THREE.SplineCurve(BODY.map(b => new THREE.Vector2(b[0], b[i])));
const [wide, deep] = [spline(1), spline(2)];
/** Точка на теле: y — высота, a — угол от «вперёд». */
function skinAt(y: number, a: number, lift: number, out: THREE.Vector3): THREE.Vector3 {
  let lo = 0,
    hi = 1;
  for (let i = 0; i < 14; i++) {
    const m = (lo + hi) / 2;
    if (wide.getPoint(m).x < y) lo = m;
    else hi = m;
  }
  const rx = wide.getPoint(lo).y + lift,
    rz = deep.getPoint(lo).y + lift;
  return out.set(Math.sin(a) * rx, y, Math.cos(a) * rz);
}

function upper(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  parts.push(
    paint(
      drape(16, 24, (u, v, p) => skinAt(mix(0.97, 1.402, u), v * TAU, 0, p), undefined, true),
      LINEN,
    ),
  );
  // жилет с вырезом
  const top = (a: number) => 1.365 - 0.19 * Math.max(0, 1 - Math.abs(a) / 0.62);
  const rib = new THREE.Color(VEST),
    low = rib.clone().multiplyScalar(0.62),
    c = new THREE.Color();
  const vest = drape(13, 52, (u, v, p) => {
    const a = v * TAU - Math.PI;
    skinAt(mix(0.955, top(a), u), a, u === 1 ? 0.002 : 0.0095, p);
  }, undefined, true); // prettier-ignore
  const uv = vest.attributes.uv!;
  let k = 0;
  paint(vest, () => {
    const u = uv.getX(k),
      v = uv.getY(k++);
    return c.copy(u < 0.1 || u > 0.94 ? low : rib).lerp(low, Math.round(v * 52) % 2 ? 0.28 : 0);
  });
  parts.push(vest);
  const at = new THREE.Vector3();
  for (const y of [1.0, 1.06, 1.12]) {
    skinAt(y, 0, 0.012, at);
    parts.push(paint(put(cyl(0.0085, 0.0085, 0.006, 12), at.x, at.y, at.z, Math.PI / 2), DARK));
  }
  // воротничок и бант
  for (const s of [-1, 1]) {
    parts.push(paint(put(ball(1, 16, 10), s * 0.036, 1.397, 0.036, 0.55, s * 0.5, s * -0.35, 0.034, 0.008, 0.026), '#fbf5ea'));
    parts.push(paint(put(ball(1, 16, 10), s * 0.031, 1.374, 0.074, 0.2, 0, s * 0.32, 0.03, 0.018, 0.011), RED));
    parts.push(paint(put(ball(1, 10, 8), s * 0.036, 1.375, 0.081, 0, 0, s * 0.32, 0.013, 0.007, 0.006), '#7d0f1f'));
    parts.push(paint(put(box(0.017, 0.052, 0.005, 0.002), s * 0.013, 1.336, 0.089, -0.2, 0, s * 0.22), RED));
  }
  parts.push(paint(put(ball(1, 12, 8), 0, 1.374, 0.08, 0, 0, 0, 0.011, 0.012, 0.01), '#8d1223'));
  // брошь-ключик
  skinAt(1.235, 0.62, 0.013, at);
  const key = weld(
    paint(new THREE.TorusGeometry(0.0085, 0.0026, 6, 14).translate(0, 0.012, 0), GOLD),
    paint(put(box(0.004, 0.028, 0.004, 0.001), 0, -0.01, 0), GOLD),
    paint(put(box(0.011, 0.0035, 0.004, 0.001), 0.005, -0.022, 0), GOLD),
    paint(put(box(0.008, 0.0035, 0.004, 0.001), 0.004, -0.015, 0), GOLD),
  );
  parts.push(put(key, at.x, at.y, at.z, 0, 0.7, -0.5));
  return weld(...parts);
}
function lower(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    paint(
      lathe([[0.112, 1.005], [0.13, 0.96], [0.152, 0.87], [0.158, 0.8], [0.152, 0.66], [0.142, 0.5], [0.14, 0.44], [0.134, 0.438], [0.12, 0.52], [0, 0.56]].reverse() as [number, number][], 36).scale(1, 1, 0.84), // prettier-ignore
      (x, y, z) => new THREE.Color(PLUM).multiplyScalar(y < 0.462 ? 0.6 : 1 + 0.13 * Math.sin(Math.atan2(x, z) * 18)),
    ),
    paint(lathe([[0.112, 0.963], [0.1415, 0.966], [0.1415, 0.996], [0.112, 0.999]], 32).scale(1, 1, 0.83), DARK), // prettier-ignore
    paint(put(box(0.04, 0.034, 0.008, 0.003), 0, 0.981, 0.1175), GOLD),
    paint(put(box(0.026, 0.02, 0.009, 0.002), 0, 0.981, 0.118), DARK),
  ];
  // связка ключей от всего
  parts.push(paint(put(new THREE.TorusGeometry(0.019, 0.0024, 6, 18), -0.118, 0.938, 0.074, 0, -0.75), GOLD));
  for (let i = 0; i < 4; i++) {
    const k = weld(
      paint(new THREE.TorusGeometry(0.0075, 0.0024, 6, 12), i % 2 ? '#a9adb0' : GOLD),
      paint(put(box(0.0045, 0.036, 0.003, 0.001), 0, -0.024, 0), i % 2 ? '#a9adb0' : GOLD),
      paint(put(box(0.011, 0.007, 0.003, 0.001), 0.005, -0.037, 0), i % 2 ? '#a9adb0' : GOLD),
    );
    parts.push(put(k, -0.128 + i * 0.008, 0.914, 0.068 + i * 0.008, 0, -0.75, (i - 1.5) * 0.24));
  }
  return weld(...parts);
}
/** Голень с туфлей; начало координат — в колене. */
function shin(): THREE.BufferGeometry {
  const calf = lathe([[0, -0.405], [0.026, -0.4], [0.0255, -0.36], [0.034, -0.27], [0.045, -0.15], [0.039, -0.05], [0.035, 0.01], [0.026, 0.05], [0, 0.055]], 18); // prettier-ignore
  const shoe = sculpt(
    fuse(
      0.02,
      drop([0, -0.435, 0.055], [0.031, 0.019, 0.05]),
      drop([0, -0.412, -0.008], [0.027, 0.03, 0.034]),
      limb([0, -0.432, 0.02], [0, -0.44, 0.07], 0.02, 0.016),
    ),
    [-0.045, -0.47, -0.055],
    [0.045, -0.36, 0.12],
    0.0095,
  );
  return weld(
    paint(calf, STOCKING),
    paint(shoe, '#6d1420'),
    paint(put(cyl(0.015, 0.0095, 0.05, 10), 0, -0.434, -0.026), DARK),
    paint(put(box(0.05, 0.007, 0.13, 0.003), 0, -0.4545, 0.035), DARK),
    paint(put(new THREE.TorusGeometry(0.0285, 0.0032, 6, 18), 0, -0.375, 0, Math.PI / 2), '#6d1420'),
  );
}
export const UPPER_ARM = 0.235;
function sleeve(): THREE.BufferGeometry {
  return paint(lathe([[0, -UPPER_ARM - 0.03], [0.03, -UPPER_ARM - 0.02], [0.034, -UPPER_ARM + 0.02], [0.036, -0.13], [0.047, -0.07], [0.054, -0.02], [0.048, 0.025], [0.028, 0.045], [0, 0.05]], 20), LINEN); // prettier-ignore
}
/** Предплечье с кистью; начало координат — в локте, вниз по −y; s = +1 для руки со стороны +x. */
function forearm(s: number): THREE.BufferGeometry {
  const hand = fuse(
    0.012,
    drop([0, -0.245, 0], [0.0135, 0.032, 0.026]),
    limb([0, -0.2, 0], [0, -0.23, 0], 0.017, 0.016),
    limb([-0.002 * s, -0.228, 0.018], [-0.018 * s, -0.262, 0.034], 0.0085, 0.0066),
    fuse(
      0.002,
      ...[0, 1, 2, 3].map(i =>
        limb(
          [-0.001 * s, -0.27, 0.0165 - i * 0.0115],
          [-0.013 * s, -0.303 + Math.abs(i - 1.3) * 0.005, 0.0135 - i * 0.0105],
          0.0066,
          0.0056,
        ),
      ),
    ),
  );
  const nails = [0, 1, 2, 3].map(i =>
    paint(
      put(
        ball(1, 8, 6),
        (-0.0085 - 0.0005) * s,
        -0.3055 + Math.abs(i - 1.3) * 0.005,
        0.0135 - i * 0.0105,
        0,
        0,
        s * 0.35,
        0.0026,
        0.0062,
        0.0042,
      ),
      RED,
    ),
  );
  return weld(
    paint(lathe([[0, -0.19], [0.0295, -0.188], [0.0305, -0.165], [0.027, -0.16], [0.032, -0.1], [0.0345, -0.02], [0.03, 0.02], [0, 0.034]], 18), (_x, y) => new THREE.Color(y < -0.162 ? '#fbf5ea' : LINEN)), // prettier-ignore
    paint(sculpt(hand, [-0.04, -0.325, -0.04], [0.04, -0.17, 0.056], 0.0056), SKIN),
    paint(put(ball(0.0045, 8, 6), s * 0.03, -0.176, 0), GOLD),
    ...nails,
  );
}
function folder(mats: Mats): THREE.Group {
  const tag = mesh(
    box(0.15, 0.004, 0.075, 0.001),
    new THREE.MeshStandardMaterial({
      roughness: 0.85,
      map: canvasTex(256, 128, (c, w, h) => {
        c.fillStyle = '#efe2b8';
        c.fillRect(0, 0, w, h);
        c.strokeStyle = '#7d1a1c';
        c.lineWidth = 5;
        c.strokeRect(8, 8, w - 16, h - 16);
        c.fillStyle = '#7d1a1c';
        c.textAlign = 'center';
        c.font = '600 44px Oswald';
        c.fillText('НА ПОДПИСЬ', w / 2, 62);
        c.fillStyle = '#2b2a55';
        c.font = '30px "Marck Script"';
        c.fillText('и на совесть', w / 2, 100);
      }),
    }),
    0,
    -0.0095,
    0,
    Math.PI,
  );
  tag.castShadow = false;
  const cover = shape(
    weld(
      paint(put(box(0.325, 0.006, 0.455, 0.003), 0, -0.006, 0), '#74191f'),
      paint(put(box(0.028, 0.0085, 0.458, 0.003), -0.152, -0.006, 0), '#4a0f14'),
      ...[-1, 1].map(s => paint(put(box(0.03, 0.0082, 0.03, 0.002), 0.149, -0.006, s * 0.214), new THREE.Color(mats.brass.color))),
    ),
    withGrain(painted(0.55), 'leather'),
  );
  return group(cover, tag);
}

export interface Figure {
  torso: THREE.Group;
  hips: THREE.Group;
  thighs: THREE.Group[];
  shins: THREE.Mesh[];
  arms: THREE.Group[];
  forearms: THREE.Mesh[];
  folder: THREE.Group;
}
export const KNEE = 0.46,
  HIP = 0.8;
export function createFigure(mats: Mats): Figure {
  const cloth = withGrain(painted(0.8), 'cotton'),
    sleek = painted(0.42);
  const torso = group(shape(upper(), cloth)),
    hips = group(shape(lower(), cloth));
  const shinGeo = shin(),
    shins = [0, 1].map(() => {
      const m = shape(shinGeo, sleek);
      m.position.y = KNEE - HIP;
      return m;
    }),
    thighs = shins.map((m, i) => {
      const g = group(m);
      g.position.set((i * 2 - 1) * 0.058, HIP, 0);
      return g;
    });
  const upperGeo = sleeve(),
    forearms = [-1, 1].map(s => {
      const m = shape(forearm(s), cloth);
      m.position.y = -UPPER_ARM;
      return m;
    }),
    arms = forearms.map((m, i) => {
      const g = group(shape(upperGeo, cloth), m);
      g.position.set((i * 2 - 1) * 0.166, 1.31, 0);
      return g;
    });
  return { torso, hips, thighs, shins, arms, forearms, folder: folder(mats) };
}
