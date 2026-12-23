import * as THREE from 'three';
import { SheetFactory } from './content/sheet.js';
import { makeImprint, stampOnto, SHAPES } from './content/imprint.js';
import { APPROVED } from './content/phrases.js';
import { CALLS, ENTER, TAKE, IDLE, LUNCH, CORRIDOR, DAY_END } from './content/calls.js';
import { Rng, Bag } from './core/rng.js';
import { ease } from './core/tween.js';
import { Doc } from './scene/document.js';
import { DOC, TOP } from './scene/desk.js';
import { HAND_REST } from './scene/body.js';
import { DOOR } from './scene/room.js';
import { roomView, docView, drawerView, phoneView, narrowness } from './views.js';

const OPEN = 9 * 60, CLOSE = 18 * 60, MINUTES_PER_SECOND = 1; // 9 часов = 9 минут
const WET = 3, INBOX_MAX = 4, STAND_Z = -0.95;
const DATE = new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' });

/**
 * Правила и сценарий дня.
 * phase: title → work → (ring → call) → over;  view: room | doc | drawer | phone
 */
export class Game {
  constructor(parts) {
    Object.assign(this, parts); // stage, mats, room, desk, clock, body, secretary, tweens, audio, ui
    this.rng = new Rng();
    this.bags = Object.fromEntries(Object.entries({ CALLS, ENTER, TAKE, IDLE, CORRIDOR, DAY_END }).map(([k, v]) => [k, new Bag(v, this.rng)]));
    this.ghost = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false }));
    this.ghost.visible = false; this.stage.scene.add(this.ghost);
    this.inbox = []; this.outbox = [];
    this.phase = 'title'; this.view = 'room';
    this.resetState();
  }

  // ─────────── жизненный цикл ───────────
  resetState() {
    this.tweens.clear();
    for (const d of [...this.inbox, ...this.outbox, ...(this.carried ?? []), this.current]) d?.dispose();
    this.inbox = []; this.outbox = []; this.carried = []; this.current = null;
    Object.assign(this, { minutes: OPEN, visitIn: 1.2, visiting: false, busy: false, wet: 0, lunch: 'none', speech: null, lampOn: true, ringT: 0, corridorIn: Infinity, tick: 0, drawerOpen: false, keepsake: null });
    this.factory = new SheetFactory();
    const { desk, body, secretary, room, clock } = this;
    desk.drawer.position.z = 0.215; desk.lunch.visible = false; desk.pie.visible = true; desk.pie.scale.set(1, 1, 1.25);
    desk.phone.handset.position.set(0, 0.132, -0.012); desk.phone.handset.rotation.set(0, 0, 0); desk.phone.root.rotation.z = 0;
    desk.dusty.visible = desk.web.visible = true;
    secretary.root.visible = false; secretary.carry.clear(); secretary.arms.forEach(a => (a.rotation.x = 0));
    room.door.rotation.y = 0; clock.bird.position.z = -0.06; body.state.fat = 1;
    body.right.root.position.set(HAND_REST.x, HAND_REST.y, HAND_REST.z); body.right.update();
    if (this.lostButton) { this.lostButton.removeFromParent(); this.lostButton = null; }
    body.belly.buttons.forEach(b => (b.visible = true));
    this.hold('round'); this.setLamp(true);
  }
  start() {
    this.ui.reset(); this.resetState();
    this.phase = 'work'; this.go('room');
    this.audio.chime();
  }
  finish(info) {
    this.phase = 'over'; this.go('room');
    this.ui.screenFor(this); this.ui.end({ ...info, doc: this.keepsake });
  }

  // ─────────── ракурсы ───────────
  go(view, instant) {
    this.view = view; this.frame(instant); this.ui.screenFor(this); this.ui.tip(null); this.ghost.visible = false;
    if (view !== 'drawer' && this.drawerOpen) this.slideDrawer(false);
    if (view === 'drawer' && !this.drawerOpen) this.slideDrawer(true);
  }
  frame(instant) {
    const { w, h } = this.stage, a = w / h;
    const v = { room: () => roomView(a), doc: () => docView(w, h, this.ui.freeRect(w, h)), drawer: () => drawerView(a), phone: () => phoneView(this.desk.phone.root.position, a) }[this.view]();
    this.stage.setView(v, instant);
  }
  resize() {
    this.stage.resize(); this.desk.layout(narrowness(this.stage.w / this.stage.h));
    const { trayIn, trayOut } = this.desk;
    this.inbox.forEach((d, i) => this.settle(d, trayIn, i)); this.outbox.forEach((d, i) => this.settle(d, trayOut, i));
    this.frame(true); this.stage.dirtyShadows();
  }
  settle(doc, tray, i) { const s = this.slot(tray, i); doc.root.position.set(s.x, s.y, s.z); doc.root.rotation.set(0, s.ry, 0); }
  slot(tray, i) { return { x: tray.position.x, y: TOP + 0.016 + i * 0.019, z: tray.position.z, rx: 0, ry: tray.rotation.y + Math.sin(i * 7 + 2) * 0.045, rz: 0 }; }

  // ─────────── печати ───────────
  hold(shape) {
    if (this.held === shape && this.heldMesh?.parent === this.body.right.root) { this.refreshImprint(); return; }
    const { stamps, stampHome, approveHome, drawer, root } = this.desk;
    if (this.held) { // вернуть прежнюю на место
      const old = stamps[this.held];
      if (this.held === 'approve') { drawer.add(old); old.position.copy(approveHome); } else { root.add(old); old.position.copy(stampHome[this.held]); }
      old.rotation.set(0, 0, 0);
    }
    this.held = shape; this.heldMesh = stamps[shape];
    this.body.right.root.add(this.heldMesh); this.heldMesh.position.set(0, 0, 0);
    this.stage.dirtyShadows(); this.refreshImprint();
  }
  refreshImprint() {
    const ap = this.held === 'approve';
    this.imprint = makeImprint(this.held, ap ? APPROVED : this.ui.phrase, { date: DATE });
    this.ui.setShape(this.held, this.wet); this.ui.preview(this.imprint, ap && this.wet < WET ? 0.2 : 1);
    this.ghost.material.map?.dispose();
    const t = new THREE.CanvasTexture(this.imprint); t.colorSpace = THREE.SRGBColorSpace; this.ghost.material.map = t; this.ghost.material.needsUpdate = true;
    this.ghost.scale.setScalar((SHAPES[this.held].size / 720) * DOC.w);
  }
  chooseShape(shape) { if (this.phase !== 'work' || this.busy) return; this.audio.click(); this.hold(shape); }

  async hand(to, time, easing) {
    const arm = this.body.right;
    const from = arm.root.position.clone(), end = new THREE.Vector3(to.x, to.y, to.z);
    await this.tweens.run(time, e => { arm.root.position.lerpVectors(from, end, e); arm.update(); }, easing);
  }
  async stampAt(point, uv) {
    const doc = this.current;
    if (!doc || this.busy || this.phase !== 'work') return;
    this.busy = true; this.ghost.visible = false;
    const shape = this.held, approve = shape === 'approve', dry = approve && this.wet < WET;
    const angle = this.rng.float(-0.32, 0.32), y = TOP + 0.006 + doc.height;
    this.heldMesh.rotation.y = -angle;
    await this.hand({ x: point.x, y: y + 0.15, z: point.z }, 0.17, ease.out);
    await this.hand({ x: point.x, y, z: point.z }, 0.07, ease.in);
    const [px, py] = doc.toPixels(uv);
    stampOnto(doc.ctx, this.imprint, shape, px, py, angle, dry ? 0.09 : 0.92, doc.isArt && !dry);
    doc.tex.needsUpdate = true; this.audio.stamp(dry); this.stage.shake = dry ? 0.25 : 1; navigator.vibrate?.(dry ? 10 : 35);
    if (!dry) doc.stamps.push(approve ? APPROVED : this.ui.phrase);
    await this.tweens.wait(0.09);
    if (!dry) this.imprint = makeImprint(shape, approve ? APPROVED : this.ui.phrase, { date: DATE }); // каждый оттиск изношен по-своему
    await this.hand({ x: point.x, y: y + 0.12, z: point.z + 0.03 }, 0.12, ease.out);
    await this.hand(HAND_REST, 0.26);
    this.heldMesh.rotation.y = 0; this.busy = false;
    if (dry) this.ui.toast('Сухо. Печать не помнит, как это делается. Чернила — в ящике.');
    if (approve && !dry) this.scandal();
  }

  // ─────────── документы ───────────
  async takeDoc() {
    if (this.phase !== 'work' || this.busy) return;
    if (this.current) return this.go('doc');
    const doc = this.inbox.pop();
    if (!doc) { this.ui.toast('Входящих нет. Позвоните в звонок — принесут.'); return; }
    this.current = doc; this.busy = true; this.audio.paper(); this.go('doc');
    await this.tweens.move(doc.root, { x: DOC.x, y: TOP + 0.005, z: DOC.z, rx: 0, ry: 0, rz: 0 }, 0.6, { arc: 0.14 });
    this.busy = false;
  }
  async sendDoc() {
    const doc = this.current;
    if (this.phase !== 'work' || this.busy || !doc) return;
    if (!doc.stamps.length) { this.ui.toast('Без печати нельзя. Без печати он ещё искусство.'); this.go('doc'); return; }
    this.busy = true; this.current = null; this.keep(doc); this.audio.paper(); this.go('room');
    const i = this.outbox.push(doc) - 1;
    await this.tweens.move(doc.root, this.slot(this.desk.trayOut, i), 0.6, { arc: 0.16 });
    this.busy = false;
    if (this.outbox.length >= 2) this.visitIn = Math.min(this.visitIn, 3);
  }
  keep(doc) {
    const c = (this.keepsake ??= Object.assign(document.createElement('canvas'), { width: 360, height: 509 }));
    c.getContext('2d').drawImage(doc.canvas, 0, 0, 360, 509);
  }

  // ─────────── секретарша ───────────
  say(text, sec = 3.4) { this.speech = { text, left: sec }; }
  async visit() {
    if (this.visiting) return;
    this.visiting = true;
    const { secretary: s, room, desk, tweens, stage } = this;
    const bringLunch = this.lunch === 'none' && this.minutes >= 13 * 60;
    this.audio.knock(); await tweens.wait(0.55);
    // документы создаём по одному за кадр, пока дверь закрыта, — без рывков
    const n = this.phase === 'work' ? Math.min(INBOX_MAX - this.inbox.length, this.rng.int(2, 3)) : 0;
    for (let i = 0; i < n; i++) {
      const d = new Doc(this.factory.make(), this.mats, stage.maxAniso); this.carried.push(d);
      s.carry.add(d.root); d.root.position.set(0, i * 0.02, 0); d.root.rotation.set(0, 0, 0); await tweens.wait(0.04);
    }
    s.root.position.set(DOOR.x, 0, -4.85); s.root.rotation.y = 0; s.root.visible = true; s.arms.forEach(a => (a.rotation.x = n || bringLunch ? -0.78 : 0));
    this.audio.door(true); await tweens.run(0.45, e => (room.door.rotation.y = e * 1.65));
    const ix = desk.trayIn.position.x, ox = desk.trayOut.position.x;
    await s.walk(DOOR.x, -3.6); await s.walk(ix, STAND_Z); await s.face(0);
    if (bringLunch) { this.lunch = 'served'; this.say(LUNCH, 4.5); } else this.say(n ? this.bags.ENTER.draw() : this.bags.IDLE.draw());
    while (this.carried.length) {
      const d = this.carried[0]; stage.scene.attach(d.root);
      const to = this.slot(desk.trayIn, this.inbox.length); this.audio.paper();
      await tweens.move(d.root, to, 0.4, { arc: 0.08 });
      this.carried.shift(); this.inbox.push(d);
    }
    if (bringLunch) {
      const l = desk.lunch, home = l.position.clone(); l.visible = true; l.position.set(ix, 1.05, -0.55); this.audio.click();
      await tweens.move(l, home, 0.5, { arc: 0.1 });
    }
    await s.hold(false);
    if (this.outbox.length && this.phase === 'work') {
      await s.walk(ox, STAND_Z); await s.face(0); await s.hold(true);
      const taken = this.outbox.splice(0); this.audio.paper(); this.carried.push(...taken);
      await Promise.all(taken.map((d, i) => tweens.move(d.root, { x: ox, y: 1.02 + i * 0.02, z: STAND_Z + 0.36, ry: 0 }, 0.45, { arc: 0.1 })));
      taken.forEach(d => s.carry.attach(d.root));
      this.say(this.bags.TAKE.draw(), 2.6); await tweens.wait(0.7); this.corridorIn = 7;
    } else await tweens.wait(0.5);
    await s.walk(DOOR.x, -3.7); await s.walk(DOOR.x, -4.85);
    this.audio.door(false); await tweens.run(0.4, e => (room.door.rotation.y = (1 - e) * 1.65));
    s.root.visible = false; this.carried.forEach(d => d.dispose()); this.carried = [];
    this.visiting = false; this.visitIn = 26;
  }
  ringBell() {
    this.audio.bell();
    if (this.phase !== 'work') return;
    if (this.visiting) this.say('Иду я, иду!', 1.8); else this.visitIn = Math.min(this.visitIn, 0.4);
  }

  // ─────────── ящик и роковое одобрение ───────────
  slideDrawer(open) {
    this.drawerOpen = open; this.audio.drawer();
    this.tweens.move(this.desk.drawer, { z: open ? 0.6 : 0.215 }, 0.55, { easing: open ? ease.out : ease.inOut });
  }
  openDrawer() { if (this.phase === 'work' && !this.busy) this.go('drawer'); }
  closeDrawer() { if (!this.busy) this.go(this.current ? 'doc' : 'room'); }
  async takeApprove() {
    if (this.busy || this.held === 'approve') return;
    this.audio.click(); this.hold('approve');
    if (this.desk.web.visible) { this.desk.web.visible = false; this.ui.toast('Вы сдули паутину. Паук подал жалобу.'); }
    this.busy = true; await this.hand({ x: 0.72, y: 0.76, z: 0.74 }, 0.3); this.busy = false;
  }
  async dip() {
    if (this.busy) return;
    if (this.held !== 'approve') { this.ui.toast('Сначала возьмите печать «Одобрено».'); return; }
    this.busy = true;
    const p = new THREE.Vector3(0.09, 0.034, -0.02).add(this.desk.drawer.position);
    await this.hand({ x: p.x, y: p.y + 0.09, z: p.z }, 0.2); await this.hand(p, 0.12, ease.in);
    this.audio.squish(); this.wet = Math.min(WET, this.wet + 1); this.desk.dusty.visible = false;
    await this.tweens.wait(0.12); await this.hand({ x: p.x - 0.1, y: p.y + 0.11, z: p.z + 0.06 }, 0.2);
    this.refreshImprint(); this.busy = false;
    this.ui.toast(['', 'Чернила зашипели. Мало.', 'Резина вспоминает. Ещё разок.', 'Печать готова. А вы?'][this.wet], 2600);
  }
  async scandal() {
    this.keep(this.current); this.phase = 'hush'; this.ui.screenFor(this); this.ui.hint('Тишина. Даже часы замолчали.');
    await this.tweens.wait(1.9);
    this.phase = 'ring'; this.ringT = 0; this.nextRing = 0; this.go('phone'); this.hand({ x: 0.06, y: HAND_REST.y, z: 0.4 }, 0.5); this.ui.hint('Звонят. Возьмите трубку.');
  }
  async answer() {
    if (this.phase !== 'ring') return;
    this.phase = 'call'; this.audio.click(); this.ui.clearTags(); this.ui.hint('');
    const h = this.desk.phone.handset; this.desk.phone.root.rotation.z = 0;
    this.tweens.move(h, { x: -0.55, y: 0.75, z: 0.95, rz: 1.1, ry: 0.5 }, 0.7);
    const call = this.bags.CALLS.draw(), pitch = call.who === 'Мама' ? 1.9 : 1, run = (this.run = {});
    await this.ui.call(call, () => this.audio.mumble(pitch));
    if (this.run !== run || this.phase !== 'call') return;
    this.audio.click(); this.audio.dial(); h.position.set(-0.02, 0.018, 0.17); h.rotation.set(0, 0.3, 0); // трубка брошена рядом
    this.finish({ no: 'Приказ № 1251', title: 'Вы одобрили', text: call.end });
  }

  // ─────────── мелочи ───────────
  setLamp(on) { this.lampOn = on; const l = this.desk.lamp; l.shade.emissiveIntensity = on ? 0.7 : 0; l.bulb.visible = on; this.stage.lamp.visible = on; }
  async eat() {
    if (this.lunch !== 'served') return;
    this.lunch = 'eaten'; this.audio.chew(); const p = this.desk.pie;
    await this.tweens.run(1.1, e => p.scale.set(1 - Math.floor(e * 4) / 4 + 0.001, 1 - Math.floor(e * 4) / 4 + 0.001, 1.25)); p.visible = false;
    await this.tweens.run(0.7, e => (this.body.state.fat = 1 + 0.055 * e), ease.back);
    // пуговица не выдержала
    const b = this.body.belly.buttons[2], fly = (this.lostButton = b.clone()); this.stage.scene.add(fly);
    b.getWorldPosition(fly.position); b.visible = false; this.audio.pop(); this.stage.shake = 0.4;
    this.ui.toast('Пуговица покинула рубашку по собственному желанию.');
    await this.tweens.move(fly, { x: 0.5, y: 1.3, z: -3.9, rx: 14, rz: 9 }, 0.5, { easing: ease.linear, arc: 0.35 });
    await this.tweens.move(fly, { x: 0.75, y: 0.02, z: -3.1, rx: Math.PI / 2, rz: 0 }, 0.5, { easing: ease.in });
  }

  /** Клик по предмету или его ярлыку. */
  act(action, hit) {
    if (this.phase === 'ring') { if (action?.type === 'phone') this.answer(); return; }
    if (this.phase !== 'work' || !action) return;
    const { type } = action;
    if (this.view === 'drawer') { if (type === 'approve') this.takeApprove(); else if (type === 'pad') this.dip(); return; }
    if (type === 'doc' && this.view === 'doc') return void (hit?.uv && this.stampAt(hit.point, hit.uv));
    const map = {
      inbox: () => this.takeDoc(), doc: () => this.go('doc'), outbox: () => (this.current ? this.sendDoc() : this.ui.toast('Лоток проверенных. Сюда — только с печатью.')),
      stamp: () => this.chooseShape(action.shape), drawer: () => this.openDrawer(), bell: () => this.ringBell(), lunch: () => this.eat(),
      phone: () => { this.audio.dial(); this.ui.toast('Длинные гудки. Кто-то дышит им в такт.'); },
      lamp: () => { this.audio.click(); this.setLamp(!this.lampOn); }, tea: () => { this.audio.slurp(); this.ui.toast('Чай остыл ещё при предыдущем цензоре.'); },
    };
    map[type]?.();
  }
  moveGhost(hit) {
    const show = !!hit?.uv && this.view === 'doc' && this.phase === 'work' && !this.busy;
    this.ghost.visible = show; if (show) this.ghost.position.set(hit.point.x, hit.point.y + 0.004, hit.point.z);
  }

  // ─────────── каждый кадр ───────────
  update(dt) {
    const { phase, ui } = this;
    if (phase === 'work') {
      const before = Math.floor(this.minutes / 60);
      this.minutes = Math.min(CLOSE, this.minutes + dt * MINUTES_PER_SECOND);
      if (Math.floor(this.minutes / 60) !== before && this.minutes < CLOSE) this.cuckoo();
      if (this.minutes >= CLOSE) this.closeDay();
      if (!this.visiting && this.phase === 'work') { this.visitIn -= dt; if (!this.inbox.length && !this.current) this.visitIn = Math.min(this.visitIn, 2.5); if (this.visitIn <= 0) this.visit(); }
      if ((this.corridorIn -= dt) <= 0) { this.corridorIn = Infinity; ui.toast(this.bags.CORRIDOR.draw(), 4200); this.audio.sob(); }
    }
    if (phase === 'ring') {
      this.ringT += dt; const on = this.ringT % 2.4 < 1; this.desk.phone.root.rotation.z = on ? Math.sin(this.ringT * 75) * 0.022 : 0;
      if (this.ringT >= this.nextRing) { this.audio.ring(); this.nextRing += 2.4; }
      if (this.ringT > 24) this.answer();
    }
    const swing = this.clock.set(this.minutes, phase === 'hush' ? 0 : dt);
    if (phase !== 'hush' && Math.sign(swing) !== this.tick) { this.tick = Math.sign(swing); if (phase === 'work') this.audio.tick(this.tick > 0); }
    const day = (this.minutes - OPEN) / (CLOSE - OPEN); this.stage.setDaylight(day); this.room.setDaylight(day);
    this.body.update(dt);
    if (this.speech && (this.speech.left -= dt) <= 0) this.speech = null;
  }
  /** После рендера камеры: подписи в экранных координатах. */
  overlay() {
    const { ui, stage, desk } = this, at = (x, y, z) => stage.project(new THREE.Vector3(x, y, z)), P = desk.trayIn.position, Q = desk.trayOut.position;
    ui.bubble(this.speech && this.phase !== 'over' && this.view !== 'drawer' ? this.speech.text : null, this.speech && (this.view === 'doc' ? { x: this.ui.freeRect(stage.w, stage.h).w / 2, y: 150 } : stage.project(this.secretary.headTop())));
    if (this.phase === 'ring') { const p = desk.phone.root.position; ui.tag('phone', 'Снять трубку', at(p.x, TOP - 0.02, p.z + 0.17), { hot: true }); return; }
    if (this.phase !== 'work') { ui.clearTags(); return; }
    const m = Math.floor(this.minutes); ui.time(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
    const room = this.view === 'room', drawer = this.view === 'drawer';
    ui.tag('inbox', room && !this.current && (this.inbox.length ? `Входящие: ${this.inbox.length}` : 'Входящих нет'), at(P.x, TOP, P.z + 0.28), { hot: this.inbox.length > 0 });
    ui.tag('doc', room && this.current && 'Продолжить', at(DOC.x, TOP, DOC.z + 0.08), { hot: true });
    ui.tag('outbox', room && this.outbox.length > 0 && `Проверено: ${this.outbox.length}`, at(Q.x, TOP, Q.z + 0.28));
    ui.tag('drawer', room && 'Ящик стола', { x: stage.w * 0.86, y: stage.h - 64 });
    ui.tag('lunch', room && this.lunch === 'served' && 'Пирожок', at(desk.lunch.position.x, TOP, desk.lunch.position.z + 0.08));
    const D = desk.drawer.position;
    ui.tag('approve', drawer && this.held !== 'approve' && 'Взять «Одобрено»', at(D.x - 0.13, D.y, D.z + 0.09));
    ui.tag('pad', drawer && this.held === 'approve' && (this.wet < WET ? `Макнуть ${this.wet}/${WET}` : 'Хватит, мокрая'), at(D.x + 0.1, D.y, D.z + 0.09), { hot: this.wet < WET });
    ui.canSend(!!this.current?.stamps.length);
    ui.hint(this.hintText());
  }
  hintText() {
    if (this.view === 'drawer') return this.held === 'approve' ? (this.wet < WET ? 'Печать пересохла. Смочите её чернилами.' : 'Закройте ящик. Или одумайтесь.') : 'Единственная печать, которой не пользовались.';
    if (this.view === 'doc') return this.current?.stamps.length ? 'Можно ещё раз. Можно много раз.' : 'Выберите формулировку и ударьте по листу.';
    if (this.current) return 'Документ ждёт вашего гнева.';
    return this.inbox.length ? 'Возьмите документ из лотка входящих.' : 'Секретарша уже несёт.';
  }
  async cuckoo() {
    this.audio.cuckoo(); const b = this.clock.bird.position;
    await this.tweens.run(0.2, e => (b.z = -0.06 + 0.2 * e)); await this.tweens.wait(0.7); await this.tweens.run(0.25, e => (b.z = 0.14 - 0.2 * e));
  }
  async closeDay() {
    this.phase = 'closing'; this.ui.clearTags(); this.ui.time('18:00'); this.ui.hint('18:00. Искусство подождёт до завтра.');
    this.go('room'); this.audio.chime(); await this.tweens.wait(3.2);
    this.finish({ no: 'Акт о закрытии дня', title: 'Рабочий день окончен', text: this.bags.DAY_END.draw() });
  }
}
