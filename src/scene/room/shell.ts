// Коробка кабинета: обои, пол, дубовые панели, карниз и лепнина, дверь, коридор.
import * as THREE from 'three';
import { withGrain, type Mats } from '../materials.ts';
import { ball, bake, box, canvasTex, cyl, group, hitBox, lathe, mesh, worldUV } from '../kit.ts';
import type { Atlas } from './atlas.ts';
import { bar, flat, gloss, molding, onWall, tint, type Wall } from './parts.ts';
import { BACK, DOOR, FRONT, H, W, WINDOW } from './plan.ts';

const L = DOOR.x - DOOR.w / 2,
  R = DOOR.x + DOOR.w / 2,
  DEPTH = FRONT - BACK,
  MID = (FRONT + BACK) / 2;

/** Обои: дамасский узор; если приглядеться, узор глядит в ответ. */
const wallpaper = () =>
  canvasTex(
    512,
    512,
    (c, w, h) => {
      c.fillStyle = '#66784f';
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) {
        c.fillStyle = i % 2 ? '#62744d' : '#6e8056';
        c.fillRect(i * 128, 0, 128, h);
        c.fillStyle = 'rgba(190,165,95,.55)';
        c.fillRect(i * 128 - 1, 0, 2, h);
        c.fillStyle = 'rgba(190,165,95,.2)';
        c.fillRect(i * 128 + 5, 0, 1.5, h);
        c.fillRect(i * 128 - 7, 0, 1.5, h);
      }
      const motif = (x: number, y: number) => {
        c.save();
        c.translate(x, y);
        c.fillStyle = 'rgba(196,172,102,.62)';
        for (const s of [-1, 1])
          for (const v of [-1, 1]) {
            c.save();
            c.scale(s, v);
            c.beginPath(); // завиток
            c.moveTo(0, -78);
            c.bezierCurveTo(34, -66, 40, -34, 14, -26);
            c.bezierCurveTo(26, -40, 18, -54, 0, -56);
            c.fill();
            c.beginPath();
            c.ellipse(37, -17, 5, 13, 0.9, 0, 7);
            c.fill();
            c.beginPath();
            c.arc(26, -62, 4, 0, 7);
            c.fill();
            c.restore();
          }
        c.beginPath(); // глаз
        c.moveTo(-27, 0);
        c.quadraticCurveTo(0, -23, 27, 0);
        c.quadraticCurveTo(0, 23, -27, 0);
        c.fill();
        c.fillStyle = '#5b6c46';
        c.beginPath();
        c.arc(0, 0, 8.5, 0, 7);
        c.fill();
        c.fillStyle = 'rgba(214,190,120,.8)';
        c.beginPath();
        c.arc(0, 0, 3.5, 0, 7);
        c.fill();
        c.restore();
      };
      for (let i = 0; i < 4; i++) for (const y of i % 2 ? [0, 256, 512] : [128, 384]) motif(64 + i * 128, y);
    },
    [1, 1],
  );

export function buildShell(mats: Mats, atlas: Atlas, stat: THREE.Group): void {
  const paper = withGrain(new THREE.MeshStandardMaterial({ map: wallpaper(), roughness: 0.9 }), 'paper');
  const wall = (w: number, h: number, x: number, y: number, z: number, ry = 0) => {
    const g = new THREE.PlaneGeometry(w, h),
      uv = g.attributes.uv!,
      along = ry ? z : x;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, ((uv.getX(i) - 0.5) * w * (ry > 0 ? -1 : 1) + along) * 0.95, ((uv.getY(i) - 0.5) * h + y) * 0.95);
    stat.add(flat(mesh(g, paper, x, y, z, 0, ry)));
  };
  wall(L + W, H, (L - W) / 2, H / 2, BACK);
  wall(W - R, H, (R + W) / 2, H / 2, BACK);
  wall(DOOR.w, H - DOOR.h, DOOR.x, (H + DOOR.h) / 2, BACK);
  wall(DEPTH, H, W, H / 2, MID, -Math.PI / 2);
  const { z0, z1, y0, y1 } = WINDOW,
    wz = (z0 + z1) / 2,
    ww = z1 - z0;
  wall(z0 - BACK, H, -W, H / 2, (BACK + z0) / 2, Math.PI / 2);
  wall(FRONT - z1, H, -W, H / 2, (FRONT + z1) / 2, Math.PI / 2);
  wall(ww, y0, -W, y0 / 2, wz, Math.PI / 2);
  wall(ww, H - y1, -W, (H + y1) / 2, wz, Math.PI / 2);

  stat.add(
    flat(mesh(new THREE.PlaneGeometry(W * 2, DEPTH), mats.floor, 0, 0, MID, -Math.PI / 2)),
    flat(mesh(new THREE.PlaneGeometry(W * 2, DEPTH), mats.plaster, 0, H, MID, Math.PI / 2)),
  );

  // панели: филёнки, поручень, плинтус
  const rail: [number, number][] = [
    [0, 0],
    [0.035, 0],
    [0.045, 0.018],
    [0.062, 0.03],
    [0.062, 0.052],
    [0.03, 0.066],
    [0, 0.07],
  ];
  const plinth: [number, number][] = [
    [0, 0],
    [0.05, 0],
    [0.05, 0.09],
    [0.036, 0.11],
    [0.032, 0.135],
    [0, 0.14],
  ];
  const panel = (w: number, wallName: Wall, along: number) => {
    const g = group(
      mesh(worldUV(new THREE.BoxGeometry(w, 0.92, 0.04), 0.7), mats.oak, 0, 0.46, 0),
      mesh(worldUV(molding(rail, w), 0.7), mats.oak, 0, 0.9, 0),
      mesh(worldUV(molding(plinth, w), 0.7), mats.oak),
    );
    const n = Math.max(1, Math.round(w / 0.55));
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + (i + 0.5) * (w / n);
      g.add(
        mesh(worldUV(bar(w / n - 0.1, 0.64, 0.02, 0.008), 0.7), mats.oak, x, 0.53, 0.018),
        mesh(worldUV(bar(w / n - 0.2, 0.54, 0.034, 0.015), 0.7, true), mats.oak, x, 0.53, 0.024),
      );
    }
    stat.add(flat(onWall(g, wallName, along, 0, 0)));
  };
  panel(L + W - 0.09, 'back', (L - 0.09 - W) / 2);
  panel(W - R - 0.09, 'back', (R + 0.09 + W) / 2);
  panel(DEPTH, 'left', MID);
  panel(DEPTH, 'right', MID);

  // карниз с сухариками и потолочная розетка
  const crown: [number, number][] = [
    [0, 0],
    [0.025, 0],
    [0.03, 0.03],
    [0.05, 0.045],
    [0.06, 0.085],
    [0.1, 0.12],
    [0.15, 0.135],
    [0.15, 0.17],
    [0, 0.17],
  ];
  const teeth = (n: number, len: number, g: THREE.Group) => {
    for (let i = 0; i < n; i++)
      g.add(mesh(new THREE.BoxGeometry(0.05, 0.035, 0.035), mats.plaster, -len / 2 + ((i + 0.5) * len) / n, 0.062, 0.062));
  };
  for (const [w, len, at, n] of [
    ['back', W * 2, 0, 54],
    ['left', DEPTH, MID, 56],
    ['right', DEPTH, MID, 56],
  ] as const) {
    const g = group(mesh(molding(crown, len), mats.plaster));
    teeth(n, len, g);
    stat.add(flat(onWall(g, w, at, H - 0.17, 0)));
  }
  const rose = group(
    mesh(
      lathe(
        [
          [0, -0.05],
          [0.1, -0.05],
          [0.13, -0.03],
          [0.2, -0.03],
          [0.22, -0.012],
          [0.4, -0.012],
          [0.42, -0.03],
          [0.47, -0.03],
          [0.5, 0],
        ],
        40,
      ),
      mats.plaster,
    ),
  );
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2,
      p = mesh(ball(0.06, 8, 5), mats.plaster, Math.cos(a) * 0.31, -0.012, Math.sin(a) * 0.31, 0, -a);
    p.scale.set(1.35, 0.35, 0.62);
    rose.add(p);
  }
  rose.position.set(0, H, -2.2);
  stat.add(flat(rose));
  // люстра-тарелка на трёх цепях
  const milk = new THREE.MeshStandardMaterial({
    color: '#f7e3b5',
    emissive: '#ffd48a',
    emissiveIntensity: 0.85,
    side: THREE.DoubleSide,
    roughness: 0.4,
  });
  const lamp = group(
    mesh(
      lathe(
        [
          [0, -0.1],
          [0.12, -0.085],
          [0.22, -0.04],
          [0.27, 0.03],
        ],
        36,
      ),
      milk,
    ),
    mesh(new THREE.TorusGeometry(0.272, 0.012, 6, 36), mats.brass, 0, 0.03, 0, Math.PI / 2),
    mesh(ball(0.02, 10, 8), mats.brass, 0, -0.112, 0),
    mesh(cyl(0.02, 0.035, 0.06, 12), mats.brass, 0, 0.27, 0),
  );
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    lamp.add(
      mesh(
        cyl(0.005, 0.005, 0.36, 5),
        mats.brass,
        Math.cos(a) * 0.135,
        0.15,
        Math.sin(a) * 0.135,
        Math.sin(a) * -0.83,
        0,
        Math.cos(a) * 0.83,
      ),
    );
  }
  lamp.position.set(0, 2.7, -2.2);
  stat.add(flat(lamp));

  // дорожка от двери до стола, бахрома
  const run = mesh(atlas.fit(new THREE.PlaneGeometry(1.25, 2.9), 'rug'), atlas.material, -0.35, 0.013, -2.55, -Math.PI / 2);
  stat.add(flat(run), flat(tint(bar(1.25, 0.012, 2.9, 0.004), '#5b1214', -0.35, 0.006, -2.55)));
  for (let i = 0; i < 40; i++) stat.add(flat(tint(new THREE.BoxGeometry(0.012, 0.006, 0.07), '#d8b566', -0.95 + i * 0.0308, 0.005, -4.02)));

  // дверная коробка, табличка, коридор
  const f = 0.1;
  const jamb: [number, number][] = [
    [0, 0],
    [0.06, 0],
    [0.085, 0.02],
    [0.085, 0.045],
    [0.06, 0.06],
    [0.06, 0.085],
    [0.045, 0.1],
    [0, 0.1],
  ];
  for (const s of [-1, 1]) {
    const m = mesh(
      worldUV(molding(jamb, DOOR.h + f), 0.7),
      mats.oak,
      s < 0 ? L : R,
      (DOOR.h + f) / 2,
      BACK,
      0,
      0,
      s < 0 ? Math.PI / 2 : -Math.PI / 2,
    );
    stat.add(flat(m), flat(mesh(worldUV(bar(0.03, DOOR.h, 0.14), 0.7), mats.oak, (s < 0 ? L : R) + s * 0.014, DOOR.h / 2, BACK - 0.03)));
  }
  stat.add(
    flat(mesh(worldUV(molding(jamb, DOOR.w + f * 2), 0.7), mats.oak, DOOR.x, DOOR.h, BACK)),
    flat(
      mesh(
        worldUV(
          molding(
            [
              [0, 0],
              [0.05, 0],
              [0.1, 0.03],
              [0.13, 0.035],
              [0.13, 0.055],
              [0, 0.06],
            ],
            DOOR.w + f * 2 + 0.1,
          ),
          0.7,
        ),
        mats.oak,
        DOOR.x,
        DOOR.h + f,
        BACK,
      ),
    ),
    flat(mesh(bar(0.76, 0.16, 0.02), mats.gold, DOOR.x, DOOR.h + 0.27, BACK + 0.012)),
    atlas.plane('exit', 0.72, 0.135, DOOR.x, DOOR.h + 0.27, BACK + 0.026),
    flat(mesh(new THREE.PlaneGeometry(4, 1.6), mats.floor, DOOR.x, 0, BACK - 0.8, -Math.PI / 2)),
    // выключатель: одно положение
    flat(gloss(cyl(0.038, 0.042, 0.02, 20), '#e8dfc8', 0.12, 1.22, BACK + 0.012, Math.PI / 2)),
    flat(mesh(bar(0.012, 0.03, 0.03), mats.brass, 0.12, 1.225, BACK + 0.032, 0.5)),
  );
}

/** Дверь отдельно: она открывается в коридор. */
export function buildDoor(mats: Mats): THREE.Group {
  const door = group(mesh(worldUV(box(DOOR.w, DOOR.h, 0.055), 0.7), mats.oak, DOOR.w / 2, DOOR.h / 2, 0));
  for (const [y, h] of [
    [0.52, 0.72],
    [1.5, 0.92],
  ] as const)
    for (const x of [0.29, 0.75])
      door.add(
        mesh(worldUV(bar(0.38, h + 0.04, 0.02, 0.008), 0.7), mats.oak, x, y, 0.022),
        mesh(worldUV(bar(0.28, h - 0.06, 0.04, 0.018), 0.7), mats.oak, x, y, 0.024),
      );
  door.add(
    mesh(ball(0.036, 16, 12), mats.brass, DOOR.w - 0.08, 1.02, 0.085),
    mesh(cyl(0.012, 0.012, 0.06, 10), mats.brass, DOOR.w - 0.08, 1.02, 0.05, Math.PI / 2),
    mesh(bar(0.06, 0.24, 0.012), mats.brass, DOOR.w - 0.08, 0.98, 0.034),
    mesh(bar(DOOR.w - 0.12, 0.13, 0.008), mats.brass, DOOR.w / 2, 0.085, 0.031),
    mesh(cyl(0.017, 0.017, 0.012, 14), mats.brass, DOOR.w / 2, 1.52, 0.046, Math.PI / 2), // глазок
  );
  bake(door);
  hitBox(door, DOOR.w, DOOR.h, 0.08, { type: 'decor:door', label: 'Дверь' }, DOOR.w / 2, DOOR.h / 2, 0);
  door.position.set(L, 0, BACK);
  return door;
}
