// Пневмопочта: латунная труба с потолка, окошко, приёмный ящик с крышкой, лоток и манометр начальственного давления.
import * as THREE from 'three';
import type { Tube } from './api.ts';
import { contact, type Mats } from './materials.ts';
import type { Audio } from '../core/audio.ts';
import { ease, type Tweens } from '../core/tween.ts';
import { ball, bake, box, canvasTex, cyl, group, hitBox, lathe, mesh } from './kit.ts';
import { TOP } from './desk.ts';
import { paint, painted, put, shape, weld } from './people/sculpt.ts';
import { clamp, damp, mix, onPulse, smooth } from './people/pulse.ts';

const R = 0.034, // труба
  CEIL = 3.05 - TOP,
  WINDOW: [number, number] = [0.43, 0.63],
  FLIGHT = 1.5; // секунд от свиста до «можно открывать»

const dialFace = () =>
  canvasTex(256, 256, (c, w) => {
    c.fillStyle = '#f2e8cf';
    c.fillRect(0, 0, w, w);
    c.translate(128, 128);
    const A = (t: number) => Math.PI * (0.8 + 1.4 * t);
    c.lineWidth = 16;
    c.strokeStyle = '#a3201d';
    c.beginPath();
    c.arc(0, 0, 96, A(0.72), A(1));
    c.stroke();
    c.strokeStyle = '#241a16';
    for (let i = 0; i <= 20; i++) {
      c.lineWidth = i % 5 ? 3 : 7;
      c.beginPath();
      c.moveTo(Math.cos(A(i / 20)) * 104, Math.sin(A(i / 20)) * 104);
      c.lineTo(Math.cos(A(i / 20)) * (i % 5 ? 90 : 80), Math.sin(A(i / 20)) * (i % 5 ? 90 : 80));
      c.stroke();
    }
    c.fillStyle = '#241a16';
    c.textAlign = 'center';
    c.font = '600 27px Oswald';
    c.fillText('ДАВЛЕНИЕ', 0, 54);
    c.fillText('СВЕРХУ', 0, 84);
  });

/** Капсула лежит вдоль x. */
function capsuleGeometry(): THREE.BufferGeometry {
  const along = (g: THREE.BufferGeometry, x: number, c: THREE.ColorRepresentation) => paint(put(g, x, 0, 0, 0, 0, Math.PI / 2), c);
  return weld(
    along(cyl(0.0205, 0.0205, 0.084, 22), 0, '#7a1c1e'),
    ...[-1, 1].flatMap(s => [
      along(cyl(0.0245, 0.0245, 0.011, 22), s * 0.036, '#2f2a28'),
      along(lathe([[0, -0.008], [0.0225, -0.008], [0.0225, 0.004], [0.014, 0.011], [0, 0.012]], 20), s * 0.05, '#d8a743'), // prettier-ignore
    ]),
    along(cyl(0.0212, 0.0212, 0.02, 22), 0, '#efe2b8'),
    ...[0, 1, 2].map(i =>
      paint(put(box(0.014, 0.0015, 0.004, 0.0005), 0, Math.cos(i * 2.1) * 0.0212, Math.sin(i * 2.1) * 0.0212, i * 2.1), '#7a1c1e'),
    ),
  );
}

export function createTube(mats: Mats, tweens: Tweens, audio: Audio): Tube {
  const root = group(),
    pipe = group(),
    stand = group();
  // стояк: труба, окошко, муфты
  const lower = WINDOW[0] - 0.22,
    upper = CEIL - WINDOW[1];
  pipe.add(
    mesh(cyl(R, R, lower, 24), mats.brass, 0, 0.22 + lower / 2, 0),
    mesh(cyl(R, R, upper, 24), mats.brass, 0, WINDOW[1] + upper / 2, 0),
  );
  const ring = (y: number, r = 0.045, h = 0.016) => pipe.add(mesh(cyl(r, r, h, 24), mats.brass, 0, y, 0));
  for (const y of [WINDOW[0], WINDOW[1]]) {
    ring(y, 0.043, 0.02);
    for (let i = 0; i < 6; i++) pipe.add(mesh(ball(0.0042, 8, 6), mats.brass, Math.cos(i * 1.047) * 0.044, y, Math.sin(i * 1.047) * 0.044));
  }
  for (const s of [-1, 1])
    pipe.add(mesh(cyl(0.0028, 0.0028, WINDOW[1] - WINDOW[0], 8), mats.brass, s * 0.036, (WINDOW[0] + WINDOW[1]) / 2, 0));
  for (const y of [1.16, 1.19, 1.74, 1.77]) ring(y, 0.042, 0.018);
  ring(CEIL - 0.012, 0.075, 0.024);
  bake(pipe);
  const pane = mesh(cyl(R * 0.94, R * 0.94, WINDOW[1] - WINDOW[0], 20), mats.glass, 0, (WINDOW[0] + WINDOW[1]) / 2, 0);
  pane.castShadow = false;
  pipe.add(pane);

  // приёмный ящик, раструб, лоток
  stand.add(
    contact(0.186, 0.23, 0, 0.0015, 0.055),
    mesh(box(0.178, 0.112, 0.096, 0.018), mats.brass, 0, 0.066, -0.005),
    mesh(lathe([[0.07, 0.112], [0.064, 0.13], [0.046, 0.15], [0.039, 0.19], [0.042, 0.2], [0.042, 0.226], [0.034, 0.23]], 28), mats.brass), // prettier-ignore
    mesh(box(0.15, 0.076, 0.004, 0.001), mats.dark, 0, 0.066, 0.0425),
    mesh(box(0.186, 0.012, 0.23, 0.005), mats.desk, 0, 0.006, 0.055),
    mesh(box(0.17, 0.003, 0.118, 0.001), mats.velvet, 0, 0.0125, 0.105),
    mesh(cyl(0.0052, 0.0052, 0.18, 12), mats.brass, 0, 0.021, 0.166, 0, 0, Math.PI / 2),
    ...[-1, 1].flatMap(s => [
      mesh(cyl(0.0052, 0.0052, 0.12, 12), mats.brass, s * 0.089, 0.021, 0.106, Math.PI / 2),
      mesh(ball(0.0085, 12, 8), mats.brass, s * 0.089, 0.023, 0.166),
      mesh(ball(0.0045, 8, 6), mats.brass, s * 0.076, 0.112, 0.043),
      mesh(ball(0.0045, 8, 6), mats.brass, s * 0.082, 0.02, 0.043),
    ]),
    // манометр
    mesh(cyl(0.046, 0.05, 0.02, 28), mats.brass, 0, 0.318, 0.044, Math.PI / 2),
  );
  bake(stand);
  const dial = mesh(
    new THREE.CircleGeometry(0.0405, 28),
    new THREE.MeshStandardMaterial({ map: dialFace(), roughness: 0.5 }),
    0,
    0.318,
    0.0546,
  );
  const needle = shape(
    weld(
      paint(put(box(0.003, 0.036, 0.0015, 0.0005), 0, 0.011, 0), '#a3201d'),
      paint(cyl(0.005, 0.005, 0.004, 12).rotateX(Math.PI / 2), '#241a16'),
    ),
    painted(0.4),
  );
  needle.position.set(0, 0.318, 0.0565);
  dial.castShadow = needle.castShadow = false;
  stand.add(dial, needle);

  const lid = bake(
    group(
      mesh(box(0.158, 0.086, 0.0055, 0.0025), mats.brass, 0, -0.043, 0),
      mesh(box(0.134, 0.062, 0.003, 0.001), mats.red, 0, -0.045, 0.0028),
      mesh(cyl(0.004, 0.004, 0.164, 10), mats.brass, 0, 0, 0, 0, 0, Math.PI / 2),
      mesh(cyl(0.0035, 0.0035, 0.04, 8), mats.brass, 0, -0.07, 0.013, 0, 0, Math.PI / 2),
    ),
  );
  lid.position.set(0, 0.109, 0.048);

  const geo = capsuleGeometry(),
    leather = painted(0.42),
    capsule = shape(geo, leather),
    flyer = shape(geo, leather);
  flyer.rotation.z = Math.PI / 2;
  flyer.castShadow = false;
  // бумажка высунулась из капсулы
  const slip = shape(
    weld(
      paint(put(cyl(0.0125, 0.0125, 0.03, 14), 0.072, 0, 0, 0, 0, Math.PI / 2), '#f4ead0'),
      paint(put(cyl(0.0132, 0.0132, 0.005, 14), 0.076, 0, 0, 0, 0, Math.PI / 2), '#b3201d'),
    ),
    painted(0.85),
  );
  slip.castShadow = false;
  capsule.add(slip);
  stand.add(lid);
  root.add(pipe, stand, capsule, flyer);
  hitBox(root, 0.2, 0.46, 0.25, { type: 'tube', label: 'Пневмопочта' }, 0, 0.23, 0.05);

  let landed = false, // в лотке лежит капсула
    flying = false,
    push = 0, // рывок стрелки манометра
    t = 0;
  const FLOOR = 0.0385;
  /** Вся сцена прилёта — функция времени: её легко оборвать и начать заново. */
  const pose = (time: number) => {
    const rush = smooth(0, 0.25, time) * (1 - smooth(0.6, 0.78, time));
    pipe.rotation.set(Math.sin(time * 95) * 0.0016 * rush, 0, Math.sin(time * 81) * 0.0022 * rush);
    const fall = clamp((time - 0.42) / 0.26);
    flyer.visible = fall > 0 && fall < 1;
    flyer.position.y = mix(0.9, 0.24, fall);
    const hit = clamp((time - 0.72) / 0.22);
    stand.scale.set(1 + 0.05 * Math.sin(hit * Math.PI), 1 - 0.07 * Math.sin(hit * Math.PI), 1);
    // крышка: рывком вверх, потом стучит, успокаиваясь
    const open = smooth(0.72, 0.8, time) * (1 - smooth(0.98, 1.12, time)),
      clap = time > 1.12 ? Math.abs(Math.sin((time - 1.12) * 15)) * Math.exp(-(time - 1.12) * 8) * 0.55 : 0;
    lid.rotation.x = -(open * 1.75 + clap);
    if (time < 0.72) {
      // прежняя капсула уступает место
      const s = landed ? 1 - smooth(0, 0.16, time) : 0;
      capsule.visible = s > 0.01;
      capsule.scale.setScalar(Math.max(0.01, s));
      return;
    }
    const roll = ease.out(clamp((time - 0.74) / 0.55)),
      z = mix(0.03, 0.128, roll) - 0.018 * Math.sin(clamp((time - 1.12) / 0.38) * Math.PI);
    capsule.visible = true;
    capsule.scale.setScalar(1);
    capsule.position.set(-0.012, FLOOR + 0.03 * Math.abs(Math.cos(roll * 4.2)) * (1 - roll), z);
    capsule.rotation.set((z - 0.128) / 0.0245, 0.05 * (1 - roll) - 0.04, 0);
    const out = smooth(1.2, 1.48, time);
    slip.position.x = mix(-0.03, 0, out);
    slip.visible = out > 0;
  };
  const reset = () => {
    landed = flying = false;
    push = 0;
    pose(0);
    pipe.rotation.set(0, 0, 0);
  };
  reset();
  onPulse(dt => {
    // начальство дышит в трубу
    t += dt;
    push = damp(push, flying ? 1 : 0, flying ? 10 : 1.6, dt);
    const level = 0.42 + 0.05 * Math.sin(t * 0.7) + 0.02 * Math.sin(t * 5.3) + push * (0.5 + 0.03 * Math.sin(t * 60));
    needle.rotation.z = mix(2.2, -2.2, clamp(level)) * 0.98;
  });

  return {
    root,
    layout(narrow) {
      root.position.set(mix(0.735, 0.575, narrow), TOP, mix(-0.52, -0.55, narrow));
      root.rotation.y = mix(0.5, 0.35, narrow);
    },
    async deliver() {
      flying = true;
      audio.whoosh();
      let knocked = false;
      await tweens.run(
        FLIGHT,
        (_, raw) => {
          const time = raw * FLIGHT;
          if (!knocked && time >= 0.72) {
            knocked = true;
            audio.thunk();
          }
          pose(time);
        },
        ease.linear,
      );
      landed = true;
      flying = false;
    },
    reset,
  };
}
