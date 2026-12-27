import * as THREE from 'three';
import { mesh, box, group, hitBox } from './kit.ts';
import { DOC } from './desk.ts';
import { SHEET_W, SHEET_H } from '../content/sheet.ts';

/** Документ в мире: лист или картина в раме. Текстура — его же canvas. */
export class Doc {
  constructor(sheet, mats, aniso) {
    Object.assign(this, sheet);
    this.stamps = [];
    this.approved = false;
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = aniso;
    this.mat = new THREE.MeshStandardMaterial({
      map: this.tex,
      color: this.framed ? '#e6e6e6' : '#d4d4d8',
      roughness: this.framed ? 0.6 : 0.92,
      envMapIntensity: 0.5,
    });
    this.height = this.framed ? 0.016 : 0.004;
    const geo = new THREE.PlaneGeometry(DOC.w, DOC.h, this.framed ? 1 : 10, this.framed ? 1 : 14);
    geo.rotateX(-Math.PI / 2);
    if (!this.framed) {
      // лёгкая помятость и загнутый уголок
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i) / DOC.w,
          z = p.getZ(i) / DOC.h;
        p.setY(i, 0.0014 * Math.sin(x * 9 + z * 6) + 0.05 * Math.max(0, x - z - 0.72));
      }
      geo.computeVertexNormals();
    }
    this.sheet = mesh(geo, this.mat, 0, this.framed ? 0.009 : 0.0025, 0);
    this.sheet.castShadow = this.framed;
    this.root = group(this.sheet);
    if (this.framed) {
      const t = 0.017,
        W = DOC.w + t,
        H = DOC.h + t;
      this.root.add(
        mesh(box(W + t, 0.018, t, 0.005), mats.gold, 0, 0.009, -H / 2),
        mesh(box(W + t, 0.018, t, 0.005), mats.gold, 0, 0.009, H / 2),
        mesh(box(t, 0.018, H, 0.005), mats.gold, -W / 2, 0.009, 0),
        mesh(box(t, 0.018, H, 0.005), mats.gold, W / 2, 0.009, 0),
      );
    }
    this.hit = hitBox(this.root, DOC.w, 0.03, DOC.h, { type: 'doc', label: 'Вернуться к документу' }, 0, 0.01, 0);
  }
  /** UV попадания → пиксели листа. */
  toPixels(uv) {
    return [uv.x * SHEET_W, (1 - uv.y) * SHEET_H];
  }
  dispose() {
    this.root.removeFromParent();
    this.root.traverse(o => o.geometry?.dispose());
    this.tex.dispose();
    this.mat.dispose();
    this.canvas.width = this.canvas.height = 0; // Safari освобождает память canvas только так
  }
}
