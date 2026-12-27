import '../css/style.css';
import * as THREE from 'three';
import { Stage } from './core/stage.ts';
import { Tweens } from './core/tween.ts';
import { Audio } from './core/audio.ts';
import type { Action } from './scene/kit.ts';
import { createMaterials, pending } from './scene/materials.ts';
import { createRoom } from './scene/room.ts';
import { createClock } from './scene/clock.ts';
import { createDesk } from './scene/desk.ts';
import { createBody, LOOK } from './scene/body.ts';
import { createTube } from './scene/tube.ts';
import { Secretary } from './scene/secretary.ts';
import { ready as facesReady } from './content/faces/index.ts';
import { UI } from './ui.ts';
import { Game } from './game/index.ts';

declare global {
  interface Window {
    __game?: unknown;
  }
}
const FONTS = [
  '600 20px Oswald',
  '400 20px "PT Mono"',
  '400 20px "Old Standard TT"',
  '700 20px "Old Standard TT"',
  '400 20px "Marck Script"',
];
const DEBUG = /[?&](debug|qa)\b/.test(location.search),
  QA = /[?&]qa\b/.test(location.search); // цикл не крутится, кадры считает step()

async function boot(): Promise<void> {
  await Promise.all(FONTS.flatMap(f => ['Жж', 'Aa1'].map(t => document.fonts.load(f, t)))).catch(() => {});
  const stage = new Stage(document.getElementById('gl') as HTMLCanvasElement),
    mats = createMaterials(),
    tweens = new Tweens(),
    audio = new Audio();
  const room = createRoom(mats),
    clock = createClock(mats),
    desk = createDesk(mats, stage),
    body = createBody(mats),
    tube = createTube(mats, tweens, audio),
    secretary = new Secretary(mats, tweens, audio);
  stage.scene.add(room.root, clock.root, desk.root, body.root, tube.root, secretary.root);

  let game: Game;
  const press =
    <A extends unknown[]>(fn: (...a: A) => void) =>
    (...a: A) => {
      audio.unlock();
      fn(...a);
    };
  const ui: UI = new UI({
    phrase: () => game?.refreshImprint(),
    shape: press(s => game.chooseShape(s)),
    send: press(() => void game.sendDoc()),
    back: press(() => game.go('room')),
    drawer: press(() => game.openDrawer()),
    close: press(() => game.closeDrawer()),
    start: press(() => game.start()),
    restart: press(() => game.start()),
    sound: press(() => {
      audio.setMuted(!audio.muted);
      ui.sound(!audio.muted);
    }),
    tag: press(type => game.act({ type })),
    page: () => audio.paper(),
  });
  game = new Game({ stage, mats, room, clock, desk, body, secretary, tube, tweens, audio, ui });
  addEventListener('resize', () => game.resize());
  game.resize();
  await Promise.all([...pending, facesReady]);
  game.factory.warm();

  // ── ввод: тап — действие, протяжка в кабинете — осмотреться ──
  type Pick = { action: Action; hit: THREE.Intersection } | undefined;
  const ray = new THREE.Raycaster(),
    ptr = new THREE.Vector2(),
    canvas = stage.canvas;
  const pick = (e: PointerEvent): Pick => {
    ptr.set((e.clientX / stage.w) * 2 - 1, 1 - (e.clientY / stage.h) * 2);
    ray.setFromCamera(ptr, stage.camera);
    if (game.view === 'doc' && game.current) {
      const [h] = ray.intersectObject(game.current.sheet, false);
      if (h) return { action: { type: 'doc' }, hit: h };
    }
    const act = (h: THREE.Intersection) => h.object.userData.action as Action | undefined;
    const inside = (h: THREE.Intersection) => ['approve', 'pad'].includes(act(h)?.type ?? '');
    let h: THREE.Intersection | undefined;
    if (game.view === 'drawer') h = ray.intersectObject(desk.drawer, true).find(inside);
    else {
      const roots: THREE.Object3D[] = [desk.root, tube.root];
      if (game.view === 'room') roots.push(room.root, clock.root);
      if (game.current) roots.push(game.current.root);
      h = ray.intersectObjects(roots, true).find(x => act(x) && !inside(x) && (act(x)!.type !== 'lunch' || game.lunch === 'served'));
    }
    return h && { action: act(h)!, hit: h };
  };
  let down: { x: number; y: number; yaw: number; pitch: number; drag: boolean } | null = null,
    hover: PointerEvent | null = null,
    lastMove = 0;
  const clamp = THREE.MathUtils.clamp;
  canvas.addEventListener('pointerdown', e => {
    audio.unlock();
    down = { x: e.clientX, y: e.clientY, yaw: stage.look.tYaw, pitch: stage.look.tPitch, drag: false };
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    lastMove = performance.now();
    if (down) {
      const dx = e.clientX - down.x,
        dy = e.clientY - down.y;
      if (Math.hypot(dx, dy) > 9) down.drag = true;
      if (down.drag && game.view === 'room') {
        stage.look.tYaw = clamp(down.yaw + dx * 0.0028, -LOOK.yaw, LOOK.yaw);
        stage.look.tPitch = clamp(down.pitch + dy * 0.0022, -LOOK.down, LOOK.up);
      }
    } else if (e.pointerType === 'mouse') hover = e;
  });
  const up = (e: PointerEvent) => {
    const d = down;
    down = null;
    if (!d || d.drag || e.type !== 'pointerup') return;
    const p = pick(e);
    if (p) game.act(p.action, p.hit);
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', () => {
    hover = null;
    ui.tip(null);
    game.ghost.visible = false;
  });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => {
    if (e.key === 'Escape') game.escape();
  });
  document.addEventListener('visibilitychange', () => audio.suspend(document.hidden));
  const applyHover = (e: PointerEvent) => {
    // не чаще раза за кадр
    const p = pick(e);
    const label = p && game.phase === 'work' && !(p.action.type === 'doc' && game.view === 'doc') && p.action.label;
    game.moveGhost(p?.hit);
    canvas.style.cursor = p ? 'pointer' : 'default';
    ui.tip(label || null, e.clientX, e.clientY);
  };

  // ── кадр: 60 к/с при движении, 30 в покое, 0 в фоне и под финальным экраном ──
  const stats = { frames: 0, ms: 0 };
  let last = performance.now(),
    acc = 0,
    idleFrames = 0;
  const live = (dt: number) => {
    tweens.tick(dt);
    game.update(dt);
    if (tweens.busy) {
      idleFrames = 0;
      stage.dirtyShadows();
    } else if (idleFrames++ === 0) stage.dirtyShadows();
    if ((acc += dt) > 20) {
      acc = 0;
      stage.dirtyShadows();
    }
    stage.updateCamera(dt);
  };
  const draw = () => {
    if (hover) {
      applyHover(hover);
      hover = null;
    }
    stage.render();
    game.overlay();
    stats.frames++;
  };
  function loop(now: number): void {
    requestAnimationFrame(loop);
    const gap = now - last,
      active = tweens.busy || stage.moving || now - lastMove < 120,
      still = game.phase === 'over' || game.phase === 'title' || game.paused;
    if (gap < (active ? 14 : still ? 95 : 31)) return;
    last = now;
    const t0 = performance.now();
    if (active) stage.adapt(gap);
    live(Math.min(gap / 1000, 0.25));
    draw();
    stats.ms += performance.now() - t0;
  }
  stage.renderer.compile(stage.scene, stage.camera);
  if (!QA) requestAnimationFrame(loop);
  ui.ready();
  if (DEBUG) {
    /** Прожить секунды без реального времени: обещания игры успевают выполняться между тиками. */
    const { port1, port2 } = new MessageChannel(),
      breathe = () =>
        new Promise<void>(r => {
          port1.onmessage = () => r();
          port2.postMessage(0);
        }); // setTimeout ждал бы по 4 мс на тик
    const step = async (seconds: number) => {
      for (let i = 0, n = Math.max(1, Math.round(seconds * 30)); i < n; i++) {
        live(1 / 30);
        await breathe();
      }
      stage.dirtyShadows();
      stage.renderer.info.reset();
      const t0 = performance.now();
      draw();
      const { calls, triangles } = stage.renderer.info.render;
      return { ms: +(performance.now() - t0).toFixed(1), calls, triangles, ...stage.renderer.info.memory };
    };
    window.__game = { THREE, game, stage, stats, tweens, ui, audio, room, desk, body, tube, clock, secretary, mats, step };
  }
  document.body.dataset.ready = '1';
}

boot().catch(err => {
  console.error(err);
  document.getElementById('btn-start')!.textContent = 'Нужен браузер с WebGL 2';
});
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !DEBUG)
  navigator.serviceWorker.register('sw.js').catch(() => {});
