// Рука: плечо и предплечье постоянной длины, локоть находит себе место сам. Рукав — мягкая трубка со складками.
import * as THREE from 'three';
import type { ArmLike } from '../api.ts';
import { type Mats, withGrain } from '../materials.ts';
import { group } from '../kit.ts';
import { drape, paint, painted, shape, weld } from './sculpt.ts';
import { createHand, type Hand } from './hand.ts';
import { clamp, mix, smooth } from './pulse.ts';

const TAU = Math.PI * 2,
  UPPER = 0.56,
  FORE = 0.6,
  N = 34,
  M = 18,
  ROUND = 0.12; // на сколько метров скругляется локоть
const Y = new THREE.Vector3(0, 1, 0);

export class Arm implements ArmLike {
  root = group();
  hand: Hand;
  shoulder: THREE.Vector3;
  /** Длина руки относительно обычной: на телефоне плечи дальше от стола. */
  reach = 1;
  private side: number;
  private sleeve: THREE.Mesh;
  private patch: THREE.Mesh;
  private cuff: THREE.Mesh;
  // S плечо, E локоть, W запястье — в координатах тела
  private S = new THREE.Vector3();
  private E = new THREE.Vector3();
  private W = new THREE.Vector3();
  private a = new THREE.Vector3(); // направление плеча
  private b = new THREE.Vector3(); // направление предплечья
  private side3 = new THREE.Vector3(); // нормаль плоскости сгиба
  private bend = 0;
  private u = UPPER;
  private f = FORE;

  constructor(mats: Mats, side: number, fist: boolean, shoulder: THREE.Vector3) {
    this.side = side;
    this.shoulder = shoulder;
    this.hand = createHand(mats, side, fist);
    const cloth = mats.jacket,
      worn = withGrain(
        new THREE.MeshStandardMaterial({ color: '#7a5434', roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -1 }),
        'leather',
      );
    const flat = (n: number, m: number, uv: (u: number, v: number) => [number, number]) => drape(n, m, (u, v, p) => p.set(u, v, 0), uv);
    this.sleeve = shape(
      flat(N, M, (u, v) => [v * 1.6, u * 4]),
      cloth,
    );
    this.patch = shape(
      flat(10, 10, (u, v) => [u, v]),
      worn,
    );
    this.patch.castShadow = false;
    this.sleeve.frustumCulled = this.patch.frustumCulled = false;
    const linen = new THREE.Color(mats.shirt.color),
      ring = (pts: [number, number][]) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 24); // prettier-ignore
    this.cuff = shape(
      weld(
        paint(ring([[0.034, 0.012], [0.036, 0.004], [0.0455, 0.001], [0.0475, 0.006], [0.049, 0.075]]), linen), // prettier-ignore
        paint(ring([[0.0482, 0.0135], [0.0486, 0.0145], [0.0482, 0.0155]]), '#b9b3a6'), // prettier-ignore
        // запонка
        paint(new THREE.CylinderGeometry(0.0085, 0.0085, 0.006, 16).rotateX(Math.PI / 2).translate(0, 0.026, -0.05), '#d9a437'),
        paint(new THREE.CylinderGeometry(0.0055, 0.0055, 0.008, 12).rotateX(Math.PI / 2).translate(0, 0.026, -0.05), '#7c1719'),
      ),
      withGrain(painted(0.6), 'cotton'),
    );
    this.root.add(this.hand.root, this.sleeve, this.patch, this.cuff);
  }

  /** Точка рукава: s — метры от плеча, th — вокруг (0 — наружная сторона локтя). */
  private point(s: number, th: number, lift: number, out: THREE.Vector3): THREE.Vector3 {
    const { a, b, side3, bend, u } = this,
      L = u + this.f - 0.035,
      q = clamp((s - u + ROUND) / (2 * ROUND)),
      k = s < u - ROUND ? 0 : s > u + ROUND ? 1 : q;
    // ось: прямая, у локтя парабола, дальше снова прямая
    if (k === 0) out.copy(this.S).addScaledVector(a, s);
    else if (k === 1) out.copy(this.E).addScaledVector(b, s - u);
    else
      out
        .copy(this.E)
        .addScaledVector(a, -ROUND * (1 - k) ** 2)
        .addScaledVector(b, ROUND * k * k);
    tan.copy(a).lerp(b, k).normalize();
    outw.crossVectors(tan, side3); // наружу локтя
    const c = Math.cos(th),
      n = Math.sin(th),
      el = Math.exp(-(((s - u) / 0.11) ** 2)),
      inner = clamp(-c);
    let r = mix(0.112, 0.082, smooth(0, u, s));
    r = mix(r, 0.061, smooth(u, L, s));
    r += el * (0.006 + 0.012 * bend * clamp(c)); // локоть выпирает
    r += el * bend * inner * (0.011 * Math.sin(s * 145) - 0.006); // гармошка на сгибе
    r += 0.0032 * Math.sin(s * 46 + 1.7 * n + c) * smooth(0.05, 0.2, s); // мелкие заломы
    r -= 0.006 * Math.exp(-(((s - 0.085) / 0.009) ** 2)); // шов проймы
    r += 0.004 * Math.exp(-(((s - L + 0.012) / 0.012) ** 2)); // подгиб у манжеты
    if (s < 0.02) r *= Math.sqrt(clamp(1 - ((0.02 - s) / 0.125) ** 2)); // плечо закрыто скруглённой шапкой
    if (s > L - 0.001) r -= 0.006;
    return out.addScaledVector(outw, c * (r + lift)).addScaledVector(side3, n * (r + lift));
  }

  update(): void {
    const { S, E, W, a, b } = this,
      k = this.reach;
    this.u = UPPER * k;
    this.f = FORE * k;
    const root = this.root,
      max = (this.u + this.f) * 0.985;
    S.copy(this.shoulder).sub(root.position);
    inv.copy(root.quaternion).invert();
    S.applyQuaternion(inv); // всё дальше — в координатах руки
    W.copy(this.hand.wrist);
    const d = dir.copy(W).sub(S).length();
    dir.normalize();
    if (d > max) S.addScaledVector(dir, d - max); // не достаёт — наклоняется следом
    const len = Math.max(0.2, Math.min(d, max)),
      x = (this.u ** 2 - this.f ** 2 + len ** 2) / (2 * len),
      h = Math.sqrt(Math.max(1e-6, this.u ** 2 - x * x));
    pole.set(this.side * 0.95, -0.55, 0.15).applyQuaternion(inv);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    E.copy(S).addScaledVector(dir, x).addScaledVector(pole, h);
    a.copy(E).sub(S).normalize();
    b.copy(W).sub(E).normalize();
    this.side3.crossVectors(pole, dir).normalize();
    this.bend = clamp(1 - a.dot(b), 0, 1);
    this.cloth(this.sleeve, N, M, (u, v, p) => this.point(mix(-0.105, this.u + this.f - 0.034, u ** 0.96), (v + 0.5) * TAU, 0, p), true);
    this.cloth(this.patch, 10, 10, (u, v, p) => {
      const ang = v * TAU,
        rad = Math.sqrt(u) * (1 + 0.05 * Math.cos(ang * 2));
      this.point(this.u + 0.012 + Math.cos(ang) * rad * 0.085, Math.sin(ang) * rad * 0.62, 0.0035 - 0.004 * u ** 8, p);
    }, true); // prettier-ignore
    this.cuff.position.copy(W).addScaledVector(b, 0.004);
    dir.copy(b).negate();
    this.cuff.quaternion.setFromUnitVectors(Y, dir);
  }
  private cloth(m: THREE.Mesh, n: number, w: number, f: (u: number, v: number, p: THREE.Vector3) => void, closed: boolean): void {
    const g = m.geometry as THREE.BufferGeometry,
      pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= w; j++) {
        f(i / n, j / w, tmp);
        pos.setXYZ(i * (w + 1) + j, tmp.x, tmp.y, tmp.z);
      }
    pos.needsUpdate = true;
    g.computeVertexNormals();
    if (!closed) return;
    const nor = g.attributes.normal as THREE.BufferAttribute;
    for (let i = 0; i <= n; i++) {
      // сшить нормали на стыке кольца
      const p = i * (w + 1),
        q = p + w;
      tmp.set(nor.getX(p) + nor.getX(q), nor.getY(p) + nor.getY(q), nor.getZ(p) + nor.getZ(q)).normalize();
      nor.setXYZ(p, tmp.x, tmp.y, tmp.z);
      nor.setXYZ(q, tmp.x, tmp.y, tmp.z);
    }
  }
}
const tmp = new THREE.Vector3(),
  tan = new THREE.Vector3(),
  outw = new THREE.Vector3(),
  dir = new THREE.Vector3(),
  pole = new THREE.Vector3(),
  inv = new THREE.Quaternion();
