// Детали обстановки: крашеные материалы, тянутые профили, рамы и склейка с сохранением цвета вершин.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh } from '../kit.ts';
import { withGrain } from '../materials.ts';
import { BACK, W } from './plan.ts';

/** Краска: цвет лежит в вершинах, поэтому любой набор цветов — один вызов отрисовки. */
export const matte = withGrain(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 }), 'paper');
export const satin = withGrain(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38 }), 'enamel');

const shade = new THREE.Color();
export function paint<T extends THREE.BufferGeometry>(geo: T, color: string): T {
  shade.set(color);
  const n = geo.attributes.position!.count,
    a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) shade.toArray(a, i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return geo;
}
export const tint = (geo: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) =>
  mesh(paint(geo, color), matte, x, y, z, rx, ry, rz);
export const gloss = (geo: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) =>
  mesh(paint(geo, color), satin, x, y, z, rx, ry, rz);

/** Брусок с одной фаской: втрое легче box из kit. */
export const bar = (w: number, h: number, d: number, r = 0.008) =>
  new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.1, h / 2.1, d / 2.1));

/** Профиль [вылет, высота] тянется вдоль x, вылет смотрит в +z. */
export function molding(profile: [number, number][], length: number): THREE.BufferGeometry {
  const s = new THREE.Shape(profile.map(p => new THREE.Vector2(...p)));
  const g = new THREE.ExtrudeGeometry(s, { depth: length, bevelEnabled: false, steps: 1 });
  g.rotateY(-Math.PI / 2);
  g.translate(length / 2, 0, 0);
  return g;
}
/** Прямоугольная рама вокруг картины w×h. */
export function frameGeo(w: number, h: number, t = 0.05, depth = 0.03): THREE.BufferGeometry {
  const rect = (a: number, b: number) => [
    new THREE.Vector2(-a, -b),
    new THREE.Vector2(a, -b),
    new THREE.Vector2(a, b),
    new THREE.Vector2(-a, b),
  ];
  const b = t * 0.26,
    s = new THREE.Shape(rect(w / 2 + t - b, h / 2 + t - b));
  s.holes.push(new THREE.Path(rect(w / 2 + b * 0.6, h / 2 + b * 0.6).reverse()));
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSegments: 2, bevelSize: b, bevelThickness: b });
}

export type Wall = 'back' | 'left' | 'right';
/** Прислонить к стене лицом в комнату: along — x у задней стены, z у боковых. */
export function onWall<T extends THREE.Object3D>(o: T, wall: Wall, along: number, y: number, off = 0.012): T {
  if (wall === 'back') o.position.set(along, y, BACK + off);
  else if (wall === 'left') o.position.set(-W + off, y, along);
  else o.position.set(W - off, y, along);
  o.rotation.y = { back: 0, left: Math.PI / 2, right: -Math.PI / 2 }[wall];
  return o;
}
export const flat = <T extends THREE.Object3D>(o: T): T => {
  o.traverse(q => (q.castShadow = false));
  return o;
};

/** Тень отбрасывают только перечисленные материалы и крупные детали: каждый лишний — вызов отрисовки. */
export function castOnly<T extends THREE.Object3D>(root: T, mats: THREE.Material[], minRadius = 0): T {
  root.traverse(q => {
    if (!(q instanceof THREE.Mesh) || !q.castShadow) return;
    const geo = q.geometry as THREE.BufferGeometry;
    if (!geo.boundingSphere) geo.computeBoundingSphere();
    q.castShadow = mats.includes(q.material as THREE.Material) && geo.boundingSphere!.radius >= minRadius;
  });
  return root;
}

/** Склейка по материалам, как bake, но цвет вершин и индексы сохраняются. Невидимые hitBox остаются. */
export function fuse<T extends THREE.Object3D>(root: T): T {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert(),
    m4 = new THREE.Matrix4();
  const buckets = new Map<string, { mat: THREE.Material; cast: boolean; geos: THREE.BufferGeometry[] }>(),
    keep: { o: THREE.Object3D; m: THREE.Matrix4 }[] = [];
  root.traverse(q => {
    if (!(q instanceof THREE.Mesh)) return;
    const o = q as THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
    m4.multiplyMatrices(inv, o.matrixWorld);
    if (!o.visible) {
      keep.push({ o, m: m4.clone() });
      return;
    }
    const g = o.geometry.clone(),
      colored = o.material.vertexColors,
      want = colored ? ['position', 'normal', 'color'] : ['position', 'normal', 'uv'];
    for (const k of Object.keys(g.attributes)) if (!want.includes(k)) g.deleteAttribute(k);
    if (!g.index) g.setIndex(Array.from({ length: g.attributes.position!.count }, (_, i) => i));
    g.applyMatrix4(m4);
    const key = o.material.uuid + o.castShadow;
    let b = buckets.get(key);
    if (!b) buckets.set(key, (b = { mat: o.material, cast: o.castShadow, geos: [] }));
    b.geos.push(g);
  });
  root.clear();
  for (const { mat, cast, geos } of buckets.values()) {
    const o = new THREE.Mesh(mergeGeometries(geos), mat);
    o.castShadow = cast;
    o.receiveShadow = true;
    if (mat.polygonOffset) o.renderOrder = -1; // пятна тени — раньше стекла
    root.add(o);
  }
  for (const { o, m } of keep) {
    m.decompose(o.position, o.quaternion, o.scale);
    root.add(o);
  }
  return root;
}
