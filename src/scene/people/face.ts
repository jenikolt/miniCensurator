// Голова секретарши: лепка, причёска «башня», очки с цепочкой, карандаш за ухом и мимика.
import * as THREE from 'three';
import { ball, cyl, group } from '../kit.ts';
import { carve, drop, type Field, fuse, limb, paint, painted, put, sculpt, shape, weld } from './sculpt.ts';
import { damp, mix, smooth } from './pulse.ts';
import { withGrain } from '../materials.ts';

const C = (c: THREE.ColorRepresentation) => new THREE.Color(c);
const SKIN = C('#efc0a2'),
  BLUSH = C('#dd7f6c'),
  LIPS = C('#b3182c'),
  DARK = C('#1d1518'),
  HAIR = C('#5f2614'),
  SHEEN = C('#b05a2c');
const EYE: [number, number, number] = [0.034, 0.008, 0.066];

export type Mood = 'stern' | 'doubt' | 'warm' | 'shock';
interface Look {
  brow: [number, number]; // подъём левой и правой, м
  tilt: number; // >0 — сердито сведены
  lid: number; // поворот века: −0.6 распахнуто … 0.8 закрыто
  smile: number;
  oh: number;
}
const MOODS: Record<Mood, Look> = {
  stern: { brow: [-0.003, -0.003], tilt: 0.2, lid: -0.22, smile: -0.45, oh: 0 },
  doubt: { brow: [-0.004, 0.011], tilt: 0.1, lid: -0.12, smile: -0.2, oh: 0 },
  warm: { brow: [0.005, 0.005], tilt: -0.16, lid: -0.3, smile: 1, oh: 0 },
  shock: { brow: [0.013, 0.013], tilt: -0.1, lid: -0.62, smile: 0, oh: 0.9 },
};

export interface Face {
  root: THREE.Group;
  mood: Mood;
  /** Куда смотрят зрачки, −1…1. */
  gaze: { x: number; y: number };
  talk: number; // сколько секунд ещё шевелить губами
  blinkNow(): void;
  update(dt: number, blinkIn: () => number): void;
}

function skull(): { geo: THREE.BufferGeometry; field: Field } {
  const base = fuse(
      0.03,
      drop([0, 0.014, -0.008], [0.084, 0.1, 0.09]),
      drop([0, -0.05, 0.018], [0.06, 0.056, 0.06]),
      drop([-0.04, -0.03, 0.048], [0.03, 0.026, 0.03]),
      drop([0.04, -0.03, 0.048], [0.03, 0.026, 0.03]),
      drop([0, -0.092, 0.044], [0.021, 0.017, 0.019]),
      limb([0, -0.07, -0.012], [0, -0.22, -0.02], 0.035, 0.041),
    ),
    ears = fuse(0.012, base, drop([-0.087, -0.004, -0.006], [0.01, 0.024, 0.016]), drop([0.087, -0.004, -0.006], [0.01, 0.024, 0.016])),
    nosed = fuse(0.014, ears, limb([0, 0.012, 0.08], [0, -0.018, 0.1], 0.006, 0.0105)),
    field = carve(
      0.014,
      carve(0.014, nosed, drop([-0.034, 0.008, 0.1], [0.022, 0.018, 0.02])),
      drop([0.034, 0.008, 0.1], [0.022, 0.018, 0.02]),
    );
  const out = C(0);
  const geo = paint(sculpt(field, [-0.11, -0.2, -0.11], [0.11, 0.125, 0.125], 0.0076), (x, y, z) => {
    const cheek = 1 - smooth(0.008, 0.034, Math.hypot(Math.abs(x) - 0.05, y + 0.032, z - 0.066)),
      nose = 1 - smooth(0.004, 0.02, Math.hypot(x, y + 0.02, z - 0.108)),
      eye = 1 - smooth(0.012, 0.028, Math.hypot(Math.abs(x) - 0.036, y - 0.022, z - 0.08));
    return out
      .copy(SKIN)
      .lerp(BLUSH, Math.max(cheek * 0.6, nose * 0.35))
      .lerp(C('#8d7f9a'), eye * 0.35);
  });
  return { geo, field };
}

function hairdo(): THREE.BufferGeometry {
  const strand = (x: number, y: number, z: number) =>
    y > 0.112 ? Math.sin(Math.atan2(x, z + 0.045) * 3 + y * 210) : Math.sin(Math.atan2(x + 0.05, y + 0.09) * 26 + z * 40);
  const cap = fuse(
      0.02,
      carve(0.012, drop([0, 0.026, -0.018], [0.1, 0.104, 0.102]), drop([0, -0.036, 0.1], [0.086, 0.108, 0.098])),
      drop([0, -0.04, -0.058], [0.068, 0.056, 0.045]),
      limb([-0.052, 0.11, 0.046], [0.072, 0.078, 0.052], 0.02, 0.012), // чёлка набок
      limb([-0.052, 0.105, 0.05], [-0.084, 0.05, 0.04], 0.018, 0.01),
    ),
    curls = fuse(
      0.01,
      limb([-0.086, 0.04, 0.03], [-0.09, -0.03, 0.026], 0.012, 0.006),
      limb([0.086, 0.04, 0.03], [0.09, -0.03, 0.026], 0.012, 0.006),
    ),
    tower = fuse(0.014, drop([0, 0.135, -0.04], [0.064, 0.036, 0.062]), drop([0.004, 0.175, -0.045], [0.05, 0.034, 0.048])),
    all = fuse(0.012, cap, curls, tower);
  const out = C(0);
  return paint(
    sculpt((x, y, z) => all(x, y, z) + 0.0013 * strand(x, y, z), [-0.12, -0.115, -0.13], [0.12, 0.225, 0.1], 0.0092),
    (x, y, z, _nx, ny) => {
      const s = strand(x, y, z) * 0.5 + 0.5;
      out.copy(HAIR).lerp(SHEEN, s * 0.5 * smooth(-0.3, 0.8, ny) + 0.12 * s);
      // седая прядь: заработана на этой работе
      return out.lerp(
        C('#d8cbbd'),
        0.8 * smooth(0.021, 0.003, Math.abs(x + 0.03 + (y - 0.1) * 0.4)) * smooth(0.06, 0.09, y) * smooth(0, 0.03, z),
      );
    },
  );
}

function trinkets(): THREE.BufferGeometry[] {
  const list: THREE.BufferGeometry[] = [];
  for (const s of [-1, 1]) {
    // оправа «кошачий глаз»: внешний верхний угол вздёрнут
    const rim = new THREE.TorusGeometry(0.0255, 0.0036, 6, 28),
      p = rim.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) * s,
        y = p.getY(i),
        k = smooth(0.2, 1, (x + y) / 0.034);
      p.setXY(i, s * (x * 1.04 + k * 0.008), y * 0.86 + k * 0.007);
    }
    rim.computeVertexNormals();
    list.push(
      paint(put(rim, s * 0.0345, 0.008, 0.0985, 0, s * 0.16), DARK),
      paint(put(cyl(0.0021, 0.0021, 0.088, 6), s * 0.0765, 0.017, 0.048, Math.PI / 2, 0, s * 0.33), DARK),
      paint(put(ball(EYE[0] * 0.55, 14, 10), s * EYE[0], EYE[1], EYE[2]), '#f7f1e8'),
      paint(put(ball(0.0085, 12, 8), s * 0.09, -0.034, 0), '#f4ead6'),
      paint(put(ball(0.0035, 8, 6), s * 0.09, -0.025, 0.004), '#d9a437'),
    );
  }
  list.push(paint(put(cyl(0.0024, 0.0024, 0.018, 6), 0, 0.013, 0.103, 0, 0, Math.PI / 2), DARK));
  // цепочка от очков, за шеей
  const chain = new THREE.CatmullRomCurve3(
    ([[0.092, 0.012, 0.03], [0.104, -0.05, 0.03], [0.092, -0.12, 0.012], [0.05, -0.15, -0.05], [0, -0.15, -0.068], [-0.05, -0.15, -0.05], [-0.092, -0.12, 0.012], [-0.104, -0.05, 0.03], [-0.092, 0.012, 0.03]] as const).map(p => new THREE.Vector3(...p)), // prettier-ignore
  );
  for (const p of chain.getSpacedPoints(46)) list.push(paint(put(ball(0.0036, 6, 4), p.x, p.y, p.z), '#dca93e'));
  // карандаш за ухом
  const pencil = weld(
    paint(put(cyl(0.0046, 0.0046, 0.12, 6), 0, 0, 0), '#e0a92e'),
    paint(put(cyl(0.0008, 0.0046, 0.018, 6), 0, 0.069, 0), '#ecd2a6'),
    paint(put(cyl(0.0004, 0.0016, 0.006, 6), 0, 0.0755, 0), DARK),
    paint(put(cyl(0.0048, 0.0048, 0.012, 8), 0, -0.066, 0), '#b9433c'),
  );
  list.push(put(pencil, 0.098, 0.035, 0.03, 1.32, 0, -0.16));
  return list;
}

function lips(field: Field): THREE.BufferGeometry {
  const Y0 = -0.056,
    front = (x: number, y: number) => {
      let z = 0.14;
      for (let i = 0; i < 24; i++) z -= field(x, y, z) * 0.9;
      return z;
    };
  const make = (w: number, h: number, corner: number) => {
    const N = 16,
      M = 10,
      pos: number[] = [],
      idx: number[] = [];
    for (let i = 0; i <= N; i++)
      for (let j = 0; j <= M; j++) {
        const u = (i / N) * 2 - 1,
          a = (j / M) * Math.PI * 2,
          t = h * Math.max(0, 1 - u * u) ** 0.65,
          up = Math.sin(a),
          bow = up > 0 ? 1 - 0.38 * Math.exp(-((u / 0.2) ** 2)) : 1.12,
          x = u * w,
          y = Y0 + corner * u * u;
        pos.push(x, y + up * t * bow, front(x, y) - 0.002 + Math.cos(a) * t * 0.75);
        if (i && j) {
          const k = i * (M + 1) + j;
          idx.push(k - M - 2, k - 1, k - M - 1, k - M - 1, k - 1, k);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };
  const base = make(0.02, 0.0062, 0),
    delta = (g: THREE.BufferGeometry, k: 'position' | 'normal') => {
      const a = g.attributes[k]!.array,
        b = base.attributes[k]!.array;
      return new THREE.Float32BufferAttribute(a.map((v, i) => v - b[i]!), 3); // prettier-ignore
    };
  const faces = [make(0.026, 0.0056, 0.0085), make(0.0105, 0.0105, 0)];
  base.morphAttributes.position = faces.map(f => delta(f, 'position'));
  base.morphAttributes.normal = faces.map(f => delta(f, 'normal'));
  base.morphTargetsRelative = true;
  return base;
}

export function createFace(): Face {
  const root = group(),
    { geo, field } = skull();
  root.add(shape(weld(geo, hairdo(), ...trinkets()), withGrain(painted(0.5), 'skin', 0.6)));
  const quiet = <T extends THREE.Mesh>(m: T): T => {
    m.castShadow = false;
    root.add(m);
    return m;
  };
  // оба века на одной оси, проходящей через глаза
  const lidParts = [-1, 1].flatMap(s => [
    paint(put(new THREE.SphereGeometry(0.0203, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), s * EYE[0], 0, 0), C('#c58f86')),
    paint(put(new THREE.TorusGeometry(0.0203, 0.0015, 6, 18, Math.PI), s * EYE[0], 0, 0, Math.PI / 2), DARK),
    paint(put(cyl(0.0004, 0.0016, 0.01, 5), s * (EYE[0] + 0.0185), 0.001, 0.0115, 0.5, 0, s * -1.1), DARK),
  ]);
  const lids = quiet(shape(weld(...lidParts), painted(0.6)));
  lids.position.set(0, EYE[1], EYE[2]);
  const pupils = quiet(
    shape(
      weld(
        ...[-1, 1].flatMap(s => [
          paint(put(ball(1, 14, 10), s * EYE[0], 0, 0, 0, 0, 0, 0.0092, 0.0092, 0.003), '#4d6b3c'),
          paint(put(ball(1, 12, 8), s * EYE[0], 0, 0.0012, 0, 0, 0, 0.0056, 0.0056, 0.0026), '#120d10'),
          paint(put(ball(1, 8, 6), s * EYE[0] - 0.0026, 0.0032, 0.0034, 0, 0, 0, 0.0017, 0.0017, 0.0008), '#ffffff'),
        ]),
      ),
      painted(0.2),
    ),
  );
  const browGeo = (s: number) => {
    const at = (t: number): [number, number, number] => [s * (t * 0.038 - 0.017), Math.sin(t * 2.5) * 0.0078, -t * t * 0.013],
      R = (t: number) => 0.0035 - 0.0022 * t,
      parts = [0, 0.25, 0.5, 0.75].map(t => limb(at(t), at(t + 0.25), R(t), R(t + 0.25)));
    return paint(sculpt(fuse(0.003, ...parts), [-0.03, -0.008, -0.022], [0.03, 0.016, 0.008], 0.0031), C('#4a1c0f'));
  };
  const browMat = painted(0.7),
    brows = [-1, 1].map(s => quiet(shape(browGeo(s), browMat)));
  const mouth = quiet(shape(lips(field), new THREE.MeshStandardMaterial({ color: LIPS, roughness: 0.32 })));

  const now: Look = { ...MOODS.stern, brow: [0, 0] };
  let nextBlink = 2,
    blink = -1,
    t = 0;
  const eye = { x: 0, y: 0 };
  return {
    root,
    mood: 'stern',
    gaze: { x: 0, y: 0 },
    talk: 0,
    blinkNow() {
      if (blink < 0) blink = 0;
    },
    update(dt, blinkIn) {
      t += dt;
      const want = MOODS[this.mood];
      for (const i of [0, 1] as const) now.brow[i] = damp(now.brow[i], want.brow[i], 9, dt);
      now.tilt = damp(now.tilt, want.tilt, 9, dt);
      now.lid = damp(now.lid, want.lid, 9, dt);
      now.smile = damp(now.smile, want.smile, 7, dt);
      this.talk = Math.max(0, this.talk - dt);
      const say = this.talk > 0 ? Math.max(0, Math.sin(t * 17) * 0.5 + Math.sin(t * 11.3) * 0.5) : 0;
      now.oh = damp(now.oh, Math.max(want.oh, say), 22, dt);
      if ((nextBlink -= dt) <= 0) {
        this.blinkNow();
        nextBlink = blinkIn();
      }
      let shut = 0;
      if (blink >= 0) {
        blink += dt;
        shut = Math.sin(Math.min(1, blink / 0.17) * Math.PI);
        if (blink > 0.17) blink = -1;
      }
      eye.x = damp(eye.x, this.gaze.x, 18, dt);
      eye.y = damp(eye.y, this.gaze.y, 18, dt);
      lids.rotation.x = mix(now.lid - eye.y * 0.25, 0.85, shut);
      pupils.position.set(eye.x * 0.0072, EYE[1] + eye.y * 0.006, EYE[2] + 0.0172 - Math.abs(eye.x) * 0.0022 - Math.abs(eye.y) * 0.0012);
      brows.forEach((b, i) => {
        const s = i * 2 - 1;
        b.position.set(s * 0.038, 0.0415 + now.brow[i as 0 | 1], 0.0925);
        b.rotation.z = s * now.tilt;
      });
      const m = mouth.morphTargetInfluences;
      if (m) {
        m[0] = now.smile * (1 - now.oh);
        m[1] = now.oh;
      }
    },
  };
}
