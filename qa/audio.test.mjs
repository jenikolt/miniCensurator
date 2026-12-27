// Звук без ушей: заготовки проверяются в node, полный тракт — рендером OfflineAudioContext в Chrome.
// node --test qa/audio.test.mjs → qa/tmp/sound/*.wav (послушать), qa/shots/sound-*.png (волна и спектрограмма, 50 Гц…16 кГц)
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { NAMES, bake, def } from '../src/core/audio/bank.ts';
import { impulse } from '../src/core/audio/engine.ts';
import { finish } from '../src/core/audio/dsp.ts';
import { Speaker, syllable } from '../src/core/audio/voice.ts';

const ROOT = path.dirname(import.meta.dirname),
  peakOf = d => d.reduce((m, v) => Math.max(m, Math.abs(v)), 0),
  meanOf = d => d.reduce((s, v) => s + v, 0) / d.length;

test('заготовки: не тишина, без перегруза и постоянной составляющей, края в нуле', () => {
  for (const n of NAMES)
    for (let i = 0; i < (def(n).n ?? 1); i++) {
      const { d, sr, wrap } = bake(n, i),
        p = peakOf(d),
        id = n + i;
      assert.ok(d.every(Number.isFinite), `${id}: NaN`);
      assert.ok(p > 0.01 && p <= 0.9, `${id}: пик ${p}`);
      assert.ok(Math.abs(meanOf(d)) < p * 0.01, `${id}: постоянная ${meanOf(d)}`);
      if (wrap) {
        let step = 0;
        for (let k = 1; k < d.length; k++) step = Math.max(step, Math.abs(d[k] - d[k - 1]));
        assert.ok(Math.abs(d[0] - d.at(-1)) <= step, `${id}: щелчок на стыке петли`);
      } else {
        assert.ok(Math.abs(d[0]) < p * 0.02 && Math.abs(d.at(-1)) < p * 0.02, `${id}: край не в нуле`);
        const e = (a, b) => Math.hypot(...Array.from(d.subarray(a, b)).filter((_, k) => k % 7 === 0));
        assert.ok(e(d.length - Math.round(sr * 0.04), d.length) < e(0, d.length) * 0.12, `${id}: не затух`);
      }
    }
});
test('дубли различаются, рецепт повторяем', () => {
  assert.deepEqual(bake('paper', 1).d, bake('paper', 1).d);
  for (const n of NAMES) if ((def(n).n ?? 1) > 1) assert.notDeepEqual(bake(n, 0).d.slice(0, 4000), bake(n, 1).d.slice(0, 4000), n);
});
test('заготовка дешёвая: ни один звук не держит кадр', () => {
  for (const n of NAMES) bake(n, 0); // прогрев
  for (const n of NAMES) {
    const t = performance.now();
    bake(n, 0);
    assert.ok(performance.now() - t < 60, `${n}: ${performance.now() - t} мс`);
  }
});
test('комната короткая и не усиливает', () => {
  for (const c of impulse(48000)) {
    assert.ok(Math.abs(Math.hypot(...c) - 1) < 0.01);
    assert.ok(Math.hypot(...c.subarray(14400)) < 0.1, 'хвост длиннее 0.3 с');
  }
});
test('голос: слоги разные, есть вопрос, окрик, вздох и паузы', () => {
  const sp = new Speaker(),
    seen = new Set();
  let nulls = 0,
    up = 0;
  for (let i = 0; i < 600; i++) {
    const y = sp.next(i * 0.136, 1);
    if (!y) {
      nulls++;
      continue;
    }
    seen.add(y.kind);
    if (y.kind === 'ask' && y.f1 / y.f0 > 1.5) up++;
    const d = finish(syllable(i, y), -19);
    assert.ok(d.every(Number.isFinite) && peakOf(d) <= 0.9 && peakOf(d) > 0.05, `слог ${i} ${JSON.stringify(y)}`);
  }
  assert.deepEqual([...seen].sort(), ['ask', 'bark', 'cough', 'say', 'sigh']);
  assert.ok(up > 10 && nulls > 40 && nulls < 260, `вопросов ${up}, пауз ${nulls}`);
});

// ─────────── полный тракт в браузере ───────────
const once = c => `if(i==3)a.${c}`;
const talk = (p, t = '') => `if(i%4==0&&t<4.6)a.mumble(${p}${t})`;
const JOBS = [
  ...['round', 'square', 'triangle', 'pass', 'approve'].map(s => ['stamp-' + s, 1.4, once(`stamp(false,'${s}')`)]),
  ['stamp-dry', 1, once('stamp(true)')], ['paper', 1.2, once('paper()')], ['step-wood', 1, once('step()')], ['step-rug', 1, once("step('rug')")],
  ['tick', 0.8, once('tick(true)')], ['door-open', 1.8, once('door(true)')], ['door-close', 2, once('door(false)')], ['knock', 1.5, once('knock()')],
  ['drawer', 1.8, once('drawer()')], ['squish', 1.2, once('squish()')], ['bell', 2.6, once('bell()')], ['click', 0.8, once('click()')],
  ['slurp', 2.2, once('slurp()')], ['chew', 2, once('chew()')], ['pop', 2.5, once('pop()')], ['cuckoo', 1.8, once('cuckoo()')],
  ['chime', 5.2, once('chime()')], ['dial', 2.2, once('dial()')], ['ring', 2.6, once('ring()')], ['sob', 2.4, once('sob()')],
  ['whoosh', 1.9, once('whoosh()')], ['thunk', 1.7, once('thunk()')], ['order', 4, once('order()')], ['archive', 2.6, once('archive()')],
  ['ending-dry', 5.6, once("ending('dry')")], ['ending-warm', 6.9, once("ending('warm')")], ['ending-sly', 6, once("ending('sly')")],
  ['voice', 5.5, talk(1)], ['voice-high', 5.5, talk(1.6)], ['voice-ask', 5.5, talk(1, ",'ask'")],
  ['ambience-day', 14, 'if(!i)a.air.wet=true;a.ambience(1,0.1);if(i%30==0)a.air.tick()'],
  ['ambience-rain', 14, 'if(!i)a.air.wet=true;a.ambience(1,1);if(i%30==0)a.air.tick()'],
  ['ambience-cricket', 14, 'if(!i)a.air.wet=false;a.ambience(1,1);if(i%30==0)a.air.tick()'],
  ...['typing', 'sparrows', 'pipe', 'cricket'].map(n => ['far-' + n, 4.4, once(`play('${n}')`)]),
  ['visit', 6, "if(!i)a.air.wet=true;a.ambience(1,.3);if(i==3)a.knock();if(i==20)a.door(true);if(i>32&&i<100&&i%13==0)a.step(i>70?'rug':'wood');if(i==105)a.paper();if(i==130)a.stamp(false,'pass');if(i==4*30)a.whoosh();if(i==150)a.thunk()"],
  ['storm', 4, "const L=['stamp','knock','door','chime','ring','thunk','order','pop','drawer','bell','whoosh'];if(t<2)a[L[i%L.length]](false);a.ambience(1,1)"],
]; // prettier-ignore
const QUIET = /^(ambience|tick|far)/;
test('полный тракт: Chrome, OfflineAudioContext', { timeout: 240e3 }, async t => {
  const js = (await build({
    stdin: { contents: "import {Audio} from './src/core/audio.ts';import {Rng} from './src/core/rng.ts';Object.assign(window,{A:Audio,Rng})", resolveDir: ROOT, loader: 'ts' },
    bundle: true, write: false, format: 'iife', target: ['es2022', 'safari16'], logLevel: 'error',
  })).outputFiles[0].text; // prettier-ignore
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--mute-audio', '--disable-gpu'] }).catch(() => null);
  if (!b) return t.skip('нет Chrome');
  const table = [];
  try {
    const p = await b.newPage(),
      errors = [];
    p.on('pageerror', e => errors.push(e.stack));
    await p.setContent('<!doctype html><button>x</button>');
    await p.addScriptTag({ content: js });
    for (const [n, sec, code] of JOBS) {
      const r = await p.evaluate(async ([sec, code]) => {
        const rng = new Rng(5);
        Math.random = () => rng.next();
        const ac = new OfflineAudioContext(2, sec * 48000, 48000), a = new A(), step = new Function('a', 't', 'i', code);
        a.attach(ac, true);
        let i = 0, most = 0;
        const tick = () => { step(a, i / 30, i); most = Math.max(most, a.engine.count); i++; };
        tick();
        for (let k = 1; k < sec * 30 - 1; k++) ac.suspend(k / 30).then(() => { try { tick(); } finally { ac.resume(); } });
        const t0 = performance.now(), out = await ac.startRendering(), ms = performance.now() - t0;
        const pack = c => { const u = new Uint8Array(out.getChannelData(c).buffer); let o = ''; for (let q = 0; q < u.length; q += 32768) o += String.fromCharCode(...u.subarray(q, q + 32768)); return btoa(o); };
        return { l: pack(0), r: pack(1), most, ms };
      }, [sec, code]); // prettier-ignore
      const ch = [r.l, r.r].map(x => { const u = Buffer.from(x, 'base64'); return new Float32Array(u.buffer.slice(u.byteOffset, u.byteOffset + u.length)); }); // prettier-ignore
      table.push({ n, ch, sec, most: r.most, ms: r.ms, ...measure(ch) });
    }
    // живой контекст: первый звук из того же жеста, выключение, фон, освобождение узлов
    const live = await b.newPage();
    live.on('pageerror', e => errors.push(e.stack));
    await live.setContent('<!doctype html><button>x</button>');
    await live.addScriptTag({ content: js });
    await live.evaluate(() => {
      window.a = new A();
      document.querySelector('button').onclick = () => { a.unlock(); a.stamp(false); window.first = a.engine.count; };
    }); // prettier-ignore
    await live.click('button');
    const L = await live.evaluate(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms)),
        o = { first: window.first };
      await wait(1500);
      o.state = a.ctx.state;
      o.freed = a.engine.count;
      for (let i = 0; i < 60; i++) a.paper();
      o.capped = a.engine.count;
      await wait(900);
      o.freed2 = a.engine.count;
      a.ambience(1, 1);
      o.beds = a.engine.count;
      a.setMuted(true);
      a.stamp(false);
      await wait(900);
      o.mutedState = a.ctx.state;
      a.setMuted(false);
      await wait(300);
      o.back = a.ctx.state;
      o.bedsBack = a.engine.count;
      a.suspend(true);
      await wait(200);
      a.paper();
      o.hidden = a.ctx.state;
      a.suspend(false);
      await wait(300);
      o.shown = a.ctx.state;
      return o;
    });
    assert.deepEqual(errors, []);
    t.diagnostic('живой контекст ' + JSON.stringify(L));
    assert.equal(L.first, 1, 'звук первого касания потерян');
    assert.deepEqual(
      [L.state, L.freed, L.freed2, L.mutedState, L.back, L.hidden, L.shown],
      ['running', 0, 0, 'suspended', 'running', 'suspended', 'running'],
    );
    assert.ok(L.capped <= 18 && L.beds >= 1 && L.bedsBack >= 1, JSON.stringify(L));
  } finally {
    await b.close();
  }
  mkdirSync(path.join(ROOT, 'qa/tmp/sound'), { recursive: true });
  mkdirSync(path.join(ROOT, 'qa/shots'), { recursive: true });
  for (const q of table) {
    writeFileSync(path.join(ROOT, 'qa/tmp/sound', q.n + '.wav'), wav(q.ch));
    t.diagnostic(
      `${q.n.padEnd(17)} пик ${q.peak.toFixed(3)}  громк. ${q.loud.toFixed(1).padStart(6)} дБ  пост. ${q.dc.toFixed(5)}  хвост ${q.tail.toFixed(4)}  L−R ${q.lr.toFixed(1).padStart(5)}  голосов ${q.most}  ${(q.ms / q.sec / 10).toFixed(2)}% CPU`,
    );
  }
  for (let i = 0; i < table.length; i += 15) await sheet(table.slice(i, i + 15), path.join(ROOT, `qa/shots/sound-${i / 15 + 1}.png`));
  for (const q of table) {
    assert.ok(q.peak < 0.95, `${q.n}: пик ${q.peak}`);
    assert.ok(q.peak > (QUIET.test(q.n) ? 0.003 : 0.03), `${q.n}: почти тишина ${q.peak}`);
    assert.ok(Math.abs(q.dc) < 0.002, `${q.n}: постоянная ${q.dc}`);
    assert.ok(q.most <= 18, `${q.n}: голосов ${q.most}`);
    if (!/^(ambience|visit|storm)/.test(q.n)) assert.ok(q.tail < 0.02, `${q.n}: не затух ${q.tail}`);
    if (/^ambience/.test(q.n)) assert.ok(q.ms / q.sec < 30, `${q.n}: ${q.ms} мс на ${q.sec} с`);
  }
});

const SR = 48000;
function measure(ch) {
  const n = ch[0].length, m = ch[0].map((v, i) => (v + ch[1][i]) / 2), e = d => d.reduce((s, v) => s + v * v, 1e-12);
  let loud = 0;
  for (let i = 0; i + 2880 <= n; i += 1440) loud = Math.max(loud, e(m.subarray(i, i + 2880)) / 2880);
  const peak = Math.max(peakOf(ch[0]), peakOf(ch[1]));
  return { peak, dc: meanOf(m), loud: 10 * Math.log10(loud), tail: peakOf(m.subarray(n - 2400)) / peak, lr: 10 * Math.log10(e(ch[0]) / e(ch[1])) };
} // prettier-ignore
function wav(ch) {
  const n = ch[0].length, b = Buffer.alloc(44 + n * 4);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) for (const c of [0, 1]) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, ch[c][i])) * 32767), 44 + i * 4 + c * 2);
  return b;
} // prettier-ignore
/** Мощность по частотам: окно Ханна, БПФ. */
function spectrum(m, at, N) {
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let i = 0; i < N; i++) re[i] = (m[at + i] ?? 0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / N));
  for (let i = 1, j = 0; i < N; i++) {
    let b = N >> 1;
    for (; j & b; b >>= 1) j ^= b;
    j ^= b;
    if (i < j) [re[i], re[j]] = [re[j], re[i]];
  }
  for (let l = 2; l <= N; l <<= 1)
    for (let k = 0; k < l / 2; k++) {
      const c = Math.cos((-2 * Math.PI * k) / l), s = Math.sin((-2 * Math.PI * k) / l);
      for (let i = k; i < N; i += l) {
        const j = i + l / 2, x = re[j] * c - im[j] * s, y = re[j] * s + im[j] * c;
        re[j] = re[i] - x; im[j] = im[i] - y; re[i] += x; im[i] += y;
      }
    }
  return re.subarray(0, N / 2).map((v, i) => (v * v + im[i] ** 2) / (N * N * 0.125));
} // prettier-ignore
async function sheet(list, file) {
  const W = 380, V = 50, H = 170, R = V + H + 26, cols = 5, rows = Math.ceil(list.length / cols), TW = cols * W, px = Buffer.alloc(TW * rows * R * 3, 18), N = 2048;
  list.forEach((q, i) => {
    const x0 = (i % cols) * W, y0 = Math.floor(i / cols) * R + 22, m = q.ch[0].map((v, k) => (v + q.ch[1][k]) / 2), hop = m.length / (W - 6);
    const put = (x, y, r, g, b) => { const o = ((y0 + y) * TW + x0 + x) * 3; px[o] = r; px[o + 1] = g; px[o + 2] = b; };
    for (let x = 0; x < W - 6; x++) {
      const a = Math.max(1, Math.round((peakOf(m.subarray(x * hop, (x + 1) * hop)) / q.peak) * (V / 2 - 1)));
      for (let y = V / 2 - a; y < V / 2 + a; y++) put(x, Math.floor(y), 120, 220, 160);
      const s = spectrum(m, Math.max(0, Math.round(x * hop - N / 4)), N);
      for (let y = 0; y < H; y++) {
        const lo = Math.max(1, Math.floor((50 * 320 ** (1 - y / H) * N) / SR)), hi = Math.max(lo + 1, Math.floor((50 * 320 ** (1 - (y - 1) / H) * N) / SR));
        let v = 0;
        for (let k = lo; k < hi; k++) v = Math.max(v, s[k]);
        const k = Math.max(0, Math.min(1, (10 * Math.log10(v + 1e-14) + (QUIET.test(q.n) ? 125 : 105)) / 75));
        put(x, V + y, 255 * Math.min(1, k * 1.6), 255 * Math.min(1, Math.max(0, k * 1.7 - 0.6)), 255 * (k < 0.5 ? k * 1.1 : Math.max(0.1, k * 2 - 1)));
      }
    }
  });
  const svg = list.map((q, i) => {
    const x = (i % cols) * W, y = Math.floor(i / cols) * R;
    return `<text x="${x + 6}" y="${y + 16}" fill="#fff" font-family="Arial" font-size="14">${q.n} · ${q.sec} с · пик ${q.peak.toFixed(2)} · ${q.loud.toFixed(0)} дБ</text>` +
      [100, 1000, 10000].map(f => `<text x="${x + 3}" y="${y + 26 + V + H * (1 - Math.log(f / 50) / Math.log(320))}" fill="#9cf" font-family="Arial" font-size="10">${f}</text>`).join('');
  }).join('');
  await sharp(px, { raw: { width: TW, height: rows * R, channels: 3 } }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${rows * R}">${svg}</svg>`) }]).png().toFile(file);
} // prettier-ignore
