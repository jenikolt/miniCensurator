// Атлас: все надписи и картины одного модуля на одном холсте — один материал и один вызов.
import * as THREE from 'three';

export type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;
interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
}
const PAD = 4;

export class Atlas {
  readonly material: THREE.MeshStandardMaterial;
  readonly texture: THREE.CanvasTexture;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly regions = new Map<string, Region>();
  /** Полки: левый свободный край, верх, высота. */
  private readonly rows: { x: number; y: number; h: number }[] = [];

  private readonly w: number;
  private readonly h: number;

  constructor(w: number, h: number, roughness = 0.62) {
    this.w = w;
    this.h = h;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    this.ctx = canvas.getContext('2d')!;
    this.ctx.fillStyle = '#6b5a3c';
    this.ctx.fillRect(0, 0, w, h);
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    this.material = new THREE.MeshStandardMaterial({ map: this.texture, roughness });
  }
  /** Кладёт рисунок на самую тесную подходящую полку: добавлять от высоких к низким. */
  add(name: string, w: number, h: number, draw: Draw): this {
    let row: (typeof this.rows)[number] | undefined;
    for (const r of this.rows) if (r.h >= h && r.x + w + PAD <= this.w && (!row || r.h < row.h)) row = r;
    if (!row) {
      row = { x: PAD, y: this.bottom(), h };
      if (row.y + h + PAD > this.h) throw new Error(`атлас переполнен: ${name}`);
      this.rows.push(row);
    }
    const c = this.ctx;
    c.save();
    c.translate(row.x, row.y);
    c.beginPath();
    c.rect(-1, -1, w + 2, h + 2);
    c.clip();
    draw(c, w, h);
    c.restore();
    this.regions.set(name, { x: row.x, y: row.y, w, h });
    row.x += w + PAD * 2;
    return this;
  }
  private bottom(): number {
    const last = this.rows.at(-1);
    return last ? last.y + last.h + PAD * 2 : PAD;
  }
  /** Переносит UV 0…1 геометрии в область рисунка. */
  fit<T extends THREE.BufferGeometry>(geo: T, name: string): T {
    const r = this.regions.get(name);
    if (!r) throw new Error(`нет рисунка: ${name}`);
    const uv = geo.attributes.uv!;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, (r.x + 1 + uv.getX(i) * (r.w - 2)) / this.w, 1 - (r.y + 1 + (1 - uv.getY(i)) * (r.h - 2)) / this.h);
    return geo;
  }
  /** Плоская наклейка: тени не даёт. */
  plane(name: string, w: number, h: number, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): THREE.Mesh {
    const m = new THREE.Mesh(this.fit(new THREE.PlaneGeometry(w, h), name), this.material);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.receiveShadow = true;
    return m;
  }
}
