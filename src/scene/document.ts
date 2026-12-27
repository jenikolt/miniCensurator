// Документ в мире: лист или картина в раме. Текстура — его же canvas.
import * as THREE from 'three';
import type { ArchiveItem, Ctx, Meta, Shape } from '../types.ts';
import { type Mats, sheetMaterial } from './materials.ts';
import { box, group, hitBox, mesh } from './kit.ts';
import { DOC } from './desk.ts';
import { SHEET_H, SHEET_W, type Sheet } from '../content/sheet.ts';
import { Flutter, frameGeometry } from './people/paper.ts';
import { onPulse } from './people/pulse.ts';

export class Doc implements Sheet {
  canvas: HTMLCanvasElement;
  ctx: Ctx;
  meta: Meta;
  framed: boolean;
  item?: ArchiveItem;
  stamps: Shape[] = [];
  tex: THREE.CanvasTexture;
  mat: THREE.MeshStandardMaterial;
  /** Насколько поверхность выше стола: сюда опускается печать. */
  height: number;
  sheet: THREE.Mesh;
  root: THREE.Group;
  hit: THREE.Mesh;
  private still: () => void = () => {};

  constructor(sheet: Sheet, mats: Mats, aniso: number) {
    this.canvas = sheet.canvas;
    this.ctx = sheet.ctx;
    this.meta = sheet.meta;
    this.framed = sheet.framed;
    if (sheet.item) this.item = sheet.item;
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = aniso;
    this.mat = sheetMaterial(this.tex, { roughness: this.framed ? 0.6 : 0.92 });
    this.height = this.framed ? 0.016 : 0.004;
    if (this.framed) {
      const plane = new THREE.PlaneGeometry(DOC.w, DOC.h).rotateX(-Math.PI / 2);
      this.sheet = mesh(plane, this.mat, 0, 0.0095, 0);
      const back = mesh(box(DOC.w + 0.012, 0.008, DOC.h + 0.012, 0.002), mats.dark, 0, 0.0045, 0);
      back.castShadow = false;
      this.root = group(this.sheet, back, mesh(frameGeometry(), mats.gold));
    } else {
      const flutter = new Flutter();
      this.sheet = mesh(flutter.geo, this.mat, 0, 0.0015, 0);
      const root = (this.root = group(this.sheet));
      // в руках секретарши лист лежит на папке, в воздухе — свободен
      this.still = onPulse(dt => flutter.update(dt, root, root.parent instanceof THREE.Scene ? 1 : 0.12));
    }
    this.sheet.castShadow = false;
    this.hit = hitBox(this.root, DOC.w, 0.03, DOC.h, { type: 'doc', label: 'Вернуться к документу' }, 0, 0.01, 0);
  }
  /** UV попадания → пиксели листа. */
  toPixels(uv: { x: number; y: number }): [number, number] {
    return [uv.x * SHEET_W, (1 - uv.y) * SHEET_H];
  }
  dispose(): void {
    this.still();
    this.root.removeFromParent();
    this.root.traverse(o => {
      if (o instanceof THREE.Mesh) (o.geometry as THREE.BufferGeometry).dispose();
    });
    this.tex.dispose();
    this.mat.dispose();
    this.canvas.width = this.canvas.height = 0; // Safari освобождает память canvas только так
  }
}
