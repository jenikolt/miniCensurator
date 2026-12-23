import '../css/style.css';
import * as THREE from 'three';
import { Stage } from './core/stage.js';
import { Tweens } from './core/tween.js';
import { Audio } from './core/audio.js';
import { createMaterials, pending } from './scene/kit.js';
import { createRoom } from './scene/room.js';
import { createClock } from './scene/clock.js';
import { createDesk } from './scene/desk.js';
import { createBody } from './scene/body.js';
import { Secretary } from './scene/secretary.js';
import { UI } from './ui.js';
import { Game } from './game.js';

const FONTS = ['600 20px Oswald', '400 20px "PT Mono"', '400 20px "Old Standard TT"', '700 20px "Old Standard TT"', '400 20px "Marck Script"'];

async function boot() {
  await Promise.all(FONTS.flatMap(f => ['Жж', 'Aa1'].map(t => document.fonts.load(f, t)))).catch(() => {});
  const stage = new Stage(document.getElementById('gl')), mats = createMaterials(), tweens = new Tweens(), audio = new Audio();
  const room = createRoom(mats), clock = createClock(mats), desk = createDesk(mats, stage), body = createBody(mats), secretary = new Secretary(mats, tweens, audio);
  stage.scene.add(room.root, clock.root, desk.root, body.root, secretary.root);

  let game;
  const press = fn => (...a) => { audio.unlock(); fn(...a); };
  const ui = new UI({
    phrase: () => game?.refreshImprint(),
    shape: press(s => game.chooseShape(s)),
    send: press(() => game.sendDoc()),
    back: press(() => game.go('room')),
    drawer: press(() => game.openDrawer()),
    close: press(() => game.closeDrawer()),
    start: press(() => game.start()),
    restart: press(() => game.start()),
    sound: press(() => { audio.setMuted(!audio.muted); ui.sound(!audio.muted); }),
    tag: press(type => game.act({ type })),
  });
  game = new Game({ stage, mats, room, clock, desk, body, secretary, tweens, audio, ui });
  addEventListener('resize', () => game.resize());
  game.resize();
  await Promise.all(pending);

  // ── ввод: тап — действие, протяжка в кабинете — осмотреться ──
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), canvas = stage.canvas;
  const pick = e => {
    ptr.set((e.clientX / stage.w) * 2 - 1, 1 - (e.clientY / stage.h) * 2); ray.setFromCamera(ptr, stage.camera);
    if (game.view === 'doc' && game.current) { const [h] = ray.intersectObject(game.current.sheet, false); if (h) return { action: { type: 'doc' }, hit: h }; }
    if (game.view === 'drawer') { const [h] = ray.intersectObject(desk.drawer, true).filter(x => ['approve', 'pad'].includes(x.object.userData.action?.type)); return h && { action: h.object.userData.action, hit: h }; }
    const roots = [desk.root]; if (game.current) roots.push(game.current.root);
    const hits = ray.intersectObjects(roots, true).filter(x => x.object.userData.action && (x.object.userData.action.type !== 'lunch' || game.lunch === 'served'));
    const h = hits.find(x => x.object.userData.action.type !== 'approve' && x.object.userData.action.type !== 'pad');
    return h && { action: h.object.userData.action, hit: h };
  };
  let down = null, lastMove = 0;
  canvas.addEventListener('pointerdown', e => { audio.unlock(); down = { x: e.clientX, y: e.clientY, yaw: stage.look.tYaw, pitch: stage.look.tPitch, drag: false }; canvas.setPointerCapture?.(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    lastMove = performance.now();
    if (down) {
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.hypot(dx, dy) > 9) down.drag = true;
      if (down.drag && game.view === 'room') {
        stage.look.tYaw = THREE.MathUtils.clamp(down.yaw + dx * 0.0028, -0.75, 0.75); stage.look.tPitch = THREE.MathUtils.clamp(down.pitch + dy * 0.0022, -0.35, 0.3);
      }
    } else if (e.pointerType === 'mouse') hover = e;
  });
  const up = e => { const d = down; down = null; if (d && !d.drag && e.type === 'pointerup') { const p = pick(e); if (p) game.act(p.action, p.hit); } };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', () => { hover = null; ui.tip(null); game.ghost.visible = false; });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => { if (e.key === 'Escape' && game.phase === 'work') game.view === 'drawer' ? game.closeDrawer() : game.go('room'); });
  document.addEventListener('visibilitychange', () => audio.suspend(document.hidden));
  let hover = null;
  const applyHover = () => { // не чаще раза за кадр
    const e = hover; hover = null; const p = pick(e);
    const label = p && game.phase === 'work' && !(p.action.type === 'doc' && game.view === 'doc') && p.action.label;
    game.moveGhost(p?.hit); canvas.style.cursor = p ? 'pointer' : 'default'; ui.tip(label || null, e.clientX, e.clientY);
  };

  // ── кадр: 60 к/с при движении, 30 в покое, 0 в фоне и под финальным экраном ──
  const stats = { frames: 0, ms: 0 };
  let last = performance.now(), acc = 0, idleFrames = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const gap = now - last, active = tweens.busy || stage.moving || now - lastMove < 120;
    const still = game.phase === 'over' || game.phase === 'title';
    if (gap < (active ? 14 : still ? 95 : 31)) return;
    last = now; const dt = Math.min(gap / 1000, 0.25), t0 = performance.now();
    if (active) stage.adapt(gap);
    tweens.tick(dt); game.update(dt);
    if (tweens.busy) { idleFrames = 0; stage.dirtyShadows(); } else if (idleFrames++ === 0) stage.dirtyShadows();
    if ((acc += dt) > 20) { acc = 0; stage.dirtyShadows(); }
    stage.updateCamera(dt); if (hover) applyHover();
    stage.render(); game.overlay();
    stats.frames++; stats.ms += performance.now() - t0;
  }
  stage.renderer.compile(stage.scene, stage.camera);
  requestAnimationFrame(loop);
  ui.ready();
  if (/[?&]debug\b/.test(location.search)) window.__game = { game, stage, stats, tweens, ui };
}

boot().catch(err => {
  console.error(err);
  document.getElementById('btn-start').textContent = 'Нужен браузер с WebGL 2';
});
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !/[?&]debug\b/.test(location.search)) navigator.serviceWorker.register('sw.js').catch(() => {});
