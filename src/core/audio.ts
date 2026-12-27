// Весь звук синтезируется на лету — ни одного аудиофайла.
export class Audio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.stops = new Set();
  }
  /** Вызывать из обработчика касания — требование iOS. */
  unlock() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      this.ctx = new C();
      this.out = this.ctx.createGain();
      this.out.gain.value = this.muted ? 0 : 0.8;
      const comp = this.ctx.createDynamicsCompressor();
      this.out.connect(comp).connect(this.ctx.destination);
      const n = this.ctx.sampleRate;
      this.noiseBuf = this.ctx.createBuffer(1, n, n);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
  }
  suspend(on) {
    if (this.ctx) (on ? this.ctx.suspend() : this.ctx.resume()).catch(() => {});
  }
  setMuted(m) {
    this.muted = m;
    if (this.ctx) this.out.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.02);
  }
  get ready() {
    return this.ctx?.state === 'running';
  }

  env(at, peak, attack, decay) {
    const g = this.ctx.createGain(),
      t = this.ctx.currentTime + at;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(this.out);
    return g;
  }
  tone(freq, { at = 0, peak = 0.2, attack = 0.004, decay = 0.2, type = 'sine', to = freq } = {}) {
    if (!this.ready) return;
    const o = this.ctx.createOscillator(),
      t = this.ctx.currentTime + at;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    o.connect(this.env(at, peak, attack, decay));
    o.start(t);
    o.stop(t + attack + decay + 0.05);
  }
  noise({ at = 0, peak = 0.2, attack = 0.004, decay = 0.1, freq = 1000, to = freq, q = 0.8, type = 'bandpass' } = {}) {
    if (!this.ready) return;
    const s = this.ctx.createBufferSource(),
      f = this.ctx.createBiquadFilter(),
      t = this.ctx.currentTime + at;
    s.buffer = this.noiseBuf;
    s.loop = true;
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    s.connect(f).connect(this.env(at, peak, attack, decay));
    s.start(t, Math.random());
    s.stop(t + attack + decay + 0.05);
  }

  stamp(dry) {
    this.tone(dry ? 190 : 120, { to: 42, peak: dry ? 0.35 : 0.9, decay: 0.2 });
    this.noise({ freq: 1500, to: 300, peak: dry ? 0.25 : 0.6, decay: 0.07 });
    this.noise({ at: 0.14, freq: 3200, peak: 0.05, decay: 0.06 });
  }
  paper() {
    for (let i = 0; i < 4; i++)
      this.noise({
        at: i * 0.055 + Math.random() * 0.02,
        freq: 3500 + Math.random() * 3000,
        peak: 0.09,
        attack: 0.02,
        decay: 0.07,
        q: 0.6,
      });
  }
  step() {
    this.noise({ freq: 2100, peak: 0.14, decay: 0.022, q: 3 });
    this.tone(310, { to: 170, peak: 0.09, decay: 0.04 });
  }
  tick(hi) {
    this.noise({ freq: hi ? 3900 : 2900, peak: 0.022, decay: 0.012, q: 6 });
  }
  door(open) {
    for (let i = 0; i < 7; i++) this.tone(170 + i * 17 + Math.random() * 30, { at: i * 0.065, peak: 0.022, decay: 0.07, type: 'sawtooth' });
    if (!open) {
      this.tone(90, { at: 0.42, to: 50, peak: 0.5, decay: 0.14 });
      this.noise({ at: 0.42, freq: 500, peak: 0.25, decay: 0.05 });
    }
  }
  knock() {
    for (const at of [0, 0.15, 0.3]) {
      this.tone(230, { at, to: 110, peak: 0.28, decay: 0.05 });
      this.noise({ at, freq: 700, peak: 0.12, decay: 0.03 });
    }
  }
  drawer() {
    this.noise({ freq: 380, to: 900, peak: 0.28, attack: 0.12, decay: 0.3, q: 1.5 });
    this.tone(110, { at: 0.42, to: 60, peak: 0.3, decay: 0.08 });
  }
  squish() {
    this.noise({ freq: 700, to: 240, peak: 0.35, attack: 0.03, decay: 0.13, q: 2.5 });
    this.tone(170, { to: 80, peak: 0.16, decay: 0.12 });
  }
  bell() {
    for (const [f, p] of [
      [2350, 0.2],
      [4710, 0.09],
      [6900, 0.04],
    ])
      this.tone(f, { peak: p, decay: 1.1 });
  }
  click() {
    this.noise({ freq: 1900, peak: 0.12, decay: 0.018, q: 2 });
  }
  slurp() {
    this.noise({ freq: 700, to: 2600, peak: 0.16, attack: 0.25, decay: 0.12, q: 5 });
    this.tone(260, { at: 0.55, to: 160, peak: 0.07, attack: 0.05, decay: 0.3 });
  }
  chew() {
    for (let i = 0; i < 5; i++) this.noise({ at: i * 0.21, freq: 900 + Math.random() * 700, peak: 0.2, attack: 0.02, decay: 0.07, q: 1.2 });
  }
  pop() {
    this.tone(500, { to: 1500, peak: 0.4, decay: 0.05 });
    this.tone(3600, { at: 0.5, peak: 0.13, decay: 0.35 });
    this.tone(4100, { at: 0.72, peak: 0.06, decay: 0.2 });
  }
  cuckoo() {
    this.tone(784, { peak: 0.14, attack: 0.02, decay: 0.24, type: 'triangle' });
    this.tone(622, { at: 0.32, peak: 0.14, attack: 0.02, decay: 0.34, type: 'triangle' });
  }
  chime() {
    [523, 415, 466, 311].forEach((f, i) => {
      this.tone(f, { at: i * 0.55, peak: 0.22, decay: 1.5 });
      this.tone(f * 2.01, { at: i * 0.55, peak: 0.07, decay: 0.9 });
    });
  }
  dial() {
    this.tone(425, { peak: 0.1, attack: 0.02, decay: 1.1 });
  }
  sob() {
    [520, 470, 505, 400].forEach((f, i) =>
      this.tone(f, { at: i * 0.2, to: f * 0.78, peak: 0.035, attack: 0.05, decay: 0.13, type: 'triangle' }),
    );
  }
  /** Одна трель старого аппарата. */
  ring() {
    for (let i = 0; i < 22; i++) {
      this.tone(i % 2 ? 1750 : 2080, { at: i * 0.045, peak: 0.13, decay: 0.09 });
      this.tone(i % 2 ? 3480 : 4150, { at: i * 0.045, peak: 0.05, decay: 0.06 });
    }
  }
  /** Слог неразборчивого начальственного голоса в трубке. */
  mumble(pitch = 1) {
    if (!this.ready) return;
    const f = (105 + Math.random() * 55) * pitch,
      o = this.ctx.createOscillator(),
      b = this.ctx.createBiquadFilter(),
      t = this.ctx.currentTime;
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f, t);
    o.frequency.linearRampToValueAtTime(f * (0.8 + Math.random() * 0.4), t + 0.1);
    b.type = 'bandpass';
    b.Q.value = 5;
    b.frequency.setValueAtTime(500 + Math.random() * 800, t);
    b.frequency.linearRampToValueAtTime(500 + Math.random() * 900, t + 0.1);
    o.connect(b).connect(this.env(0, 0.4, 0.015, 0.09));
    o.start(t);
    o.stop(t + 0.16);
  }
}
