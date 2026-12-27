// Общие детали: фабрики мешей, текстуры на canvas, склейка статики в один draw call на материал.
import * as THREE from 'three';
import type { Shape } from '../types.ts';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Что произойдёт при касании предмета; label — подсказка у курсора. */
export interface Action {
  type: string;
  label?: string;
  shape?: Shape;
}
type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

export function canvasTex(w: number, h: number, draw: Draw, repeat?: [number, number]): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

export const cast = <T extends THREE.Object3D>(m: T): T => {
  m.castShadow = m.receiveShadow = true;
  return m;
};
export const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): THREE.Mesh => {
  const m = cast(new THREE.Mesh(geo, mat));
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
};
export const box = (w: number, h: number, d: number, r = 0.008) =>
  new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
export const cyl = (a: number, b: number, h: number, n = 28) => new THREE.CylinderGeometry(a, b, h, n);
export const ball = (r: number, a = 24, b = 16) => new THREE.SphereGeometry(r, a, b);
export const lathe = (pts: [number, number][], n = 32) =>
  new THREE.LatheGeometry(
    pts.map(p => new THREE.Vector2(...p)),
    n,
  );
export const caps = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 5, 12);
export const group = (...items: THREE.Object3D[]): THREE.Group => {
  const g = new THREE.Group();
  if (items.length) g.add(...items);
  return g;
};

/** UV по мировым метрам — чтобы текстура дерева не растягивалась на разных деталях. */
export function worldUV<T extends THREE.BufferGeometry>(geo: T, scale = 1, swap = false): T {
  const p = geo.attributes.position!,
    n = geo.attributes.normal!,
    uv = geo.attributes.uv!;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)),
      ay = Math.abs(n.getY(i)),
      az = Math.abs(n.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) [u, v] = [p.getX(i), p.getZ(i)];
    else if (ax >= az) [u, v] = [p.getZ(i), p.getY(i)];
    else [u, v] = [p.getX(i), p.getY(i)];
    uv.setXY(i, (swap ? v : u) * scale, (swap ? u : v) * scale);
  }
  return geo;
}

/** Склеивает все меши группы по материалам. Группа после этого неподвижна внутри. */
export function bake<T extends THREE.Object3D>(root: T): T {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(),
    buckets = new Map<string, { mat: THREE.Material; cast: boolean; geos: THREE.BufferGeometry[] }>();
  root.traverse(q => {
    const o = q as THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
    if (!o.isMesh || !o.visible) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    const key = o.material.uuid + o.castShadow;
    if (!buckets.has(key)) buckets.set(key, { mat: o.material, cast: o.castShadow, geos: [] });
    buckets.get(key)!.geos.push(g);
  });
  root.clear();
  for (const { mat, cast: c, geos } of buckets.values()) {
    const m = new THREE.Mesh(mergeGeometries(geos), mat);
    m.castShadow = c;
    m.receiveShadow = true;
    root.add(m);
  }
  return root;
}

/** Невидимый бокс для попадания пальцем/мышью: дёшево и с запасом по размеру. */
export function hitBox(parent: THREE.Object3D, w: number, h: number, d: number, action: Action, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d));
  m.visible = false;
  m.position.set(x, y, z);
  m.userData.action = action;
  parent.add(m);
  return m;
}
