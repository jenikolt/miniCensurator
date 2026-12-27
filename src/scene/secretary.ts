import * as THREE from 'three';
import { mesh, box, cyl, ball, lathe, caps, group, bake } from './kit.ts';
import { ease } from '../core/tween.ts';

const std = (color, roughness = 0.7) => new THREE.MeshStandardMaterial({ color, roughness });

/** Секретарша: идёт, цокает, кладёт, забирает. Смотрит осуждающе. */
export class Secretary {
  constructor(mats, tweens, audio) {
    this.tweens = tweens;
    this.audio = audio;
    const skin = std('#efbf9f', 0.6),
      hair = std('#5a2a17', 0.45),
      blouse = std('#efe3ea'),
      skirt = std('#6b2338', 0.85),
      shoe = std('#1a1416', 0.25),
      lips = std('#b3182c', 0.35);
    this.root = group();
    this.torso = group();
    this.torso.add(
      mesh(
        lathe([
          [0, 0],
          [0.135, 0.0],
          [0.152, 0.1],
          [0.108, 0.27],
          [0.135, 0.42],
          [0.13, 0.5],
          [0.055, 0.57],
          [0.045, 0.62],
          [0, 0.62],
        ]),
        blouse,
        0,
        0.82,
        0,
      ),
    );
    this.torso.add(
      mesh(cyl(0.12, 0.13, 0.035), shoe, 0, 1.08, 0),
      mesh(
        lathe([
          [0, 0],
          [0.125, 0],
          [0.165, 0.18],
          [0.172, 0.27],
          [0.125, 0.47],
          [0, 0.47],
        ]),
        skirt,
        0,
        0.6,
        0,
      ),
    );
    for (const s of [-1, 1]) this.torso.add(mesh(box(0.05, 0.034, 0.018), lips, s * 0.028, 1.385, 0.06, 0, 0, s * 0.35)); // бантик
    this.torso.add(mesh(cyl(0.036, 0.042, 0.1), skin, 0, 1.46, 0));
    bake(this.torso);
    const h = (this.head = group());
    const face = mesh(ball(0.098, 28, 20), skin);
    face.scale.set(0.9, 1.12, 0.94);
    h.add(face);
    const cap = mesh(new THREE.SphereGeometry(0.11, 28, 16, 0, 7, 0, 1.55), hair, 0, 0.018, -0.014, -0.42);
    h.add(cap, mesh(ball(0.066), hair, 0, 0.135, -0.05), mesh(cyl(0.004, 0.004, 0.2, 6), lips, 0, 0.14, -0.05, 0, 0.4, 1.3));
    for (const s of [-1, 1]) {
      h.add(
        mesh(new THREE.TorusGeometry(0.0265, 0.004, 8, 24), shoe, s * 0.036, 0.012, 0.094),
        mesh(ball(0.0125, 12, 8), mats.white, s * 0.034, 0.01, 0.081),
        mesh(ball(0.0072, 10, 8), shoe, s * 0.034, 0.008, 0.091),
      );
      h.add(
        mesh(box(0.034, 0.006, 0.006, 0.002), hair, s * 0.036, 0.05, 0.088, 0, 0, s * 0.24),
        mesh(ball(0.01, 10, 8), mats.gold, s * 0.088, -0.035, 0.0),
        mesh(cyl(0.0025, 0.0025, 0.085, 6), shoe, s * 0.075, 0.014, 0.05, Math.PI / 2, 0, s * 0.35),
      );
    }
    h.add(mesh(box(0.024, 0.004, 0.004, 0.001), shoe, 0, 0.014, 0.097), mesh(ball(0.0125, 10, 8), skin, 0, -0.014, 0.096));
    const mouth = mesh(ball(0.017, 12, 8), lips, 0, -0.052, 0.079);
    mouth.scale.set(1.15, 0.42, 0.6);
    h.add(mouth);
    bake(h);
    h.position.y = 1.565;
    this.legs = [-1, 1].map(s => {
      const l = bake(
        group(
          mesh(cyl(0.05, 0.032, 0.62, 16), skin, 0, -0.33, 0),
          mesh(box(0.062, 0.04, 0.15, 0.018), shoe, 0, -0.665, 0.03),
          mesh(cyl(0.012, 0.007, 0.06, 8), shoe, 0, -0.665, -0.045),
        ),
      );
      l.position.set(s * 0.062, 0.7, 0);
      return l;
    });
    this.arms = [-1, 1].map(s => {
      const a = bake(
        group(
          mesh(ball(0.052), blouse),
          mesh(caps(0.036, 0.2), blouse, 0, -0.13, 0),
          mesh(caps(0.027, 0.2), skin, 0, -0.34, 0.03, -0.25),
          mesh(ball(0.032, 14, 10), skin, 0, -0.47, 0.065),
        ),
      );
      a.position.set(s * 0.165, 1.3, 0);
      a.rotation.z = s * 0.09;
      return a;
    });
    this.carry = group();
    this.carry.position.set(0, 1.02, 0.36);
    this.root.add(this.torso, h, ...this.legs, ...this.arms, this.carry);
    this.root.visible = false;
    this.phase = 0;
  }
  hold(on) {
    return this.tweens.run(0.3, e => this.arms.forEach(a => (a.rotation.x = -(on ? e : 1 - e) * 0.78)));
  }
  face(angle, time = 0.35) {
    const from = this.root.rotation.y,
      d = Math.atan2(Math.sin(angle - from), Math.cos(angle - from));
    return this.tweens.run(time, e => (this.root.rotation.y = from + d * e));
  }
  async walk(x, z, speed = 1.7) {
    const p = this.root.position,
      X = p.x,
      Z = p.z,
      dist = Math.hypot(x - X, z - Z);
    if (dist < 0.02) return;
    await this.face(Math.atan2(x - X, z - Z), 0.22);
    let step = Math.floor(this.phase / Math.PI);
    const start = this.phase;
    await this.tweens.run(
      dist / speed,
      e => {
        p.x = X + (x - X) * e;
        p.z = Z + (z - Z) * e;
        this.phase = start + ((e * dist) / 0.42) * Math.PI;
        const s = Math.sin(this.phase);
        this.legs[0].rotation.x = s * 0.42;
        this.legs[1].rotation.x = -s * 0.42;
        p.y = Math.abs(Math.cos(this.phase)) * 0.018;
        this.torso.rotation.z = s * 0.035;
        this.torso.rotation.y = s * 0.07;
        this.head.rotation.z = -s * 0.03;
        const n = Math.floor(this.phase / Math.PI);
        if (n !== step) {
          step = n;
          this.audio.step();
        }
      },
      ease.linear,
    );
    this.legs.forEach(l => (l.rotation.x = 0));
    p.y = 0;
    this.torso.rotation.set(0, 0, 0);
  }
  headTop() {
    return new THREE.Vector3(0, 1.84, 0).add(this.root.position);
  }
}
