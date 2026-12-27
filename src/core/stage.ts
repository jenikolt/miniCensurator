import * as THREE from 'three';
import { installShade, light, ROOM } from './shade.ts';

type XYZ = readonly [number, number, number];
export interface View {
  pos: XYZ;
  target: XYZ;
  fov: number;
  /** Сдвиг центра кадра в долях экрана. */
  ox?: number;
  oy?: number;
}
interface Pose {
  pos: THREE.Vector3;
  target: THREE.Vector3;
  fov: number;
  ox: number;
  oy: number;
}

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Ключи дня: час в долях, цвета и силы. Между ключами — плавно. */
interface Hour {
  t: number;
  sun: [string, number];
  sky: [string, number];
  ground: string;
  env: number;
  ceiling: number;
  lamp: number;
  /** Пятно солнца: цвет, сила и точка, куда светит центр окна. */
  spot: [string, number];
  at: XYZ;
  sheet: string;
  /** Отсвет камина. */
  fire: number;
}
const DAY: Hour[] = [
  { t: 0, sun: ['#ffe2ba', 2.1], sky: ['#eeebe8', 0.95], ground: '#6a4f3a', env: 0.62, ceiling: 4.5, lamp: 1.0, spot: ['#ffc784', 10], at: [-0.75, 1.0, -4.1], sheet: '#e2dccf', fire: 0.5 },
  { t: 0.2, sun: ['#ffeaca', 2.5], sky: ['#f1f1f0', 1.1], ground: '#6d543f', env: 0.72, ceiling: 4, lamp: 0.8, spot: ['#ffdcaa', 11], at: [-0.9, 0.1, -3.7], sheet: '#e3dfd5', fire: 0.35 },
  { t: 0.45, sun: ['#fff3e0', 2.8], sky: ['#f0f3f6', 1.25], ground: '#705a46', env: 0.8, ceiling: 3.4, lamp: 0.6, spot: ['#fff0d6', 12], at: [-1.35, 0, -2.75], sheet: '#e4e1d9', fire: 0.3 },
  { t: 0.7, sun: ['#ffe0b2', 2.4], sky: ['#f3e8da', 1.05], ground: '#68503c', env: 0.66, ceiling: 4, lamp: 0.9, spot: ['#ffca86', 12], at: [0.2, 0, -2.35], sheet: '#e3dccd', fire: 0.5 },
  { t: 0.87, sun: ['#ffa86c', 1.4], sky: ['#c7a79a', 0.72], ground: '#523a2e', env: 0.42, ceiling: 3.6, lamp: 3, spot: ['#ff9450', 9], at: [3.1, 0.75, -2.3], sheet: '#e5dbc9', fire: 1.1 },
  { t: 0.95, sun: ['#c08a90', 0.6], sky: ['#8a84a6', 0.62], ground: '#40302e', env: 0.28, ceiling: 2.8, lamp: 4.8, spot: ['#f0643c', 2], at: [3.1, 1.35, -2.1], sheet: '#e5dac5', fire: 1.7 },
  { t: 1, sun: ['#8c8fc0', 0.45], sky: ['#737bab', 0.58], ground: '#392c2c', env: 0.22, ceiling: 2.4, lamp: 5.6, spot: ['#d0503c', 0], at: [3.1, 1.5, -2.0], sheet: '#e4d8c0', fire: 2 },
]; // prettier-ignore

/** Крошечный кабинет для отражений: окно, обои, дуб, потолок. Латунь и лак отражают его, а не пустую студию. */
function roomReflections(r: THREE.WebGLRenderer): THREE.Texture {
  const s = new THREE.Scene(),
    junk: { dispose(): void }[] = [];
  const add = (w: number, h: number, color: string, k: number, pos: XYZ, rx = 0, ry = 0) => {
    const g = new THREE.PlaneGeometry(w, h),
      m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }),
      o = new THREE.Mesh(g, m);
    o.position.set(...pos);
    o.rotation.set(rx, ry, 0);
    s.add(o);
    junk.push(g, m);
  };
  const Q = Math.PI / 2;
  // центр съёмки — над столом, на высоте метра
  add(6.2, 6.5, '#6e5544', 0.5, [0, -1, -0.8], Q);
  add(6.2, 6.5, '#f0e8da', 1.1, [0, 2.05, -0.8], Q);
  for (const [w, x, z, ry] of [[6.2, 0, -4.1, 0], [6.2, 0, 2.4, 0], [6.5, -3.1, -0.8, Q], [6.5, 3.1, -0.8, Q]] as const) {
    add(w, 2.1, '#9aa288', 0.85, [x, 1, z], 0, ry);
    add(w, 0.95, '#6e4d36', 0.5, [x, -0.52, z], 0, ry);
  } // prettier-ignore
  add(0.7, 1.4, '#fff2e0', 9, [-3.05, 0.65, -2.2], 0, Q);
  add(0.7, 1.4, '#fff2e0', 9, [-3.05, 0.65, -1.4], 0, Q);
  add(0.6, 0.6, '#ffdca0', 8, [0, 1.75, -2.2], Q);
  add(2.4, 1.1, '#fff0d8', 1.6, [0, 1.95, 1.2], Q); // мягкий верхний блик на предметах стола
  const p = new THREE.PMREMGenerator(r),
    tex = p.fromScene(s, 0.035, 0.1, 20).texture;
  p.dispose();
  junk.forEach(j => j.dispose());
  return tex;
}

/** Рендерер, свет, камера с плавными ракурсами и контроль нагрузки. */
export class Stage {
  readonly canvas: HTMLCanvasElement;
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(60, 1, 0.05, 30);
  readonly maxAniso: number;
  readonly hemi = new THREE.HemisphereLight('#fff2dc', '#4a3524', 0.9);
  readonly sun = new THREE.DirectionalLight('#fff0d0', 2.4);
  readonly lamp = new THREE.PointLight('#ffcf98', 1.6, 5, 1.15);
  readonly ceiling = new THREE.PointLight('#ffecd0', 9, 9, 1.4);
  cur: Pose = { pos: V(0, 1.6, 1.3), target: V(0, 0.7, -1.2), fov: 60, ox: 0, oy: 0 };
  goal: Pose = this.cur;
  look = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0 };
  shake = 0;
  speed = 5;
  moving = false;
  ratio = Math.min(window.devicePixelRatio || 1, 2);
  w = 1;
  h = 1;
  private slow: number[] = [];
  private lampOn = true;
  private day = -1;
  private readonly ca = new THREE.Color();
  private readonly cb = new THREE.Color();
  private readonly dir = V(0, 0, 0);

  constructor(canvas: HTMLCanvasElement) {
    installShade();
    this.canvas = canvas;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true }));
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false; // тени пересчитываем только когда что-то двигалось
    r.shadowMap.needsUpdate = true;
    this.maxAniso = Math.min(8, r.capabilities.getMaxAnisotropy());

    const { scene, sun } = this;
    scene.background = new THREE.Color('#1b1512');
    scene.environment = roomReflections(r);

    sun.position.set(-3.6, 4.2, 2.2);
    sun.target.position.set(0.1, 0.7, -0.6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 0.5, far: 11 });
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.02;
    sun.shadow.radius = 3;
    this.ceiling.position.set(0, 2.55, -2.2);
    scene.add(this.hemi, sun, sun.target, this.lamp, this.ceiling);
    // Скрытый источник меняет число ламп, и three пересобирает все шейдеры: кадр замирает.
    // Поэтому выключатель гасит силу света, а не видимость.
    Object.defineProperty(this.lamp, 'visible', {
      get: () => true,
      set: (on: boolean) => {
        this.lampOn = on;
        this.day = -1;
      },
    });
    this.setDaylight(0);
  }

  resize(): void {
    this.w = Math.max(1, window.innerWidth);
    this.h = Math.max(1, window.innerHeight);
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(this.w, this.h, false);
    this.camera.aspect = this.w / this.h;
    light[10] = this.canvas.width;
    light[11] = this.canvas.height;
  }

  /** ox/oy — сдвиг центра кадра в долях экрана. */
  setView(view: View, instant = false): void {
    this.goal = { ox: 0, oy: 0, ...view, pos: V(...view.pos), target: V(...view.target) };
    this.look.tYaw = this.look.tPitch = 0;
    if (instant) this.cur = { ...this.goal, pos: this.goal.pos.clone(), target: this.goal.target.clone() };
    this.moving = true;
  }

  dirtyShadows(): void {
    this.renderer.shadowMap.needsUpdate = true;
  }

  updateCamera(dt: number): void {
    const c = this.cur,
      g = this.goal,
      k = 1 - Math.exp(-this.speed * dt),
      l = this.look;
    if (c !== g) {
      c.pos.lerp(g.pos, k);
      c.target.lerp(g.target, k);
      for (const key of ['fov', 'ox', 'oy'] as const) c[key] = lerp(c[key], g[key], k);
    }
    l.yaw = lerp(l.yaw, l.tYaw, k);
    l.pitch = lerp(l.pitch, l.tPitch, k);
    this.moving =
      c.pos.distanceTo(g.pos) + c.target.distanceTo(g.target) > 0.002 ||
      Math.abs(l.yaw - l.tYaw) + Math.abs(l.pitch - l.tPitch) > 0.001 ||
      this.shake > 0.001;

    const cam = this.camera;
    cam.position.copy(c.pos);
    cam.lookAt(c.target);
    cam.rotateOnWorldAxis(THREE.Object3D.DEFAULT_UP, l.yaw);
    cam.rotateX(l.pitch);
    if (this.shake > 0.001) {
      cam.position.y -= Math.random() * this.shake * 0.03;
      cam.rotateZ((Math.random() - 0.5) * this.shake * 0.03);
      this.shake *= Math.exp(-14 * dt);
    }
    cam.fov = c.fov;
    cam.setViewOffset(this.w, this.h, -c.ox * this.w, -c.oy * this.h, this.w, this.h);
  }

  /** Если кадры стабильно медленные — снижаем разрешение, а не частоту. */
  adapt(ms: number): void {
    if (ms > 250) return;
    this.slow.push(ms);
    if (this.slow.length < 45) return;
    const avg = this.slow.reduce((a, b) => a + b) / this.slow.length;
    this.slow.length = 0;
    if (avg <= 26) return;
    if (this.ratio < 1.3) light[19] = 1; // дальше мельчить некуда: отключаем фактуры
    if (this.ratio > 0.8) {
      this.ratio = Math.max(0.75, this.ratio * 0.8);
      this.resize();
    }
  }

  render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  /** Свет дня: t = 0 утро … 1 вечер. */
  setDaylight(t: number): void {
    t = clamp01(t);
    if (Math.abs(t - this.day) < 0.0002) return;
    this.day = t;
    let i = 1;
    while (i < DAY.length - 1 && DAY[i]!.t < t) i++;
    const a = DAY[i - 1]!,
      b = DAY[i]!,
      k = clamp01((t - a.t) / (b.t - a.t)),
      { ca, cb } = this;
    const mix = (x: string, y: string) => ca.set(x).lerp(cb.set(y), k);
    this.sun.color.copy(mix(a.sun[0], b.sun[0]));
    this.sun.intensity = lerp(a.sun[1], b.sun[1], k);
    this.hemi.color.copy(mix(a.sky[0], b.sky[0]));
    this.hemi.groundColor.copy(mix(a.ground, b.ground));
    this.hemi.intensity = lerp(a.sky[1], b.sky[1], k);
    this.scene.environmentIntensity = lerp(a.env, b.env, k);
    this.ceiling.intensity = lerp(a.ceiling, b.ceiling, k);
    this.lamp.intensity = this.lampOn ? lerp(a.lamp, b.lamp, k) : 0;

    const { x, win } = ROOM;
    this.dir.set(lerp(a.at[0], b.at[0], k) + x, lerp(a.at[1], b.at[1], k) - 1.62, lerp(a.at[2], b.at[2], k) - win.midZ).normalize();
    this.dir.toArray(light, 0);
    mix(a.spot[0], b.spot[0])
      .multiplyScalar(lerp(a.spot[1], b.spot[1], k))
      .toArray(light, 4);
    light[9] = 0.3;
    ca.set('#ff7a36')
      .multiplyScalar(lerp(a.fire, b.fire, k))
      .toArray(light, 16);
    mix(a.sheet, b.sheet).multiplyScalar(1.18).toArray(light, 12);
    // чего ждать от света на столе без тени: по этой мере лист отличает тень от вечера
    light[15] = 0.62 * ((this.sun.intensity * 0.62 + this.hemi.intensity * 0.8) / Math.PI + this.scene.environmentIntensity * 0.5);
  }

  /** Точка в мире → пиксели экрана. */
  project(v: THREE.Vector3): { x: number; y: number; front: boolean } {
    const p = v.clone().project(this.camera);
    return { x: (p.x * 0.5 + 0.5) * this.w, y: (-p.y * 0.5 + 0.5) * this.h, front: p.z < 1 };
  }
}
