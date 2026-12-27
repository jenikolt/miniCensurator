// Тело бюрократа: пузо, трещащая рубашка, несходящийся пиджак, руки и кресло под всем этим.
import * as THREE from 'three';
import { group } from './kit.ts';
import { TOP } from './desk.ts';
import type { Body } from './api.ts';
import type { Mats } from './materials.ts';
import { Rng } from '../core/rng.ts';
import { narrowness } from '../views.ts';
import { Arm } from './people/arm.ts';
import { createChair } from './people/chair.ts';
import { createTorso, NAVEL } from './people/torso.ts';
import { downLimit, upLimit, yawLimit } from './people/look.ts';
import { clamp, mix, pulse, smooth } from './people/pulse.ts';

export const HAND_REST = { x: 0.27, y: TOP + 0.004, z: 0.36 };
const aspect = () => innerWidth / Math.max(1, innerHeight);
/** Насколько можно повернуть голову сидя, рад. Пределы зависят от формы экрана: широкому краю раньше видно конец стены. */
export const LOOK = {
  get yaw(): number {
    return yawLimit(aspect());
  },
  up: upLimit,
  get down(): number {
    return downLimit(aspect());
  },
};

const LEFT = new THREE.Vector3(-0.3, TOP + 0.004, 0.4),
  LEFT_TURN = -0.25,
  BORED = 24; // столько секунд без дела до первой поправки пиджака

export function createBody(mats: Mats): Body {
  const root = group(),
    torso = createTorso(mats),
    chair = createChair(mats);
  const right = new Arm(mats, 1, true, new THREE.Vector3()),
    left = new Arm(mats, -1, false, new THREE.Vector3());
  root.add(chair, torso.root, right.root, left.root);
  right.root.position.set(HAND_REST.x, HAND_REST.y, HAND_REST.z);

  const state = { t: 0, fat: 1 },
    rng = new Rng(1251);
  let narrow = 0,
    tapIn = 3,
    tap = -1, // секунды от начала дроби, −1 — тихо
    beats = 2,
    idle = 0,
    fuss = -1, // секунды от начала возни с животом
    moving = false;
  const seen = new THREE.Vector3().copy(right.root.position);

  const shoulders = () => {
    for (const [arm, s] of [
      [right, 1],
      [left, -1],
    ] as const)
      // prettier-ignore
      arm.shoulder
        .set(s * 0.47, mix(1.26, 1.32, narrow), mix(1.42, 1.68, narrow))
        .sub(NAVEL)
        .multiply(torso.root.scale)
        .add(NAVEL);
  };
  const fit = () => {
    const n = narrowness(aspect());
    if (n === narrow) return;
    narrow = n;
    torso.fit(n);
    chair.position.z = 0.34 * n;
    right.reach = left.reach = 1 + 0.19 * n;
  };
  const from = new THREE.Quaternion(),
    onBelly = new THREE.Object3D(),
    up = new THREE.Vector3();
  const layLeft = () => {
    left.root.position.copy(LEFT);
    left.root.rotation.set(0, LEFT_TURN, 0);
  };
  /** Левая рука идёт к животу, похлопывает его и возвращается: t от 0 до 1. */
  const pat = (t: number) => {
    const go = smooth(0, 0.24, t) * (1 - smooth(0.78, 1, t)),
      hit = t > 0.24 && t < 0.78 ? Math.abs(Math.sin((t - 0.24) * 17.5)) : 1;
    layLeft();
    from.copy(left.root.quaternion);
    torso.surface.stick(onBelly, -0.2, 0.7, 0.012 + 0.03 * hit);
    onBelly.rotateX(Math.PI / 2).rotateY(2.2);
    onBelly.position.multiply(torso.root.scale).add(NAVEL);
    left.root.position.lerp(onBelly.position, go);
    left.root.position.addScaledVector(up.set(-0.25, 0.8, 0), Math.sin(go * Math.PI) * 0.12);
    left.root.quaternion.slerpQuaternions(from, onBelly.quaternion, go);
  };
  // рука движется сама по себе, вне планировщика: просим тени обновиться
  left.hand.root.onBeforeRender = renderer => {
    if (moving) renderer.shadowMap.needsUpdate = true;
  };

  const breathe = () => {
    const s = Math.sin(state.t * 1.5) * 0.012; // дышит. С трудом.
    torso.root.scale.set(state.fat * (1 + s * 0.6), state.fat * (1 + s), state.fat * (1 + s));
    shoulders();
  };
  const reset = () => {
    idle = 0;
    tap = fuss = -1;
    for (let f = 0; f < 4; f++) left.hand.lift(f, 0);
    layLeft();
    breathe();
    left.update();
    right.update();
  };
  fit();
  reset();

  return {
    root,
    belly: { root: torso.root, buttons: torso.buttons },
    right,
    left,
    state,
    reset,
    update(dt) {
      state.t += dt;
      fit();
      breathe();
      torso.crumbs.visible = state.fat > 1.03;
      idle = seen.distanceToSquared(right.root.position) > 1e-6 ? 0 : idle + dt;
      seen.copy(right.root.position);
      // дробь пальцами: от мизинца к указательному
      if (tap < 0 && fuss < 0 && (tapIn -= dt) <= 0) {
        tap = 0;
        beats = rng.int(2, 4);
      }
      if (tap >= 0) {
        tap += dt;
        for (let f = 0; f < 4; f++) {
          const local = tap - (3 - f) * 0.075,
            on = local > 0 && local < beats * 0.42;
          left.hand.lift(f, on ? clamp(Math.sin((local / 0.42) * Math.PI * 2)) : 0);
        }
        if (tap > beats * 0.42 + 0.3) {
          tap = -1;
          tapIn = rng.float(4, 11);
        }
      }
      if (fuss < 0 && tap < 0 && idle > BORED) {
        fuss = 0;
        idle = 0;
      }
      moving = fuss >= 0;
      if (moving) {
        fuss += dt;
        pat(Math.min(1, fuss / 3.4));
        if (fuss >= 3.4) fuss = -1;
      }
      left.update();
      right.update();
      pulse(dt);
    },
  };
}
