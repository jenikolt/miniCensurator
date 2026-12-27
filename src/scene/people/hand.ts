// Кисти Пал Палыча: пухлые, канцелярские, с ногтями, складками и чернильным пятном.
import * as THREE from 'three';
import { type Mats, withGrain } from '../materials.ts';
import { ball } from '../kit.ts';
import { drop, type Field, fuse, limb, paint, painted, put, sculpt, shape, type V3, weld } from './sculpt.ts';
import { clamp, smooth } from './pulse.ts';

interface Digit {
  joints: [V3, V3, V3, V3]; // пясть, два сустава, кончик
  r: number;
}
interface Pose {
  digits: Digit[]; // большой, указательный … мизинец
  palm: Field[];
  wrist: V3;
}
const sub = (a: V3, b: V3) => new THREE.Vector3(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function digit({ joints: [a, b, c, d], r }: Digit): Field {
  const mid = (p: V3, q: V3, t = 0.5): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const pad = (p: V3, k: number) => drop(p, [r * k, r * k, r * k]);
  return fuse(
    0.006,
    limb(a, b, r * 1.02, r * 0.95),
    limb(b, c, r * 0.93, r * 0.9),
    limb(c, d, r * 0.9, r * 0.8),
    pad(mid(a, b), 1.12), // подушечки между суставами: пальцы пухлые, но с перетяжками
    pad(mid(b, c), 1.04),
    pad(mid(c, d, 0.7), 0.95),
  );
}
const lying: Pose = {
  wrist: [0, 0.036, 0.07],
  palm: [
    drop([0.002, 0.026, 0.018], [0.044, 0.021, 0.044]),
    drop([-0.024, 0.022, 0.03], [0.021, 0.019, 0.032]),
    limb([0, 0.032, 0.04], [0, 0.038, 0.085], 0.027, 0.027),
  ],
  digits: [
    { r: 0.0128, joints: [[-0.03, 0.022, 0.03], [-0.05, 0.02, 0.006], [-0.06, 0.018, -0.018], [-0.063, 0.013, -0.036]] }, // prettier-ignore
    { r: 0.0118, joints: [[-0.031, 0.03, -0.012], [-0.036, 0.034, -0.042], [-0.039, 0.024, -0.066], [-0.04, 0.012, -0.082]] }, // prettier-ignore
    { r: 0.0122, joints: [[-0.0095, 0.032, -0.018], [-0.0105, 0.037, -0.05], [-0.011, 0.026, -0.077], [-0.011, 0.0125, -0.094]] }, // prettier-ignore
    { r: 0.0118, joints: [[0.0125, 0.03, -0.015], [0.0155, 0.035, -0.045], [0.0175, 0.025, -0.07], [0.018, 0.012, -0.086]] }, // prettier-ignore
    { r: 0.0106, joints: [[0.032, 0.026, -0.006], [0.039, 0.029, -0.03], [0.043, 0.021, -0.05], [0.045, 0.011, -0.063]] }, // prettier-ignore
  ],
};
// Рука сверху на печати: шишка рукояти в ладони, пальцы сведены вокруг неё.
const gripping: Pose = {
  wrist: [0.03, 0.118, 0.088],
  palm: [
    drop([0.01, 0.134, 0.022], [0.043, 0.023, 0.04]),
    drop([-0.02, 0.118, 0.03], [0.02, 0.022, 0.03]),
    drop([0.036, 0.112, 0.024], [0.016, 0.026, 0.032]),
    limb([0.018, 0.13, 0.04], [0.036, 0.116, 0.102], 0.026, 0.027),
  ],
  digits: [
    { r: 0.0128, joints: [[-0.022, 0.122, 0.034], [-0.043, 0.112, 0.012], [-0.045, 0.094, -0.008], [-0.034, 0.08, -0.023]] }, // prettier-ignore
    { r: 0.0118, joints: [[-0.022, 0.141, -0.006], [-0.029, 0.137, -0.036], [-0.026, 0.112, -0.049], [-0.017, 0.09, -0.043]] }, // prettier-ignore
    { r: 0.0122, joints: [[-0.001, 0.144, -0.01], [-0.002, 0.14, -0.043], [0, 0.114, -0.056], [0.002, 0.09, -0.047]] }, // prettier-ignore
    { r: 0.0118, joints: [[0.02, 0.139, -0.006], [0.025, 0.134, -0.037], [0.025, 0.108, -0.047], [0.02, 0.086, -0.038]] }, // prettier-ignore
    { r: 0.0106, joints: [[0.037, 0.13, 0.002], [0.045, 0.123, -0.022], [0.045, 0.1, -0.033], [0.036, 0.081, -0.028]] }, // prettier-ignore
  ],
};

export interface Hand {
  root: THREE.Mesh;
  wrist: THREE.Vector3;
  /** Приподнять палец: 0 указательный … 3 мизинец. */
  lift(finger: number, amount: number): void;
}

export function createHand(mats: Mats, side: number, fist: boolean): Hand {
  const pose = fist ? gripping : lying,
    digits = pose.digits.map(digit),
    skin = new THREE.Color(mats.skin.color),
    ruddy = skin.clone().lerp(new THREE.Color('#c8503c'), 0.35),
    shade = skin.clone().multiply(new THREE.Color('#a8604c')),
    ink = new THREE.Color('#2f1f6e'),
    out = new THREE.Color();
  const field = fuse(0.012, fuse(0.014, ...pose.palm), fuse(0.0025, ...digits.slice(1)), digits[0]!);
  const box = new THREE.Box3();
  for (const d of pose.digits) for (const j of d.joints) box.expandByPoint(new THREE.Vector3(...j));
  box.expandByPoint(new THREE.Vector3(...pose.wrist)).expandByScalar(0.036);
  const skinGeo = sculpt(field, box.min.toArray() as V3, box.max.toArray() as V3, 0.0046);
  const spot = pose.digits[fist ? 2 : 1]!.joints;
  paint(skinGeo, (x, y, z, nx, ny, nz) => {
    out.copy(skin);
    const near = (p: V3, r: number) => 1 - smooth(0, r, Math.hypot(x - p[0], y - p[1], z - p[2]));
    for (const { joints: j } of pose.digits) {
      out.lerp(ruddy, 0.75 * near(j[3], 0.02) + 0.55 * near(j[1], 0.013) + 0.35 * near(j[2], 0.011));
      // складки на суставах
      for (const p of [j[1], j[2]]) {
        const t = sub(j[3], j[1]).normalize(),
          along = (x - p[0]) * t.x + (y - p[1]) * t.y + (z - p[2]) * t.z;
        if (near(p, 0.02) > 0.05) out.lerp(shade, 0.35 * Math.exp(-((along / 0.0016) ** 2)));
      }
    }
    // тень в щелях между пальцами
    const open = field(x + nx * 0.009, y + ny * 0.009, z + nz * 0.009) / 0.009;
    out.lerp(shade, clamp(1 - open) * 0.85);
    // чернила: въелись после первой же недели службы
    const a = near([spot[2][0] - 0.004, spot[2][1] + 0.008, spot[2][2] - 0.004], 0.0125),
      b = near([spot[1][0] + 0.009, spot[1][1] + 0.002, spot[1][2] + 0.004], 0.008);
    return out.lerp(ink, clamp((a + b) * 1.7) * 0.82);
  });
  // ногти: вдоль последней фаланги, наружу от ладони
  const nails = pose.digits.flatMap(({ joints: j, r }, i) => {
    const t = sub(j[3], j[2]).normalize(),
      across = i ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(fist ? 0.3 : 0.8, fist ? 0 : -0.55, fist ? 1 : 0),
      n = new THREE.Vector3().crossVectors(t, across).normalize();
    if (i ? n.y - n.z < 0 : fist ? n.x > 0 : n.y < 0) n.negate();
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(n, t), n, t),
      p = new THREE.Vector3(...j[3]).addScaledVector(n, r * 0.66).addScaledVector(t, r * 0.12);
    const plate = (k: number, up: number, c: THREE.ColorRepresentation) =>
      paint(put(ball(1, 10, 6), 0, up, 0, 0, 0, 0, r * 0.58 * k, r * 0.24, r * 0.78 * k), c).applyMatrix4(m.clone().setPosition(p));
    return [
      plate(1.14, -0.0007, ruddy),
      plate(1, 0, '#f8dccd'),
      plate(0.86, 0.0007, '#f0b5a2').translate(-t.x * 0.0018, -t.y * 0.0018, -t.z * 0.0018),
    ];
  });
  const extra: THREE.BufferGeometry[] = [];
  if (!fist) {
    // казённое кольцо: наделось до назначения, больше не снималось
    const [a, b] = pose.digits[3]!.joints,
      t = sub(b, a).normalize(),
      g = paint(new THREE.TorusGeometry(0.0128, 0.0029, 8, 22), '#d9a437');
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), t));
    extra.push(g.translate(...(new THREE.Vector3(...a).lerp(new THREE.Vector3(...b), 0.6).toArray() as [number, number, number])));
  }
  const geo = weld(skinGeo, ...nails, ...extra);
  if (!fist) addTaps(geo, pose.digits.slice(1));
  if (side < 0) mirror(geo);
  const root = shape(geo, withGrain(painted(0.52), 'skin'));
  root.geometry.computeBoundingSphere();
  const w = new THREE.Vector3(...pose.wrist);
  w.x *= side;
  return {
    root,
    wrist: w,
    lift(finger, amount) {
      if (root.morphTargetInfluences) root.morphTargetInfluences[finger] = amount;
    },
  };
}

/** Для каждого пальца — смещения «палец приподнят». */
function addTaps(geo: THREE.BufferGeometry, digits: Digit[]): void {
  const p = geo.attributes.position!,
    fields = digits.map(digit),
    v = new THREE.Vector3();
  geo.morphTargetsRelative = true;
  geo.morphAttributes.position = digits.map(({ joints: [a] }, f) => {
    const out = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const mine = fields[f]!(v.x, v.y, v.z);
      if (mine > 0.005 || fields.some((g, k) => k !== f && g(v.x, v.y, v.z) < mine)) continue;
      const w = smooth(0.002, 0.026, a[2] - v.z),
        ang = -0.42 * w,
        y = v.y - a[1],
        z = v.z - a[2];
      out[i * 3 + 1] = y * Math.cos(ang) + z * Math.sin(ang) - y;
      out[i * 3 + 2] = z * Math.cos(ang) - y * Math.sin(ang) - z;
    }
    return new THREE.BufferAttribute(out, 3);
  });
}
function mirror(geo: THREE.BufferGeometry): void {
  const flip = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute) => {
    for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i));
  };
  flip(geo.attributes.position!);
  flip(geo.attributes.normal!);
  for (const m of geo.morphAttributes.position ?? []) flip(m);
  // порядок обхода: меняем местами две вершины каждого треугольника (сетка без индекса)
  const all = [...Object.values(geo.attributes), ...(geo.morphAttributes.position ?? [])];
  for (const a of all) {
    const d = a.array,
      s = a.itemSize;
    for (let t = 0; t < a.count; t += 3)
      for (let k = 0; k < s; k++) {
        const i = (t + 1) * s + k,
          j = (t + 2) * s + k,
          x = d[i]!;
        d[i] = d[j]!;
        d[j] = x;
      }
  }
}
