// Кабинет старшего цензора: собирает оболочку, мебель и стены из src/scene/room/.
import * as THREE from 'three';
import type { Room } from './api.ts';
import type { Mats } from './materials.ts';
import { group, hitBox, mesh } from './kit.ts';
import { castOnly, flat, frameGeo, fuse, gloss, matte, onWall, satin, tint, type Wall } from './room/parts.ts';
import { BACK, DOOR, H, W } from './room/plan.ts';
import { createRoomAtlas } from './room/labels.ts';
import { buildDoor, buildShell } from './room/shell.ts';
import { buildWindow } from './room/window.ts';
import * as f from './room/furniture.ts';
import { basket, cage, hearth } from './room/hearth.ts';

export { DOOR } from './room/plan.ts';

export function createRoom(mats: Mats): Room {
  const root = group(),
    stat = group(),
    atlas = createRoomAtlas(),
    ctx: f.Ctx = { mats, atlas, root, stat };

  buildShell(mats, atlas, stat);
  const light = buildWindow(mats, root, stat);
  for (const make of [f.shelf, f.bust, f.safe, f.coat, f.files, f.globe, f.chair, f.ficus, basket]) make(ctx);
  const embers = hearth(ctx),
    canary = cage(ctx);

  /** Картина в раме с подсказкой. */
  const hang = (
    name: string,
    w: number,
    h: number,
    wall: Wall,
    along: number,
    y: number,
    label: string,
    t = 0.05,
    frame: THREE.Material = mats.gold,
  ) => {
    const g = group(flat(mesh(frameGeo(w, h, t), frame, 0, 0, 0.012)), atlas.plane(name, w + 0.01, h + 0.01, 0, 0, 0.014));
    stat.add(onWall(g, wall, along, y, 0.004));
    onWall(hitBox(root, w + t * 2, h + t * 2, 0.05, { type: 'decor:' + name, label }), wall, along, y, 0.03);
  };
  hang('leader', 0.72, 0.9, 'back', -2.3, 1.96, 'Портрет', 0.075);
  hang('stop', 0.42, 0.59, 'back', 1.58, 1.78, 'Плакат');
  hang('sparrow', 0.5, 0.7, 'right', -3.2, 1.82, 'Плакат');
  hang('venus', 1.24, 0.806, 'right', -1.75, 1.95, 'Шедевр', 0.09);
  hang('landscape', 0.52, 0.39, 'right', -0.62, 1.86, 'Пейзаж', 0.055);
  hang('chart', 0.84, 0.6, 'right', 0.35, 2.12, 'План', 0.035, mats.oak);
  hang('honor', 1.4, 0.9375, 'left', 0.38, 1.82, 'Доска почёта', 0.06, mats.oak);
  hang('gazette', 0.94, 0.646, 'left', -3.5, 1.78, 'Стенгазета', 0.03, mats.oak);

  // план перевыполнен: кривая уходит с листа на стену и под потолок
  const line = group();
  let [px, py] = [(488 / 560 - 0.5) * 0.84, 0.3];
  for (const [x, y] of [
    [0.36, 0.42],
    [0.39, 0.54],
    [0.47, 0.6],
    [0.53, 0.72],
  ] as const) {
    const len = Math.hypot(x - px, y - py);
    line.add(
      tint(
        new THREE.BoxGeometry(0.017, len + 0.012, 0.006),
        '#c01f1f',
        (x + px) / 2,
        (y + py) / 2,
        0.05,
        0,
        0,
        -Math.atan2(x - px, y - py),
      ),
    );
    [px, py] = [x, y];
  }
  line.add(tint(new THREE.CylinderGeometry(0, 0.034, 0.07, 3), '#c01f1f', px + 0.012, py + 0.025, 0.05, 0, 0, -0.46));
  stat.add(flat(onWall(line, 'right', 0.35, 2.12, 0)));
  // листок с фигой поверх шедевра и правила у двери
  const leaf = new THREE.Shape();
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2,
      r = 0.055 * (1 + 0.42 * Math.cos(a * 5)) * (1 + 0.25 * Math.sin(a));
    if (i) leaf.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else leaf.moveTo(r, 0);
  }
  const fig = gloss(new THREE.ExtrudeGeometry(leaf, { depth: 0.006, bevelEnabled: false }), '#3e6b34', 0, 0, 0, 0, 0, 0.3);
  stat.add(flat(onWall(group(fig), 'right', -1.5, 1.665, 0.03)));
  const paper = group(atlas.plane('rules', 0.27, 0.365, 0, 0, 0.004, 0, 0, 0.025));
  for (const s of [-1, 1])
    paper.add(gloss(new THREE.CylinderGeometry(0.009, 0.009, 0.012, 8), '#a3201d', s * 0.11, 0.165, 0.008, Math.PI / 2));
  stat.add(flat(onWall(paper, 'back', 0.2, 1.62, 0)));
  hitBox(root, 0.3, 0.4, 0.05, { type: 'decor:rules', label: 'Правила' }, 0.2, 1.62, BACK + 0.02);
  hitBox(root, 0.8, 0.2, 0.05, { type: 'decor:exit', label: 'Табличка' }, DOOR.x, DOOR.h + 0.27, BACK + 0.04);
  hitBox(root, 0.6, 0.3, 0.6, { type: 'decor:lamp', label: 'Люстра' }, 0, 2.7, -2.2);
  hitBox(root, W * 2, H, 0.02, { type: 'decor:wall', label: 'Обои' }, 0, H / 2 + 0.95, BACK - 0.02);
  hitBox(root, 0.02, H, 6.4, { type: 'decor:wall', label: 'Обои' }, W + 0.02, H / 2 + 0.95, -0.9);

  // зрачки портрета: косятся на стол
  const pupils = group();
  for (const s of [-1, 1]) pupils.add(gloss(new THREE.CircleGeometry(0.0125, 14), '#140c0a', s * 0.0703, 0.1135, 0.0195));
  onWall(flat(pupils), 'back', -2.3, 1.96, 0.004);

  // очередь в коридоре видна только через открытую дверь
  const hall = new THREE.Mesh(atlas.fit(new THREE.PlaneGeometry(4, 3), 'hall'), new THREE.MeshBasicMaterial({ map: atlas.texture }));
  hall.position.set(DOOR.x, 1.5, BACK - 1.5);

  fuse(castOnly(stat, [mats.oak, satin, matte], 0.17));
  fuse(pupils);
  const door = buildDoor(mats);
  root.add(stat, door, pupils, hall);

  let time = 0;
  return {
    root,
    door,
    setDaylight: light,
    update(dt) {
      time += dt;
      embers(time);
      canary(time);
      hall.visible = door.rotation.y > 0.002;
      const look = Math.sin(time * 0.37) * 1.6;
      pupils.position.x = -2.3 + Math.max(-1, Math.min(1, look)) * 0.0085;
    },
  };
}
