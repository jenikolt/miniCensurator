import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, t) => a + (b - a) * t;

/** Рендерер, свет, камера с плавными ракурсами и контроль нагрузки. */
export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true }));
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false; // тени пересчитываем только когда что-то двигалось
    r.shadowMap.needsUpdate = true;
    this.maxAniso = Math.min(8, r.capabilities.getMaxAnisotropy());

    const scene = (this.scene = new THREE.Scene());
    scene.background = new THREE.Color('#1b1512');
    const pmrem = new THREE.PMREMGenerator(r);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.32;
    pmrem.dispose();

    this.hemi = new THREE.HemisphereLight('#fff2dc', '#4a3524', 0.9);
    this.sun = new THREE.DirectionalLight('#fff0d0', 2.4);
    this.sun.position.set(-3.6, 4.2, 2.2);
    this.sun.target.position.set(0.1, 0.7, -0.6);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    Object.assign(this.sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 0.5, far: 11 });
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.02;
    this.sun.shadow.radius = 3;
    this.lamp = new THREE.PointLight('#ffc87a', 1.6, 3.2, 1.6);
    this.ceiling = new THREE.PointLight('#ffe2b0', 9, 9, 1.6);
    this.ceiling.position.set(0, 2.9, -2.2);
    scene.add(this.hemi, this.sun, this.sun.target, this.lamp, this.ceiling);

    this.camera = new THREE.PerspectiveCamera(60, 1, 0.05, 30);
    this.cur = { pos: V(0, 1.6, 1.3), target: V(0, 0.7, -1.2), fov: 60, ox: 0, oy: 0 };
    this.goal = this.cur;
    this.look = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0 };
    this.shake = 0;
    this.speed = 5;
    this.ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.slow = [];
  }

  resize() {
    this.w = Math.max(1, window.innerWidth);
    this.h = Math.max(1, window.innerHeight);
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(this.w, this.h, false);
    this.camera.aspect = this.w / this.h;
  }

  /** view: {pos:[], target:[], fov, ox, oy}; ox/oy — сдвиг центра кадра в долях экрана. */
  setView(view, instant = false) {
    this.goal = { ox: 0, oy: 0, ...view, pos: V(...view.pos), target: V(...view.target) };
    this.look.tYaw = this.look.tPitch = 0;
    if (instant) this.cur = { ...this.goal, pos: this.goal.pos.clone(), target: this.goal.target.clone() };
    this.moving = true;
  }

  dirtyShadows() {
    this.renderer.shadowMap.needsUpdate = true;
  }

  updateCamera(dt) {
    const c = this.cur,
      g = this.goal,
      k = 1 - Math.exp(-this.speed * dt),
      l = this.look;
    if (c !== g) {
      c.pos.lerp(g.pos, k);
      c.target.lerp(g.target, k);
      for (const key of ['fov', 'ox', 'oy']) c[key] = lerp(c[key], g[key], k);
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
  adapt(ms) {
    if (ms > 250) return;
    this.slow.push(ms);
    if (this.slow.length < 45) return;
    const avg = this.slow.reduce((a, b) => a + b) / this.slow.length;
    this.slow.length = 0;
    if (avg > 26 && this.ratio > 0.8) {
      this.ratio = Math.max(0.75, this.ratio * 0.8);
      this.resize();
    }
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  /** Свет дня: t = 0 утро … 1 вечер. */
  setDaylight(t) {
    const noon = Math.sin(Math.min(1, Math.max(0, t * 0.8 + 0.18)) * Math.PI);
    this.sun.intensity = 0.5 + 2.1 * noon;
    this.sun.color.set('#ff9a55').lerp(new THREE.Color('#fff2dc'), noon);
    this.hemi.intensity = 0.55 + 0.45 * noon;
    this.lamp.intensity = 1.2 + 1.6 * (1 - noon);
  }

  /** Точка в мире → пиксели экрана. */
  project(v) {
    const p = v.clone().project(this.camera);
    return { x: (p.x * 0.5 + 0.5) * this.w, y: (-p.y * 0.5 + 0.5) * this.h, front: p.z < 1 };
  }
}
