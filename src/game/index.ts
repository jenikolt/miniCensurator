import * as THREE from 'three';
import { SheetFactory } from '../content/sheet.ts';
import { TEXTS } from '../content/text/index.ts';
import { ARTS } from '../content/art/index.ts';
import { ARCHIVE } from '../content/archive/index.ts';
import { makeImprint, stampOnto, SHAPES } from '../content/imprint.ts';
import { APPROVED, PASS } from '../content/phrases.ts';
import { CALLS, ENTER, TAKE, IDLE, LUNCH, CORRIDOR, OWN } from '../content/story/calls.ts';
import { createDay, ending, react } from '../content/story/index.ts';
import { Rng, Bag } from '../core/rng.ts';
import { ease, type Ease, type Tweens } from '../core/tween.ts';
import { load, save } from '../core/store.ts';
import type { Stage } from '../core/stage.ts';
import type { Audio } from '../core/audio.ts';
import type { Action } from '../scene/kit.ts';
import type { Mats } from '../scene/materials.ts';
import type { Body, Clock, Desk, Room, Tube } from '../scene/api.ts';
import type { Secretary } from '../scene/secretary.ts';
import { Doc } from '../scene/document.ts';
import { DOC, TOP } from '../scene/desk.ts';
import { HAND_REST } from '../scene/body.ts';
import { DOOR } from '../scene/room.ts';
import { JOKES } from '../scene/jokes.ts';
import { roomView, docView, drawerView, phoneView, narrowness } from '../views.ts';
import type { UI } from '../ui.ts';
import {
  newStats,
  type ArchiveItem,
  type Call,
  type Day,
  type Directive,
  type Ending,
  type Meta,
  type Shape,
  type Slip,
} from '../types.ts';
import { outcomeOf, Supply, verdictOf } from './rules.ts';

const OPEN = 9 * 60,
  CLOSE = 18 * 60,
  OWN_AT = 16 * 60 + 20,
  MINUTES_PER_SECOND = 1; // 9 часов = 9 минут
const WET = 3,
  INBOX_MAX = 4,
  STAND_Z = -0.95;
const DATE = new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' });

export type Phase = 'title' | 'work' | 'hush' | 'ring' | 'call' | 'closing' | 'over';
export type View = 'room' | 'doc' | 'drawer' | 'phone';
interface Parts {
  stage: Stage;
  mats: Mats;
  room: Room;
  desk: Desk;
  clock: Clock;
  body: Body;
  secretary: Secretary;
  tube: Tube;
  tweens: Tweens;
  audio: Audio;
  ui: UI;
}
type Point = { x: number; y: number; z: number };
type Mail = { slip: Slip; order?: Directive };

/**
 * Правила и сценарий дня.
 * phase: title → work ⇄ (ring → call) → closing → over; после «Одобрено»: hush → ring → call → over.
 */
export class Game {
  stage: Stage;
  mats: Mats;
  room: Room;
  desk: Desk;
  clock: Clock;
  body: Body;
  secretary: Secretary;
  tube: Tube;
  tweens: Tweens;
  audio: Audio;
  ui: UI;

  rng = new Rng();
  bags = {
    CALLS: new Bag(CALLS, this.rng),
    ENTER: new Bag(ENTER, this.rng),
    TAKE: new Bag(TAKE, this.rng),
    IDLE: new Bag(IDLE, this.rng),
    CORRIDOR: new Bag(CORRIDOR, this.rng),
  };
  jokes = new Map<string, Bag<string>>();
  content = { TEXTS, ARTS, ARCHIVE, makeImprint };
  saved = load();
  factory = new SheetFactory();
  supply = new Supply(ARCHIVE, this.saved.seen, this.rng);
  day: Day = createDay(this.rng, this.saved.days);
  stats = newStats();

  phase: Phase = 'title';
  view: View = 'room';
  inbox: Doc[] = [];
  outbox: Doc[] = [];
  carried: Doc[] = [];
  current: Doc | null = null;
  ghost: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  held: Shape | null = null;
  heldMesh: THREE.Object3D | null = null;
  imprint!: HTMLCanvasElement;
  keepsake: HTMLCanvasElement | null = null;
  lostButton: THREE.Object3D | null = null;

  minutes = OPEN;
  visitIn = 1.2;
  visiting = false;
  busy = false;
  paused = false; // открыта бумага: время стоит
  wet = 0;
  lunch: 'none' | 'served' | 'eaten' = 'none';
  speech: { text: string; left: number } | null = null;
  lampOn = true;
  drawerOpen = false;
  ringT = 0;
  nextRing = 0;
  corridor: { in: number; text: string }[] = [];
  tick = 0;
  run = 0; // номер партии: обрывает старые диалоги

  order: Directive | null = null;
  beat = 0;
  mail: Mail[] = [];
  capsule: Mail | null = null; // прилетела, ждёт
  flying = false;
  lastMail: Mail | null = null;
  says: string[] = [];
  calls: Call[] = [];
  ownGiven = false;
  fatal = false;

  constructor(parts: Parts) {
    this.stage = parts.stage;
    this.mats = parts.mats;
    this.room = parts.room;
    this.desk = parts.desk;
    this.clock = parts.clock;
    this.body = parts.body;
    this.secretary = parts.secretary;
    this.tube = parts.tube;
    this.tweens = parts.tweens;
    this.audio = parts.audio;
    this.ui = parts.ui;
    this.ghost = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false }),
    );
    this.ghost.visible = false;
    this.stage.scene.add(this.ghost);
    this.ui.onVault = () => this.openVault();
    this.resetState();
  }

  // ─────────── жизненный цикл ───────────
  resetState(): void {
    this.tweens.clear();
    this.run++;
    for (const d of [...this.inbox, ...this.outbox, ...this.carried, this.current]) d?.dispose();
    this.inbox = [];
    this.outbox = [];
    this.carried = [];
    this.current = null;
    this.minutes = OPEN;
    this.visitIn = 1.2;
    this.visiting = this.busy = this.paused = this.drawerOpen = this.flying = this.ownGiven = this.fatal = false;
    this.wet = this.ringT = this.nextRing = this.tick = this.beat = 0;
    this.lunch = 'none';
    this.speech = this.keepsake = this.order = this.capsule = this.lastMail = null;
    this.corridor = [];
    this.mail = [];
    this.calls = [];
    this.saved = load();
    this.stats = newStats();
    this.factory = new SheetFactory();
    this.supply = new Supply(ARCHIVE, this.saved.seen, this.rng);
    this.day = createDay(this.rng, this.saved.days);
    this.day.beats.sort((a, b) => a.at - b.at);
    this.says = [this.day.morning];

    const { desk, body, secretary, room, clock } = this;
    desk.drawer.position.z = 0.215;
    desk.lunch.visible = false;
    desk.pie.visible = true;
    desk.pie.scale.set(1, 1, 1.25);
    desk.phone.handset.position.set(0, 0.132, -0.012);
    desk.phone.handset.rotation.set(0, 0, 0);
    desk.phone.root.rotation.z = 0;
    desk.dusty.visible = desk.web.visible = true;
    this.tube.reset();
    secretary.root.visible = false;
    secretary.carry.clear();
    secretary.arms.forEach(a => (a.rotation.x = 0));
    room.door.rotation.y = 0;
    clock.bird.position.z = -0.06;
    body.state.fat = 1;
    body.reset?.();
    body.right.root.position.set(HAND_REST.x, HAND_REST.y, HAND_REST.z);
    body.right.update();
    this.lostButton?.removeFromParent();
    this.lostButton = null;
    body.belly.buttons.forEach(b => (b.visible = true));
    this.hold('round');
    this.setLamp(true);
  }
  start(): void {
    this.ui.reset();
    this.resetState();
    this.phase = 'work';
    this.go('room');
    this.ui.order(null);
    this.ui.toast(this.day.title, 5000);
    this.audio.chime();
  }
  finish(info: Ending): void {
    this.phase = 'over';
    this.go('room');
    const { own, outcomes: o } = this.stats;
    this.audio.ending(this.fatal ? 'dry' : own === 'passed' ? 'warm' : o.smuggled > 2 ? 'sly' : 'dry');
    this.ui.order(null);
    this.saved.days = [...this.saved.days.filter(d => d !== this.day.id), this.day.id].slice(-12);
    save(this.saved);
    this.ui.end(info, this.stats, this.keepsake, { seen: this.saved.seen.length, all: ARCHIVE.length });
  }

  // ─────────── ракурсы ───────────
  go(view: View, instant = false): void {
    this.view = view;
    this.frame(instant);
    this.ui.screenFor(this);
    this.ui.tip(null);
    this.ghost.visible = false;
    if (view !== 'drawer' && this.drawerOpen) this.slideDrawer(false);
    if (view === 'drawer' && !this.drawerOpen) this.slideDrawer(true);
  }
  frame(instant = false): void {
    const { w, h } = this.stage,
      a = w / h;
    const v = {
      room: () => roomView(a),
      doc: () => docView(w, h, this.ui.freeRect(w, h)),
      drawer: () => drawerView(a),
      phone: () => phoneView(this.desk.phone.root.position, a),
    }[this.view]();
    this.stage.setView(v, instant);
  }
  resize(): void {
    this.stage.resize();
    const n = narrowness(this.stage.w / this.stage.h);
    this.desk.layout(n);
    this.tube.layout(n);
    this.inbox.forEach((d, i) => this.settle(d, this.desk.trayIn, i));
    this.outbox.forEach((d, i) => this.settle(d, this.desk.trayOut, i));
    this.frame(true);
    this.stage.dirtyShadows();
  }
  settle(doc: Doc, tray: THREE.Object3D, i: number): void {
    const s = this.slot(tray, i);
    doc.root.position.set(s.x, s.y, s.z);
    doc.root.rotation.set(0, s.ry, 0);
  }
  slot(tray: THREE.Object3D, i: number) {
    return {
      x: tray.position.x,
      y: TOP + 0.016 + i * 0.019,
      z: tray.position.z,
      rx: 0,
      ry: tray.rotation.y + Math.sin(i * 7 + 2) * 0.045,
      rz: 0,
    };
  }

  // ─────────── печати ───────────
  hold(shape: Shape): void {
    if (this.held === shape && this.heldMesh?.parent === this.body.right.root) {
      this.refreshImprint();
      return;
    }
    const { stamps, stampHome, approveHome, drawer, root } = this.desk;
    if (this.held) {
      // вернуть прежнюю на место
      const old = stamps[this.held];
      if (this.held === 'approve') {
        drawer.add(old);
        old.position.copy(approveHome);
      } else {
        root.add(old);
        old.position.copy(stampHome[this.held]);
      }
      old.rotation.set(0, 0, 0);
    }
    this.held = shape;
    this.heldMesh = stamps[shape];
    this.body.right.root.add(this.heldMesh);
    this.heldMesh.position.set(0, 0, 0);
    this.stage.dirtyShadows();
    this.refreshImprint();
  }
  /** Что написано на печати в руке. */
  phrase(shape: Shape): string {
    return shape === 'approve' ? APPROVED : shape === 'pass' ? PASS : this.ui.phrase;
  }
  refreshImprint(): void {
    const shape = this.held!;
    this.imprint = makeImprint(shape, this.phrase(shape), { date: DATE });
    this.ui.setShape(shape, this.wet, this.order);
    this.ui.preview(this.imprint, shape === 'approve' && this.wet < WET ? 0.2 : 1);
    this.ghost.material.map?.dispose();
    const t = new THREE.CanvasTexture(this.imprint);
    t.colorSpace = THREE.SRGBColorSpace;
    this.ghost.material.map = t;
    this.ghost.material.needsUpdate = true;
    this.ghost.scale.setScalar((SHAPES[shape].size / 720) * DOC.w);
  }
  chooseShape(shape: Shape): void {
    if (this.phase !== 'work' || this.busy || this.paused) return;
    this.audio.click();
    this.hold(shape);
  }
  async hand(to: Point, time: number, easing?: Ease): Promise<void> {
    const arm = this.body.right;
    const from = arm.root.position.clone(),
      end = new THREE.Vector3(to.x, to.y, to.z);
    await this.tweens.run(
      time,
      e => {
        arm.root.position.lerpVectors(from, end, e);
        arm.update();
      },
      easing,
    );
  }
  async stampAt(point: Point, uv: { x: number; y: number }): Promise<void> {
    const doc = this.current,
      shape = this.held;
    if (!doc || !shape || !this.heldMesh || this.busy || this.paused || this.phase !== 'work') return;
    this.busy = true;
    this.ghost.visible = false;
    const approve = shape === 'approve',
      dry = approve && this.wet < WET;
    const angle = this.rng.float(-0.32, 0.32) * (shape === 'pass' ? 0.5 : 1),
      y = TOP + 0.006 + doc.height;
    this.heldMesh.rotation.y = -angle;
    await this.hand({ x: point.x, y: y + 0.15, z: point.z }, 0.17, ease.out);
    await this.hand({ x: point.x, y, z: point.z }, 0.07, ease.in);
    const [px, py] = doc.toPixels(uv);
    stampOnto(doc.ctx, this.imprint, shape, px, py, angle, dry ? 0.09 : 0.92, doc.framed && !dry);
    doc.tex.needsUpdate = true;
    this.audio.stamp(dry, shape);
    this.stage.shake = dry ? 0.25 : 1;
    navigator.vibrate?.(dry ? 10 : 35);
    if (!dry) doc.stamps.push(shape);
    await this.tweens.wait(0.09);
    if (!dry) this.imprint = makeImprint(shape, this.phrase(shape), { date: DATE }); // каждый оттиск изношен по-своему
    await this.hand({ x: point.x, y: y + 0.12, z: point.z + 0.03 }, 0.12, ease.out);
    await this.hand(HAND_REST, 0.26);
    this.heldMesh.rotation.y = 0;
    this.busy = false;
    if (dry) this.ui.toast('Сухо. Печать не помнит, как это делается. Чернила — в ящике.');
    if (approve && !dry) void this.scandal();
  }

  // ─────────── документы ───────────
  async takeDoc(): Promise<void> {
    if (this.phase !== 'work' || this.busy || this.paused) return;
    if (this.current) return this.go('doc');
    const doc = this.inbox.pop();
    if (!doc) {
      this.ui.toast('Входящих нет. Позвоните в звонок — принесут.');
      return;
    }
    this.current = doc;
    this.busy = true;
    this.audio.paper();
    this.go('doc');
    await this.tweens.move(doc.root, { x: DOC.x, y: TOP + 0.005, z: DOC.z, rx: 0, ry: 0, rz: 0 }, 0.6, { arc: 0.14 });
    this.busy = false;
  }
  async sendDoc(): Promise<void> {
    const doc = this.current;
    if (this.phase !== 'work' || this.busy || this.paused || !doc) return;
    const verdict = verdictOf(doc.stamps);
    if (!verdict) {
      this.ui.toast('Без печати нельзя. Без печати он ещё искусство.');
      this.go('doc');
      return;
    }
    this.busy = true;
    this.current = null;
    this.keep(doc);
    this.audio.paper();
    this.go('room');
    const { meta, item } = doc,
      outcome = outcomeOf(meta, verdict, this.order);
    this.stats.done++;
    this.stats.outcomes[outcome]++;
    if (meta.origin === 'own') this.stats.own = verdict;
    const i = this.outbox.push(doc) - 1;
    await this.tweens.move(doc.root, this.slot(this.desk.trayOut, i), 0.6, { arc: 0.16 });
    this.busy = false;
    if (this.outbox.length >= 2) this.visitIn = Math.min(this.visitIn, 3);
    if (item) {
      this.stats.archive.push({ id: item.id, verdict });
      this.saved.seen = [...this.saved.seen.filter(x => x !== item.id), item.id];
      save(this.saved);
      const run = this.run;
      this.paused = true;
      this.audio.archive();
      await this.ui.card(item, doc.canvas, verdict);
      if (run !== this.run) return;
      this.paused = false;
    }
    const r = react(outcome, meta, this.stats, this.rng);
    if (r?.say) this.says.push(r.say);
    if (r?.toast) this.corridor.push({ in: 4, text: r.toast });
    if (r?.slip) this.mail.push({ slip: r.slip });
    if (r?.call) this.calls.push(r.call);
  }
  keep(doc: Doc): void {
    const c = (this.keepsake ??= Object.assign(document.createElement('canvas'), { width: 360, height: 509 }));
    c.getContext('2d')!.drawImage(doc.canvas, 0, 0, 360, 509);
  }

  // ─────────── секретарша ───────────
  say(text: string, sec = Math.max(3.4, 1.4 + text.length * 0.055)): void {
    this.speech = { text, left: sec };
  }
  /** Что несёт секретарша. Обычно — сочинённое, реже — архив, под вечер — своё. */
  pack(): (() => Doc)[] {
    const own = !this.ownGiven && this.minutes >= OWN_AT,
      free = INBOX_MAX - this.inbox.length,
      n = Math.min(Math.max(free, this.supply.wants.length || own ? 1 : 0), this.rng.int(2, 3));
    if (n <= 0) return [];
    const doc = (make: () => ConstructorParameters<typeof Doc>[0]) => () => new Doc(make(), this.mats, this.stage.maxAniso);
    if (own) {
      this.ownGiven = true;
      this.says.unshift(this.rng.pick(OWN));
      return [doc(() => this.factory.own(this.day.own))];
    }
    return this.supply.next(n).map(o => doc(() => (o.type === 'archive' ? this.factory.archive(o.item) : this.factory.make(o.want))));
  }
  async visit(): Promise<void> {
    if (this.visiting) return;
    this.visiting = true;
    const { secretary: s, room, desk, tweens, stage } = this;
    const bringLunch = this.lunch === 'none' && this.minutes >= 13 * 60;
    this.audio.knock();
    await tweens.wait(0.55);
    // документы создаём по одному за кадр, пока дверь закрыта, — без рывков
    const pack = this.phase === 'work' ? this.pack() : [],
      n = pack.length;
    for (const [i, make] of pack.entries()) {
      const d = make();
      this.carried.push(d);
      s.carry.add(d.root);
      d.root.position.set(0, i * 0.02, 0);
      d.root.rotation.set(0, 0, 0);
      await tweens.wait(0.04);
    }
    s.root.position.set(DOOR.x, 0, -4.85);
    s.root.rotation.y = 0;
    s.root.visible = true;
    s.arms.forEach(a => (a.rotation.x = n || bringLunch ? -0.78 : 0));
    this.audio.door(true);
    await tweens.run(0.45, e => (room.door.rotation.y = e * 1.65));
    const ix = desk.trayIn.position.x,
      ox = desk.trayOut.position.x;
    await s.walk(DOOR.x, -3.6);
    await s.walk(ix, STAND_Z);
    await s.face(0);
    if (bringLunch) {
      this.lunch = 'served';
      this.say(LUNCH, 4.5);
    } else this.say(this.says.shift() ?? (n ? this.bags.ENTER.draw() : this.bags.IDLE.draw()));
    while (this.carried.length) {
      const d = this.carried[0]!;
      stage.scene.attach(d.root);
      const to = this.slot(desk.trayIn, this.inbox.length);
      this.audio.paper();
      await tweens.move(d.root, to, 0.4, { arc: 0.08 });
      this.carried.shift();
      this.inbox.push(d);
    }
    if (bringLunch) {
      const l = desk.lunch,
        home = l.position.clone();
      l.visible = true;
      l.position.set(ix, 1.05, -0.55);
      this.audio.click();
      await tweens.move(l, home, 0.5, { arc: 0.1 });
    }
    await s.hold(false);
    if (this.outbox.length && this.phase === 'work') {
      await s.walk(ox, STAND_Z);
      await s.face(0);
      await s.hold(true);
      const taken = this.outbox.splice(0);
      this.audio.paper();
      this.carried.push(...taken);
      await Promise.all(
        taken.map((d, i) => tweens.move(d.root, { x: ox, y: 1.02 + i * 0.02, z: STAND_Z + 0.36, ry: 0 }, 0.45, { arc: 0.1 })),
      );
      taken.forEach(d => s.carry.attach(d.root));
      this.say(this.says.shift() ?? this.bags.TAKE.draw());
      await tweens.wait(0.7);
      if (!this.corridor.length && this.rng.chance(0.6)) this.corridor.push({ in: 7, text: this.bags.CORRIDOR.draw() });
    } else await tweens.wait(0.5);
    await s.walk(DOOR.x, -3.7);
    await s.walk(DOOR.x, -4.85);
    this.audio.door(false);
    await tweens.run(0.4, e => (room.door.rotation.y = (1 - e) * 1.65));
    s.root.visible = false;
    this.carried.forEach(d => d.dispose());
    this.carried = [];
    this.visiting = false;
    this.visitIn = 26;
  }
  ringBell(): void {
    this.audio.bell();
    if (this.phase !== 'work') return;
    if (this.visiting) this.say('Иду я, иду!', 1.8);
    else this.visitIn = Math.min(this.visitIn, 0.4);
  }

  // ─────────── пневмопочта и указания ───────────
  async receive(): Promise<void> {
    const m = this.mail.shift();
    if (!m) return;
    this.flying = true;
    await this.tube.deliver();
    this.flying = false;
    this.capsule = m;
    if (this.view === 'doc') this.ui.toast('Пневмопочта. Капсула ждёт.', 3000);
  }
  async openMail(again = false): Promise<void> {
    const m = again ? this.lastMail : this.capsule;
    if (!m || this.paused || this.busy || this.phase !== 'work') return;
    const run = this.run;
    if (!again) {
      this.capsule = null;
      this.lastMail = m;
      if (m.order) {
        this.order = m.order.need ? m.order : null;
        this.ui.order(this.order);
        this.refreshImprint();
        if (m.order.need) {
          this.supply.wants = [m.order.need];
          this.visitIn = Math.min(this.visitIn, 5);
        }
      }
    }
    this.paused = true;
    if (m.order && !again) this.audio.order();
    else this.audio.paper();
    await this.ui.paper(m.slip, !!m.order);
    if (run === this.run) this.paused = false;
  }
  showOrder(): void {
    if (this.order) {
      this.lastMail = { slip: slipOf(this.order), order: this.order };
      void this.openMail(true);
    }
  }
  story(): void {
    const next = this.day.beats[this.beat];
    if (next && next.at <= this.minutes) {
      this.beat++;
      if (next.type === 'directive') this.mail.push({ slip: slipOf(next.directive), order: next.directive });
      else if (next.type === 'slip') this.mail.push({ slip: next.slip });
      else if (next.type === 'call') this.calls.push(next.call);
      else this.says.push(next.text);
    }
    if (this.mail.length && !this.capsule && !this.flying) void this.receive();
    if (this.busy || this.view === 'drawer') return;
    if (this.capsule && this.view === 'room' && !this.stage.moving) void this.openMail();
    else if (this.calls.length && !this.visiting) this.startRing(false);
  }
  async openVault(): Promise<void> {
    if (this.phase === 'work' && (this.busy || this.paused)) return;
    const run = this.run,
      work = this.phase === 'work';
    if (work) this.paused = true;
    const seen = this.saved.seen.map(id => ARCHIVE.find(i => i.id === id)).filter((i): i is ArchiveItem => !!i);
    await this.ui.vault(seen.reverse(), ARCHIVE.length, i => this.factory.archive(i).canvas);
    if (work && run === this.run) this.paused = false;
  }

  // ─────────── ящик, звонки и роковое одобрение ───────────
  slideDrawer(open: boolean): void {
    this.drawerOpen = open;
    this.audio.drawer();
    void this.tweens.move(this.desk.drawer, { z: open ? 0.6 : 0.215 }, 0.55, { easing: open ? ease.out : ease.inOut });
  }
  openDrawer(): void {
    if (this.phase === 'work' && !this.busy && !this.paused) this.go('drawer');
  }
  closeDrawer(): void {
    if (!this.busy) this.go(this.current ? 'doc' : 'room');
  }
  escape(): void {
    if (this.ui.escape() || this.phase !== 'work') return;
    if (this.view === 'drawer') this.closeDrawer();
    else this.go('room');
  }
  async takeApprove(): Promise<void> {
    if (this.busy || this.held === 'approve') return;
    this.audio.click();
    this.hold('approve');
    if (this.desk.web.visible) {
      this.desk.web.visible = false;
      this.ui.toast('Вы сдули паутину. Паук подал жалобу.');
    }
    this.busy = true;
    await this.hand({ x: 0.72, y: 0.76, z: 0.74 }, 0.3);
    this.busy = false;
  }
  async dip(): Promise<void> {
    if (this.busy) return;
    if (this.held !== 'approve') {
      this.ui.toast('Сначала возьмите печать «Одобрено».');
      return;
    }
    this.busy = true;
    const p = new THREE.Vector3(0.09, 0.034, -0.02).add(this.desk.drawer.position);
    await this.hand({ x: p.x, y: p.y + 0.09, z: p.z }, 0.2);
    await this.hand(p, 0.12, ease.in);
    this.audio.squish();
    this.wet = Math.min(WET, this.wet + 1);
    this.desk.dusty.visible = false;
    await this.tweens.wait(0.12);
    await this.hand({ x: p.x - 0.1, y: p.y + 0.11, z: p.z + 0.06 }, 0.2);
    this.refreshImprint();
    this.busy = false;
    this.ui.toast(['', 'Чернила зашипели. Мало.', 'Резина вспоминает. Ещё разок.', 'Печать готова. А вы?'][this.wet]!, 2600);
  }
  async scandal(): Promise<void> {
    this.keep(this.current!);
    this.phase = 'hush';
    this.ui.screenFor(this);
    this.ui.hint('Тишина. Даже часы замолчали.');
    await this.tweens.wait(1.9);
    this.calls = [this.bags.CALLS.draw()];
    this.startRing(true);
  }
  startRing(fatal: boolean): void {
    this.fatal = fatal;
    this.phase = 'ring';
    this.ringT = this.nextRing = 0;
    this.go('phone');
    void this.hand({ x: 0.06, y: HAND_REST.y, z: 0.4 }, 0.5);
    this.ui.hint('Звонят. Возьмите трубку.');
  }
  async answer(): Promise<void> {
    const call = this.calls.shift();
    if (this.phase !== 'ring' || !call) return;
    this.phase = 'call';
    this.audio.click();
    this.ui.clearTags();
    this.ui.hint('');
    const h = this.desk.phone.handset,
      run = this.run;
    this.desk.phone.root.rotation.z = 0;
    void this.tweens.move(h, { x: -0.55, y: 0.75, z: 0.95, rz: 1.1, ry: 0.5 }, 0.7);
    const flags = await this.ui.call(call, () => this.audio.mumble(call.pitch ?? 1));
    if (run !== this.run || this.phase !== 'call') return;
    flags.forEach(f => this.stats.flags.add(f));
    this.audio.click();
    this.audio.dial();
    if (this.fatal) {
      h.position.set(-0.02, 0.018, 0.17);
      h.rotation.set(0, 0.3, 0); // трубка брошена рядом
      this.finish({ no: 'Приказ № 1251', title: 'Вы одобрили', text: call.end ?? '' });
      return;
    }
    this.phase = 'work';
    void this.hand(HAND_REST, 0.4);
    this.go(this.current ? 'doc' : 'room');
    await this.tweens.move(h, { x: 0, y: 0.132, z: -0.012, rx: 0, ry: 0, rz: 0 }, 0.5);
  }

  // ─────────── мелочи ───────────
  setLamp(on: boolean): void {
    this.lampOn = on;
    const l = this.desk.lamp;
    l.shade.emissiveIntensity = on ? 0.7 : 0;
    l.bulb.visible = on;
    this.stage.lamp.visible = on;
  }
  async eat(): Promise<void> {
    if (this.lunch !== 'served') return;
    this.lunch = 'eaten';
    this.stats.ate = true;
    this.audio.chew();
    const p = this.desk.pie;
    await this.tweens.run(1.1, e => p.scale.set(1 - Math.floor(e * 4) / 4 + 0.001, 1 - Math.floor(e * 4) / 4 + 0.001, 1.25));
    p.visible = false;
    await this.tweens.run(0.7, e => (this.body.state.fat = 1 + 0.055 * e), ease.back);
    // пуговица не выдержала
    const b = this.body.belly.buttons[2]!,
      fly = (this.lostButton = b.clone());
    this.stage.scene.add(fly);
    b.getWorldPosition(fly.position);
    b.visible = false;
    this.audio.pop();
    this.stage.shake = 0.4;
    this.ui.toast('Пуговица покинула рубашку по собственному желанию.');
    await this.tweens.move(fly, { x: 0.5, y: 1.3, z: -3.9, rx: 14, rz: 9 }, 0.5, { easing: ease.linear, arc: 0.35 });
    await this.tweens.move(fly, { x: 0.75, y: 0.02, z: -3.1, rx: Math.PI / 2, rz: 0 }, 0.5, { easing: ease.in });
  }
  joke(id: string): void {
    const list = JOKES[id];
    if (!list?.length) return;
    if (!this.jokes.has(id)) this.jokes.set(id, new Bag(list, this.rng));
    this.audio.click();
    this.ui.toast(this.jokes.get(id)!.draw());
  }

  /** Клик по предмету или его ярлыку. */
  act(action: Action, hit?: THREE.Intersection): void {
    const { type } = action;
    if (this.phase === 'ring') {
      if (type === 'phone') void this.answer();
      return;
    }
    if (this.phase !== 'work' || this.paused) return;
    if (this.view === 'drawer') {
      if (type === 'approve') void this.takeApprove();
      else if (type === 'pad') void this.dip();
      return;
    }
    if (type === 'doc' && this.view === 'doc') {
      if (hit?.uv) void this.stampAt(hit.point, hit.uv);
      return;
    }
    if (type.startsWith('decor:')) return this.joke(type.slice(6));
    const map: Record<string, () => unknown> = {
      inbox: () => this.takeDoc(),
      doc: () => this.go('doc'),
      outbox: () => (this.current ? this.sendDoc() : this.ui.toast('Лоток проверенных. Сюда — только с печатью.')),
      stamp: () => action.shape && this.chooseShape(action.shape),
      drawer: () => this.openDrawer(),
      bell: () => this.ringBell(),
      lunch: () => this.eat(),
      order: () => this.showOrder(),
      vault: () => this.openVault(),
      tube: () =>
        this.capsule ? this.openMail() : this.lastMail ? this.openMail(true) : this.ui.toast('Труба гудит. Где-то наверху думают.'),
      phone: () => {
        this.audio.dial();
        this.ui.toast('Длинные гудки. Кто-то дышит им в такт.');
      },
      lamp: () => {
        this.audio.click();
        this.setLamp(!this.lampOn);
      },
      tea: () => {
        this.audio.slurp();
        this.ui.toast('Чай остыл ещё при предыдущем цензоре.');
      },
    };
    map[type]?.();
  }
  moveGhost(hit?: THREE.Intersection): void {
    const show = !!hit?.uv && this.view === 'doc' && this.phase === 'work' && !this.busy && !this.paused;
    this.ghost.visible = show;
    if (show) this.ghost.position.set(hit!.point.x, hit!.point.y + 0.004, hit!.point.z);
  }

  // ─────────── каждый кадр ───────────
  update(dt: number): void {
    const { ui } = this;
    if (this.phase === 'work' && !this.paused) {
      const before = Math.floor(this.minutes / 60);
      this.minutes = Math.min(CLOSE, this.minutes + dt * MINUTES_PER_SECOND);
      if (Math.floor(this.minutes / 60) !== before && this.minutes < CLOSE) void this.cuckoo();
      if (this.minutes >= CLOSE && !this.busy) void this.closeDay();
      else {
        this.story();
        if (!this.visiting && this.phase === 'work') {
          this.visitIn -= dt;
          if (!this.inbox.length && !this.current) this.visitIn = Math.min(this.visitIn, 2.5);
          if (!this.ownGiven && this.minutes >= OWN_AT) this.visitIn = Math.min(this.visitIn, 4);
          if (this.visitIn <= 0) void this.visit();
        }
      }
      for (const c of this.corridor) c.in -= dt;
      const heard = this.corridor.findIndex(c => c.in <= 0);
      if (heard >= 0) {
        ui.toast(this.corridor.splice(heard, 1)[0]!.text, 4600);
        this.audio.sob();
      }
    }
    if (this.phase === 'ring') {
      this.ringT += dt;
      const on = this.ringT % 2.4 < 1;
      this.desk.phone.root.rotation.z = on ? Math.sin(this.ringT * 75) * 0.022 : 0;
      if (this.ringT >= this.nextRing) {
        this.audio.ring();
        this.nextRing += 2.4;
      }
      if (this.ringT > 24) void this.answer();
    }
    const quiet = this.phase === 'hush';
    const swing = this.clock.set(this.minutes, quiet ? 0 : dt);
    if (!quiet && Math.sign(swing) !== this.tick) {
      this.tick = Math.sign(swing);
      if (this.phase === 'work') this.audio.tick(this.tick > 0);
    }
    const day = (this.minutes - OPEN) / (CLOSE - OPEN);
    this.audio.ambience(quiet ? 0 : this.phase === 'work' && !this.paused ? 1 : this.phase === 'over' ? 0.25 : 0.5, day);
    this.stage.setDaylight(day);
    this.room.setDaylight(day);
    this.room.update?.(dt);
    this.body.update(dt);
    if (this.speech && (this.speech.left -= dt) <= 0) this.speech = null;
  }
  /** После рендера камеры: подписи в экранных координатах. */
  overlay(): void {
    const { ui, stage, desk } = this,
      at = (x: number, y: number, z: number) => stage.project(new THREE.Vector3(x, y, z)),
      P = desk.trayIn.position,
      Q = desk.trayOut.position;
    const speaking = this.speech && this.phase !== 'over' && this.view !== 'drawer' && !this.paused;
    const head = this.secretary.headTop(),
      crown = stage.project(head),
      chin = at(head.x, head.y - 0.3, head.z);
    ui.bubble(
      speaking ? this.speech!.text : null,
      this.view === 'doc' ? { x: ui.freeRect(stage.w, stage.h).w / 2, y: 150 } : crown,
      this.view === 'doc' ? 0 : chin.y - crown.y,
    );
    if (this.phase === 'ring') {
      const p = desk.phone.root.position;
      ui.tag('phone', 'Снять трубку', at(p.x, TOP - 0.02, p.z + 0.17), { hot: true });
      return;
    }
    if (this.phase !== 'work' || this.paused) {
      ui.clearTags();
      return;
    }
    const m = Math.floor(this.minutes);
    ui.time(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
    const room = this.view === 'room',
      drawer = this.view === 'drawer';
    ui.tag(
      'inbox',
      room && !this.current && (this.inbox.length ? `Входящие: ${this.inbox.length}` : 'Входящих нет'),
      at(P.x, TOP, P.z + 0.28),
      { hot: this.inbox.length > 0 },
    );
    ui.tag('doc', room && this.current && 'Продолжить', at(DOC.x, TOP, DOC.z + 0.08), { hot: true });
    ui.tag('outbox', room && this.outbox.length > 0 && `Проверено: ${this.outbox.length}`, at(Q.x, TOP, Q.z + 0.28));
    ui.tag('drawer', room && 'Ящик стола', { x: stage.w * 0.86, y: stage.h - 64 });
    ui.tag('lunch', room && this.lunch === 'served' && 'Пирожок', at(desk.lunch.position.x, TOP, desk.lunch.position.z + 0.08));
    const D = desk.drawer.position;
    ui.tag('approve', drawer && this.held !== 'approve' && 'Взять «Одобрено»', at(D.x - 0.13, D.y, D.z + 0.09));
    ui.tag(
      'pad',
      drawer && this.held === 'approve' && (this.wet < WET ? `Макнуть ${this.wet}/${WET}` : 'Хватит, мокрая'),
      at(D.x + 0.1, D.y, D.z + 0.09),
      { hot: this.wet < WET },
    );
    ui.mailWaiting(!!this.capsule && this.view === 'doc');
    ui.canSend(!!this.current && verdictOf(this.current.stamps) !== null);
    ui.hint(this.hintText());
  }
  hintText(): string {
    if (this.view === 'drawer') {
      if (this.held !== 'approve') return 'Единственная печать, которой не пользовались.';
      return this.wet < WET ? 'Печать пересохла. Смочите её чернилами.' : 'Закройте ящик. Или одумайтесь.';
    }
    if (this.view === 'doc') {
      const v = this.current && verdictOf(this.current.stamps);
      if (v === 'both') return 'И запрещено, и пропущено. Диалектика.';
      if (v) return 'Можно ещё раз. Можно много раз.';
      return this.held === 'pass' ? 'Спецпечать. Только если велело руководство. Ну или…' : 'Выберите формулировку и ударьте по листу.';
    }
    if (this.current) return 'Документ ждёт вашего гнева.';
    return this.inbox.length ? 'Возьмите документ из лотка входящих.' : 'Секретарша уже несёт.';
  }
  async cuckoo(): Promise<void> {
    this.audio.cuckoo();
    const b = this.clock.bird.position;
    await this.tweens.run(0.2, e => (b.z = -0.06 + 0.2 * e));
    await this.tweens.wait(0.7);
    await this.tweens.run(0.25, e => (b.z = 0.14 - 0.2 * e));
  }
  async closeDay(): Promise<void> {
    this.phase = 'closing';
    this.ui.clearTags();
    this.ui.time('18:00');
    this.ui.hint('18:00. Искусство подождёт до завтра.');
    this.go('room');
    this.audio.chime();
    await this.tweens.wait(3.2);
    this.ui.hint('');
    this.finish(ending(this.day, this.stats, this.rng));
  }
}
const slipOf = (d: Directive): Slip => ({ no: d.no, title: d.from, text: d.text });
export type { Meta };
