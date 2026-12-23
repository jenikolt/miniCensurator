// Общие детали: фабрики мешей, текстуры на canvas, склейка статики в один draw call на материал.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import deskJpg from '../assets/tex/desk.jpg';
import floorJpg from '../assets/tex/floor.jpg';
import oakJpg from '../assets/tex/oak.jpg';

const loader = new THREE.TextureLoader();
export const pending = [];
function load(src, rx, ry, rot = 0) {
  const { promise, resolve } = Promise.withResolvers?.() ?? (() => { const o = {}; o.promise = new Promise(r => (o.resolve = r)); return o; })();
  pending.push(promise);
  const t = loader.load(src, resolve, undefined, resolve);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry); t.rotation = rot; t.anisotropy = 4;
  return t;
}

export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}

const std = (color, roughness = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });

export function createMaterials() {
  return {
    desk: std('#d9b9a4', 0.38, { map: load(deskJpg, 1, 1) }),
    floor: std('#b8a898', 0.55, { map: load(floorJpg, 4, 4) }),
    oak: std('#8f6238', 0.55, { map: load(oakJpg, 1, 1) }),
    leather: std('#24513c', 0.62),
    brass: std('#d8a743', 0.28, { metalness: 0.9 }),
    gold: std('#e0b04a', 0.36, { metalness: 0.75 }),
    black: std('#17161a', 0.32),
    dark: std('#241a16', 0.8),
    white: std('#f3eee2', 0.7),
    red: std('#a3201d', 0.75),
    skin: std('#e9a889', 0.55),
    shirt: std('#f4f1ea', 0.75),
    jacket: std('#3a3f52', 0.85),
    glass: std('#bfe0d0', 0.08, { transparent: true, opacity: 0.35 }),
    tea: std('#7a2f0c', 0.15, { transparent: true, opacity: 0.88 }),
    green: std('#1e6b43', 0.25),
    plaster: std('#e6dcc6', 0.95),
  };
}

export const cast = m => { m.castShadow = m.receiveShadow = true; return m; };
export const mesh = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
  const m = cast(new THREE.Mesh(geo, mat)); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m;
};
export const box = (w, h, d, r = 0.008) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
export const cyl = (a, b, h, n = 28) => new THREE.CylinderGeometry(a, b, h, n);
export const ball = (r, a = 24, b = 16) => new THREE.SphereGeometry(r, a, b);
export const lathe = (pts, n = 32) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n);
export const caps = (r, l) => new THREE.CapsuleGeometry(r, l, 5, 12);
export const group = (...items) => { const g = new THREE.Group(); if (items.length) g.add(...items); return g; };

/** UV по мировым метрам — чтобы текстура дерева не растягивалась на разных деталях. */
export function worldUV(geo, scale = 1, swap = false) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) [u, v] = [p.getX(i), p.getZ(i)];
    else if (ax >= az) [u, v] = [p.getZ(i), p.getY(i)];
    else [u, v] = [p.getX(i), p.getY(i)];
    uv.setXY(i, (swap ? v : u) * scale, (swap ? u : v) * scale);
  }
  return geo;
}

/** Склеивает все меши группы по материалам. Группа после этого неподвижна внутри. */
export function bake(root) {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(), buckets = new Map();
  root.traverse(o => {
    if (!o.isMesh || !o.visible) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    const key = o.material.uuid + o.castShadow;
    if (!buckets.has(key)) buckets.set(key, { mat: o.material, cast: o.castShadow, geos: [] });
    buckets.get(key).geos.push(g);
  });
  root.clear();
  for (const { mat, cast: c, geos } of buckets.values()) {
    const m = new THREE.Mesh(mergeGeometries(geos), mat);
    m.castShadow = c; m.receiveShadow = true; root.add(m);
  }
  return root;
}

/** Невидимый бокс для попадания пальцем/мышью: дёшево и с запасом по размеру. */
export function hitBox(parent, w, h, d, action, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d));
  m.visible = false; m.position.set(x, y, z); m.userData.action = action; parent.add(m);
  return m;
}
