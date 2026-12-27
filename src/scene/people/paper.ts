// Бумага и рама: лист живо гнётся на ходу и ложится точно в форму покоя, рама — профиль с уголками.
import * as THREE from 'three';
import { ball } from '../kit.ts';
import { DOC } from '../desk.ts';
import { put, weld } from './sculpt.ts';
import { clamp, damp } from './pulse.ts';

const NX = 12,
  NZ = 17;

/** Лист в покое: чуть помят, правый верхний угол загнут. x, z — доли листа от −0.5 до 0.5. */
function rest(x: number, z: number): number {
  const curl = Math.max(0, x - z - 0.7) / 0.3,
    dog = Math.max(0, z - x - 0.86) / 0.14;
  return 0.0012 * Math.sin(x * 9 + z * 6) + 0.0011 + 0.021 * curl * curl + 0.005 * dog * dog;
}
/** Изгиб листа по движению. Когда лист лёг, форма снова ровно rest(): печать попадает точно. */
export class Flutter {
  geo: THREE.PlaneGeometry;
  private was: THREE.Vector3 | null = null;
  private now = new THREE.Vector3();
  private v = new THREE.Vector3();
  private q = new THREE.Quaternion();
  private curl = 0;
  private droop = 0;
  private dir = new THREE.Vector2(0, 1);
  private t = 0;

  constructor() {
    this.geo = new THREE.PlaneGeometry(DOC.w, DOC.h, NX, NZ).rotateX(-Math.PI / 2) as THREE.PlaneGeometry;
    this.shape();
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 0.32); // с запасом на изгиб
  }
  /** strength — свобода листа: в стопке на папке бумага шевелится меньше. */
  update(dt: number, owner: THREE.Object3D, strength: number): void {
    if (dt <= 0) return;
    owner.getWorldPosition(this.now);
    const v = this.v
      .copy(this.now)
      .sub((this.was ??= this.now.clone()))
      .divideScalar(dt);
    this.was.copy(this.now);
    if (v.length() > 8) v.set(0, 0, 0); // переставили, а не перенесли
    if (v.lengthSq() < 1e-6 && !this.curl && !this.droop) return;
    v.applyQuaternion(owner.getWorldQuaternion(this.q).invert());
    const flat = Math.hypot(v.x, v.z);
    if (flat > 0.05) this.dir.lerp({ x: v.x / flat, y: v.z / flat }, 1 - Math.exp(-12 * dt));
    this.curl = damp(this.curl, clamp(flat * 0.06, 0, 0.06) * strength, 9, dt);
    this.droop = damp(this.droop, clamp(v.y * 0.09, -0.05, 0.05) * strength, 11, dt);
    if (flat < 0.02 && this.curl < 4e-4) this.curl = 0;
    if (Math.abs(v.y) < 0.02 && Math.abs(this.droop) < 4e-4) this.droop = 0;
    this.t += dt;
    this.shape();
  }
  private shape(): void {
    const p = this.geo.attributes.position as THREE.BufferAttribute,
      { curl, droop, dir, t } = this;
    for (let i = 0; i < p.count; i++) {
      const x = (i % (NX + 1)) / NX - 0.5,
        z = Math.floor(i / (NX + 1)) / NZ - 0.5,
        s = x * dir.x * 0.7 + z * dir.y;
      p.setY(
        i,
        rest(x, z) + curl * (4 * s * s * (s < 0 ? 1.35 : 0.8) + 0.16 * (1 + Math.sin(s * 11 + t * 21))) - droop * 4 * (z * z + x * x * 0.5),
      );
    }
    p.needsUpdate = true;
    this.geo.computeVertexNormals();
  }
}

/** Рама: профиль багета, пущенный по кругу с усами на углах, накладки по углам и серединам. */
export function frameGeometry(): THREE.BufferGeometry {
  // [наружу от края картины, высота]
  const profile: [number, number][] = [[-0.005, 0.0092], [-0.005, 0.0122], [-0.0025, 0.0135], [0, 0.0118], [0.0035, 0.0118], [0.0055, 0.0168], [0.0085, 0.0184], [0.0102, 0.0165], [0.0106, 0.004], [0.0092, 0]]; // prettier-ignore
  const pos: number[] = [],
    uv: number[] = [],
    corner = (k: number, o: number, y: number): [number, number, number] => [
      [-1, 1, 1, -1][k % 4]! * (DOC.w / 2 + o),
      y,
      [-1, -1, 1, 1][k % 4]! * (DOC.h / 2 + o),
    ];
  for (let k = 0; k < 4; k++)
    for (let i = 1; i < profile.length; i++) {
      const [a, b] = [profile[i - 1]!, profile[i]!],
        p = [corner(k, ...a), corner(k + 1, ...a), corner(k, ...b), corner(k + 1, ...b)] as const;
      for (const j of [0, 1, 2, 1, 3, 2] as const) {
        pos.push(...p[j]);
        uv.push(p[j][0] * 3, p[j][2] * 3);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  const bits: THREE.BufferGeometry[] = [];
  const W = DOC.w / 2 + 0.004,
    H = DOC.h / 2 + 0.004;
  for (const [x, z] of [
    [-W, -H],
    [W, -H],
    [W, H],
    [-W, H],
  ] as const) {
    bits.push(put(ball(1, 12, 6), x, 0.0135, z, 0, 0, 0, 0.0092, 0.0055, 0.0092));
    for (const [dx, dz] of [
      [-Math.sign(x), 0],
      [0, -Math.sign(z)],
    ] as const)
      // prettier-ignore
      for (const n of [1, 2]) bits.push(put(ball(1, 10, 6), x + dx * n * 0.0125, 0.0138, z + dz * n * 0.0125, 0, 0, 0, dx ? 0.0085 / n : 0.0058, 0.0045, dz ? 0.0085 / n : 0.0058));
  }
  return weld(g, ...bits);
}
