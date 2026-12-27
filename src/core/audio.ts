// Весь звук синтезируется на лету — ни одного аудиофайла. Устройство и таблица вызовов: docs/AUDIO.md.
import type { Shape } from '../types.ts';
import { Ambience } from './audio/ambience.ts';
import { Bank, def, toBuffer } from './audio/bank.ts';
import type { Name } from './audio/bank.ts';
import { finish } from './audio/dsp.ts';
import { Engine } from './audio/engine.ts';
import type { Mood } from './audio/tunes.ts';
import { Speaker, syllable } from './audio/voice.ts';
import type { Tone } from './audio/voice.ts';

export type { Mood, Tone };
declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}
const STAMPS: Record<Shape, Name> = {
  round: 'stampRound',
  square: 'stampSquare',
  triangle: 'stampTriangle',
  pass: 'stampPass',
  approve: 'stampApprove',
};
const ENDS: Record<Mood, Name> = { dry: 'endDry', warm: 'endWarm', sly: 'endSly' };

export class Audio {
  ctx: AudioContext | null = null;
  muted = false;
  private engine: Engine | null = null;
  private bank: Bank | null = null;
  private air: Ambience | null = null;
  private speaker = new Speaker();
  private hidden = false;
  private offline = false;
  /** До какого момента ждём, что контекст проснётся после жеста. */
  private waking = 0;
  /** Желаемый фон: переживает выключение звука. */
  private want = { level: 0, evening: 0 };
  private said = 0;

  /** Вызывать из обработчика касания — требование iOS. */
  unlock(): void {
    if (!this.ctx) {
      const C = window.AudioContext ?? window.webkitAudioContext;
      if (!C) return;
      try {
        this.ctx = new C({ latencyHint: 'interactive' });
      } catch {
        return; // звуковой карты нет — играем молча
      }
      this.attach(this.ctx);
      if (this.muted) this.setMuted(true);
    }
    this.wake();
    if (this.can) this.air!.to(this.want.level, this.want.evening); // фон могли попросить до первого касания
  }
  /** Собрать тракт на любом контексте: проверки подают сюда OfflineAudioContext. */
  attach(ac: BaseAudioContext, offline = false): void {
    this.offline = offline;
    this.engine = new Engine(ac);
    this.bank = new Bank(ac);
    this.air = new Ambience(
      this.engine,
      (n, gain) => this.play(n, gain),
      n => this.engine!.play(this.bank!.get(n), { name: n, bus: def(n).bus, gain: 0, loop: true }),
    );
  }
  /** Старые iOS после звонка держат состояние interrupted: будим из любого состояния, кроме running. */
  private wake(): void {
    const { ctx } = this;
    if (!ctx || this.muted || this.hidden || ctx.state === 'running') return;
    this.waking = performance.now() + 1500;
    ctx.resume().catch(() => {});
  }
  suspend(on: boolean): void {
    this.hidden = on;
    if (on) this.ctx?.suspend().catch(() => {});
    else this.wake();
  }
  setMuted(m: boolean): void {
    this.muted = m;
    const { ctx, engine } = this;
    if (!engine) return;
    engine.open(!m);
    if (!m) {
      this.wake();
      this.air?.to(this.want.level, this.want.evening);
      return;
    }
    this.air?.to(0, this.want.evening);
    if (!ctx) return;
    // когда кран закроется, усыпить контекст: без звука он не должен есть батарею
    const s = ctx.createConstantSource();
    s.offset.value = 0;
    s.connect(ctx.destination);
    s.onended = () => {
      s.disconnect();
      if (this.muted) ctx.suspend().catch(() => {});
    };
    s.start();
    s.stop(ctx.currentTime + 0.2);
  }
  get ready(): boolean {
    return this.offline || this.ctx?.state === 'running';
  }
  /** Можно ли ставить звук: контекст работает или вот-вот проснётся после жеста. */
  private get can(): boolean {
    return !this.muted && !this.hidden && !!this.engine && (this.ready || performance.now() < this.waking);
  }
  private play(name: Name, gain = 1, pan?: number): void {
    if (!this.can) return;
    const d = def(name),
      j = d.jit ?? 0.03,
      loud = j ? 0.88 + Math.random() * 0.2 : 1;
    this.engine!.play(this.bank!.get(name), {
      name,
      bus: d.bus,
      gain: gain * loud,
      rate: 1 + (Math.random() * 2 - 1) * j,
      pan: pan ?? d.pan,
    });
  }

  // ─────────── стол ───────────
  /** dry — засохшая резина. У каждой формы своё тело, у pass — двойной «ка-чанк». */
  stamp(dry: boolean, shape: Shape = 'round'): void {
    this.play(dry ? 'stampDry' : STAMPS[shape]);
  }
  paper(): void {
    this.play('paper');
  }
  drawer(): void {
    this.play('drawer');
  }
  squish(): void {
    this.play('squish');
  }
  bell(): void {
    this.play('bell');
  }
  /** Щелчок; снятая трубка обрывает трель. */
  click(): void {
    this.engine?.hushAll('ring');
    this.play('click');
  }
  slurp(): void {
    this.play('slurp');
  }
  chew(): void {
    this.play('chew');
  }
  pop(): void {
    this.play('pop');
  }

  // ─────────── кабинет ───────────
  /** pan: −1 слева … 1 справа. */
  step(floor: 'wood' | 'rug' = 'wood', pan = 0): void {
    this.play(floor === 'rug' ? 'stepRug' : 'stepWood', 1, pan);
  }
  /** Маятник. Заодно двигает редкие события фона и заготавливает звуки впрок. */
  tick(hi: boolean): void {
    if (!this.can) return;
    this.play(hi ? 'tickHi' : 'tickLo');
    this.air!.tick();
    this.bank!.warm();
  }
  door(open: boolean): void {
    this.play(open ? 'doorOpen' : 'doorClose');
  }
  knock(): void {
    this.play('knock');
  }
  cuckoo(): void {
    this.play('cuckoo');
  }
  chime(): void {
    this.play('chime');
  }
  sob(): void {
    this.play('sob');
  }
  /** Капсула летит по трубе, около секунды. */
  whoosh(): void {
    this.play('whoosh');
  }
  /** Капсула прилетела. */
  thunk(): void {
    this.play('thunk');
  }

  // ─────────── телефон ───────────
  dial(): void {
    this.play('dial');
  }
  /** Одна трель старого аппарата. */
  ring(): void {
    this.play('ring');
  }
  /** Слог неразборчивого начальственного голоса. Интонацию ведёт сам; tone — если нужен именно вопрос, окрик, вздох. */
  mumble(pitch = 1, tone?: Tone): void {
    if (!this.can) return;
    const { engine } = this,
      y = this.speaker.next(engine!.ac.currentTime, pitch, tone);
    if (!y) return;
    const t = syllable(++this.said, y);
    finish(t, -22);
    engine!.play(toBuffer(engine!.ac, t), { name: 'voice', bus: 'line', gain: Math.min(1.15, y.g), pan: -0.15 });
  }

  // ─────────── музыка и фон ───────────
  /** Вскрыто указание руководства. */
  order(): void {
    this.play('order');
  }
  /** Открылась историческая справка. */
  archive(): void {
    this.play('archive');
  }
  /** Финальная фраза; фон на это время лучше убрать. */
  ending(mood: Mood): void {
    this.play(ENDS[mood]);
  }
  /** Фон кабинета: level 0…1, evening 0 утро … 1 вечер. Можно звать каждый кадр. */
  ambience(level: number, evening: number): void {
    this.want.level = level;
    this.want.evening = evening;
    if (this.can) this.air!.to(level, evening);
  }
}
