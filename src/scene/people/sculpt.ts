// Лепка: форма задаётся полем расстояний из капель и валиков, затем обтягивается сеткой (surface nets).
// Плюс раскраска по вершинам, чтобы пёстрая деталь рисовалась одним вызовом.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cast } from '../kit.ts';

export type V3 = readonly [number, number, number];
/** Расстояние до поверхности: внутри меньше нуля. */
export type Field = (x: number, y: number, z: number) => number;
export type Paint = (x: number, y: number, z: number, nx: number, ny: number, nz: number) => THREE.Color;

/** Валик с разными радиусами на концах. */
export function limb(a: V3, b: V3, ra: number, rb = ra): Field {
  const [ax, ay, az] = a,
    dx = b[0] - ax,
    dy = b[1] - ay,
    dz = b[2] - az,
    l2 = dx * dx + dy * dy + dz * dz || 1e-9;
  return (x, y, z) => {
    const px = x - ax,
      py = y - ay,
      pz = z - az,
      t = Math.min(1, Math.max(0, (px * dx + py * dy + pz * dz) / l2));
    return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - ra - (rb - ra) * t;
  };
}
export function drop([cx, cy, cz]: V3, [rx, ry, rz]: V3): Field {
  return (x, y, z) => {
    const px = (x - cx) / rx,
      py = (y - cy) / ry,
      pz = (z - cz) / rz,
      k0 = Math.hypot(px, py, pz),
      k1 = Math.hypot(px / rx, py / ry, pz / rz);
    return k1 < 1e-6 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
  };
}
/** Слияние с мягким стыком k метров. */
export const fuse =
  (k: number, ...parts: Field[]): Field =>
  (x, y, z) => {
    let d = parts[0]!(x, y, z);
    for (let i = 1; i < parts.length; i++) {
      const e = parts[i]!(x, y, z),
        h = Math.max(0, k - Math.abs(d - e)) / k;
      d = Math.min(d, e) - h * h * k * 0.25;
    }
    return d;
  };
/** Вычесть форму (складка, ямка). */
export const carve =
  (k: number, body: Field, hole: Field): Field =>
  (x, y, z) => {
    const d = body(x, y, z),
      e = -hole(x, y, z),
      h = Math.max(0, k - Math.abs(d - e)) / k;
    return Math.max(d, e) + h * h * k * 0.25;
  };

/** Обтянуть поле сеткой с ячейкой cell внутри коробки min…max. */
export function sculpt(f: Field, min: V3, max: V3, cell: number): THREE.BufferGeometry {
  const B = 4,
    n = [0, 1, 2].map(i => Math.ceil((max[i]! - min[i]!) / cell / B) * B + 1) as [number, number, number],
    [nx, ny, nz] = n,
    grid = new Float32Array(nx * ny * nz),
    at = (i: number, j: number, k: number) => i + nx * (j + ny * k),
    X = (i: number) => min[0] + i * cell,
    Y = (j: number) => min[1] + j * cell,
    Z = (k: number) => min[2] + k * cell;
  // грубый проход блоками: вдали от поверхности поле не считаем
  for (let bk = 0; bk < nz; bk += B)
    for (let bj = 0; bj < ny; bj += B)
      for (let bi = 0; bi < nx; bi += B) {
        const d = f(X(bi + 1.5), Y(bj + 1.5), Z(bk + 1.5)),
          far = Math.abs(d) > cell * 6;
        for (let k = bk; k < Math.min(nz, bk + B); k++)
          for (let j = bj; j < Math.min(ny, bj + B); j++)
            for (let i = bi; i < Math.min(nx, bi + B); i++) grid[at(i, j, k)] = far ? d : f(X(i), Y(j), Z(k));
      }
  const ids = new Int32Array(grid.length).fill(-1),
    pos: number[] = [],
    nor: number[] = [],
    idx: number[] = [];
  const h = cell * 0.4;
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        let sx = 0,
          sy = 0,
          sz = 0,
          c = 0;
        for (let e = 0; e < 12; e++) {
          // 12 рёбер: ось e>>2, два бита — положение по остальным осям
          const axis = e >> 2,
            p = e & 1,
            q = (e >> 1) & 1;
          const a = axis === 0 ? [0, p, q] : axis === 1 ? [p, 0, q] : [p, q, 0],
            v0 = grid[at(i + a[0]!, j + a[1]!, k + a[2]!)]!,
            v1 = grid[at(i + a[0]! + +(axis === 0), j + a[1]! + +(axis === 1), k + a[2]! + +(axis === 2))]!;
          if (v0 < 0 === v1 < 0) continue;
          const t = v0 / (v0 - v1);
          sx += a[0]! + (axis === 0 ? t : 0);
          sy += a[1]! + (axis === 1 ? t : 0);
          sz += a[2]! + (axis === 2 ? t : 0);
          c++;
        }
        if (!c) continue;
        let x = X(i + sx / c),
          y = Y(j + sy / c),
          z = Z(k + sz / c),
          gx = 0,
          gy = 0,
          gz = 0;
        for (let pass = 0; pass < 2; pass++) {
          gx = f(x + h, y, z) - f(x - h, y, z);
          gy = f(x, y + h, z) - f(x, y - h, z);
          gz = f(x, y, z + h) - f(x, y, z - h);
          const l = Math.hypot(gx, gy, gz) || 1;
          gx /= l;
          gy /= l;
          gz /= l;
          if (pass) break;
          const d = Math.max(-cell, Math.min(cell, f(x, y, z)));
          x -= gx * d;
          y -= gy * d;
          z -= gz * d;
        }
        ids[at(i, j, k)] = pos.length / 3;
        pos.push(x, y, z);
        nor.push(gx, gy, gz);
      }
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (flip) idx.push(a, c, b, a, d, c);
    else idx.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const v = grid[at(i, j, k)]! < 0,
          id = (a: number, b: number, c: number) => ids[at(i - a, j - b, k - c)]!;
        if (v !== grid[at(i + 1, j, k)]! < 0) quad(id(0, 1, 1), id(0, 0, 1), id(0, 0, 0), id(0, 1, 0), !v);
        if (v !== grid[at(i, j + 1, k)]! < 0) quad(id(1, 0, 1), id(1, 0, 0), id(0, 0, 0), id(0, 0, 1), !v);
        if (v !== grid[at(i, j, k + 1)]! < 0) quad(id(1, 1, 0), id(0, 1, 0), id(0, 0, 0), id(1, 0, 0), !v);
      }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.setIndex(idx);
  return g;
}

/** Покрасить вершины: одним цветом или по месту. */
export function paint<T extends THREE.BufferGeometry>(g: T, color: THREE.ColorRepresentation | Paint): T {
  const p = g.attributes.position!,
    n = g.attributes.normal!,
    out = new Float32Array(p.count * 3),
    flat = typeof color === 'function' ? null : new THREE.Color(color);
  for (let i = 0; i < p.count; i++)
    (flat ?? (color as Paint)(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i))).toArray(out, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  return g;
}

const M = new THREE.Matrix4(),
  Q = new THREE.Quaternion();
/** Поставить деталь на место (поворот — углы Эйлера XYZ). */
export function put<T extends THREE.BufferGeometry>(g: T, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx): T {
  Q.setFromEuler(new THREE.Euler(rx, ry, rz));
  g.applyMatrix4(M.compose(new THREE.Vector3(x, y, z), Q, new THREE.Vector3(sx, sy, sz)));
  return g;
}
/** Склеить раскрашенные детали. */
export function weld(...parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  return mergeGeometries(
    parts.map(p => {
      const g = p.index ? p.toNonIndexed() : p;
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
      return g;
    }),
  );
}

/** Материал под раскраску по вершинам. */
export const painted = (roughness: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ vertexColors: true, roughness, ...extra });
export const shape = (g: THREE.BufferGeometry, m: THREE.Material): THREE.Mesh => cast(new THREE.Mesh(g, m));

/** Сетка N×M по функции точки: рукава, полы, лента галстука. */
export function drape(
  n: number,
  m: number,
  point: (u: number, v: number, out: THREE.Vector3) => void,
  uv: (u: number, v: number) => [number, number] = (u, v) => [u, v],
  flip = false,
): THREE.BufferGeometry {
  const pos = new Float32Array((n + 1) * (m + 1) * 3),
    tex = new Float32Array((n + 1) * (m + 1) * 2),
    idx: number[] = [],
    p = new THREE.Vector3();
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const k = i * (m + 1) + j;
      point(i / n, j / m, p);
      p.toArray(pos, k * 3);
      tex.set(uv(i / n, j / m), k * 2);
      if (i && j) {
        const a = k - m - 2,
          b = k - m - 1,
          c = k - 1;
        if (flip) idx.push(a, b, c, b, k, c);
        else idx.push(a, c, b, b, c, k);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(tex, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
