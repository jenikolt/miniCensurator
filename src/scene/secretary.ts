// Секретарша: идёт, цокает, кладёт, забирает. Смотрит осуждающе, но всё понимает.
import * as THREE from 'three';
import { group } from './kit.ts';
import type { Mats } from './materials.ts';
import type { Audio } from '../core/audio.ts';
import { ease, type Tweens } from '../core/tween.ts';
import { Rng } from '../core/rng.ts';
import { createFace, type Face, type Mood } from './people/face.ts';
import { createFigure, type Figure } from './people/figure.ts';
import { clamp, damp, mix, onPulse, smooth } from './people/pulse.ts';

const RAISED = 0.78, // так игра поднимает руки (arms[i].rotation.x = −0.78)
  STEP = 0.37, // длина шага: юбка узкая
  HEAD_Y = 1.555;
const BOSS = new THREE.Vector3(0, 1.6, 1.4); // глаза Пал Палыча
type Eyes = 'boss' | 'sheet' | 'ahead';
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export class Secretary {
  root = group();
  carry = group();
  /** Плечи: игра задаёт rotation.x, локти и папка подстраиваются сами. */
  arms: THREE.Object3D[];
  private tweens: Tweens;
  private audio: Audio;
  private figure: Figure;
  private face3: Face;
  private head = group();
  private rng = new Rng(1974);
  private phase = 0;
  private stride = 0; // 0 стоит … 1 идёт
  private walking = false;
  private eyes: Eyes = 'ahead';
  private eyesFor = 0;
  private t = 0;
  private look = { yaw: 0, pitch: 0 };

  constructor(mats: Mats, tweens: Tweens, audio: Audio) {
    this.tweens = tweens;
    this.audio = audio;
    const f = (this.figure = createFigure(mats));
    this.face3 = createFace();
    this.arms = f.arms;
    this.head.add(this.face3.root);
    this.head.position.y = HEAD_Y;
    this.head.rotation.order = 'YXZ';
    f.torso.add(...f.arms, this.head);
    this.carry.position.set(0, 1.02, 0.36);
    this.root.add(f.torso, f.hips, ...f.thighs, f.folder, this.carry);
    this.root.visible = false;
    onPulse(dt => this.live(dt));
  }

  // ─────────── что зовёт игра ───────────
  hold(on: boolean): Promise<void> {
    return this.tweens.run(0.3, e => this.arms.forEach(a => (a.rotation.x = -(on ? e : 1 - e) * RAISED)));
  }
  face(angle: number, time = 0.35): Promise<void> {
    const from = this.root.rotation.y,
      d = wrap(angle - from);
    if (angle === 0 && this.root.position.z > -1.5) {
      // подошла к столу: сейчас скажет
      this.face3.talk = 1.7;
      this.watch('boss', 1.6, this.rng.pick<Mood>(['stern', 'doubt', 'warm']));
    }
    return this.tweens.run(time, e => (this.root.rotation.y = from + d * e));
  }
  async walk(x: number, z: number, speed = 1.7): Promise<void> {
    const p = this.root.position,
      X = p.x,
      Z = p.z,
      dist = Math.hypot(x - X, z - Z);
    if (dist < 0.02) return;
    if (Z > -1.5 && z < -3) await this.linger();
    await this.face(Math.atan2(x - X, z - Z), 0.24);
    const start = Math.round(this.phase / Math.PI) * Math.PI;
    let step = Math.round(start / Math.PI);
    this.walking = true;
    await this.tweens.run(
      dist / speed,
      e => {
        p.x = X + (x - X) * e;
        p.z = Z + (z - Z) * e;
        this.phase = start + ((e * dist) / STEP) * Math.PI;
        const n = Math.floor(this.phase / Math.PI + 0.5); // каблук — на самом широком шаге
        if (n !== step) {
          step = n;
          this.audio.step();
        }
      },
      ease.linear,
    );
    this.walking = false;
  }
  headTop(): THREE.Vector3 {
    return new THREE.Vector3(0, 1.84, 0).add(this.root.position);
  }

  // ─────────── характер ───────────
  /** Перед уходом задержаться и посмотреть. Иногда — с сочувствием. */
  private async linger(): Promise<void> {
    this.watch('boss', 1.5, this.rng.pick<Mood>(['doubt', 'doubt', 'warm', 'stern']));
    await this.tweens.wait(0.3);
    this.face3.blinkNow();
    await this.tweens.wait(0.35);
  }
  private watch(eyes: Eyes, seconds: number, mood: Mood): void {
    this.eyes = eyes;
    this.eyesFor = seconds;
    this.face3.mood = mood;
  }
  /** Сколько поднята ноша: 0 — руки опущены, 1 — несёт перед собой. */
  private get load(): number {
    return clamp(-this.arms[0]!.rotation.x / RAISED);
  }
  private live(dt: number): void {
    if (!this.root.visible) {
      this.walking = false;
      this.stride = 0;
      return;
    }
    this.t += dt;
    const { figure: f, rng } = this,
      load = this.load;
    // куда смотреть дальше
    if ((this.eyesFor -= dt) <= 0) {
      if (this.walking) this.watch('ahead', rng.float(0.7, 1.4), this.rng.chance(0.2) ? 'doubt' : 'stern');
      else if (load > 0.5 && this.eyes !== 'sheet')
        this.watch('sheet', rng.float(0.8, 1.5), rng.pick<Mood>(['doubt', 'shock', 'warm', 'stern']));
      else this.watch('boss', rng.float(0.9, 1.9), rng.pick<Mood>(['stern', 'doubt']));
    }
    this.stride = damp(this.stride, this.walking ? 1 : 0, 14, dt);
    const k = this.stride,
      s = Math.sin(this.phase),
      c = Math.cos(this.phase);
    // ноги: бедро вперёд, у догоняющей ноги согнуто колено
    f.thighs.forEach((leg, i) => {
      const w = i ? -s : s,
        v = i ? -c : c; // скорость переноса
      leg.rotation.x = -w * 0.21 * k;
      f.shins[i]!.rotation.x = (Math.max(0, v) * 0.75 + 0.06) * k;
      leg.position.y = 0.8 + Math.max(0, v) * 0.012 * k;
    });
    const sway = Math.sin(this.t * 1.1) * 0.008 * (1 - k); // стоя переносит вес
    f.hips.scale.z = 1 + Math.abs(s) * 0.2 * k;
    f.hips.rotation.set(0, s * 0.13 * k, c * 0.035 * k + sway);
    f.torso.rotation.set(0.035 * k, -s * 0.085 * k, -c * 0.018 * k - sway * 0.6);
    pivot(f.hips);
    pivot(f.torso);
    f.torso.scale.y = 1 + Math.sin(this.t * 2.1) * 0.0022;
    this.root.position.y = Math.abs(c) * 0.016 * k;
    // руки: встречный мах, пока свободны; локти догибаются под ношу
    f.arms.forEach((a, i) => {
      const side = i * 2 - 1,
        free = (1 - load) * k * (i ? 0.35 : 1);
      a.rotation.z = side * mix(i ? 0.24 : 0.11, 0.035, load);
      a.children[0]!.rotation.x = 0;
      const swing = (i ? s : -s) * 0.42 * free;
      f.forearms[i]!.rotation.x = -mix(0.16 + Math.max(0, -swing) * 0.9, 0.4, load);
      a.position.z = -swing * 0.03;
      a.rotation.y = 0;
      swingArm(a, swing);
    });
    // папка: под мышкой или подносом
    const lift = smooth(0.1, 0.95, load);
    f.folder.position.set(mix(0.217, 0, lift), mix(0.9, 1.018, lift) + Math.sin(lift * Math.PI) * 0.05, mix(0.035, 0.36, lift));
    f.folder.rotation.set(0, 0, mix(Math.PI / 2 + 0.2, 0, lift));
    this.turnHead(dt, k, s);
    this.face3.update(dt, () => rng.float(1.6, 4.8));
  }
  private turnHead(dt: number, k: number, s: number): void {
    let yaw = 0,
      pitch = 0.03;
    if (this.eyes === 'boss') {
      const p = this.root.position;
      yaw = wrap(Math.atan2(BOSS.x - p.x, BOSS.z - p.z) - this.root.rotation.y);
      yaw = Math.abs(yaw) > 2.2 ? 0 : clamp(yaw, -1.05, 1.05);
      pitch = -0.02;
    } else if (this.eyes === 'sheet') pitch = 0.42;
    this.look.yaw = damp(this.look.yaw, yaw, 7, dt);
    this.look.pitch = damp(this.look.pitch, pitch, 7, dt);
    const g = this.face3.gaze;
    g.x = clamp((yaw - this.look.yaw) * 1.6, -1, 1); // глаза опережают голову
    g.y = clamp(-(pitch - this.look.pitch) * 2.5 - (this.eyes === 'sheet' ? 0.75 : 0), -1, 1);
    this.head.rotation.set(this.look.pitch, this.look.yaw + s * 0.07 * k, (this.face3.mood === 'doubt' ? 0.07 : 0) - s * 0.02 * k);
  }
}
const WAIST = new THREE.Vector3(0, 0.98, 0),
  shift = new THREE.Vector3();
/** Поворот вокруг пояса, а не вокруг пола. */
function pivot(o: THREE.Object3D): void {
  o.position.copy(WAIST).sub(shift.copy(WAIST).applyEuler(o.rotation));
}
/** Мах добавляется к детям плеча: сам rotation.x принадлежит игре. */
function swingArm(arm: THREE.Object3D, angle: number): void {
  const inner = arm.children[0]!,
    fore = arm.children[1]!;
  inner.rotation.x = angle;
  fore.position.set(0, -Math.cos(angle) * 0.235, -Math.sin(angle) * 0.235);
  fore.rotation.x += angle;
}
