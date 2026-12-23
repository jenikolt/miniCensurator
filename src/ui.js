import { READY, ADJ, NOUN, AUTHOR, APPROVED, compose } from './content/phrases.js';

const $ = id => document.getElementById(id);
const rnd = n => Math.floor(Math.random() * n);

/** Весь DOM: панель печатей, подсказки, ярлыки, телефонный диалог, экраны. */
export class UI {
  constructor(on) {
    this.on = on; // {phrase, shape, send, back, drawer, close, start, restart, sound, tag}
    this.phrase = READY[0]; this.shape = 'round'; this.tags = new Map(); this.timers = new Set();
    for (const p of READY) {
      const b = document.createElement('button'); b.textContent = p; b.setAttribute('aria-pressed', p === this.phrase);
      b.onclick = () => this.setPhrase(p); $('ready').append(b);
    }
    const fill = (id, items) => { $(id).append(new Option('—', '')); items.forEach((t, i) => $(id).append(new Option(t, i))); $(id).onchange = () => this.composePhrase(); };
    fill('w-adj', ADJ.map(a => a.f)); fill('w-noun', NOUN.map(n => n.t)); fill('w-author', AUTHOR);
    this.randomize(false);
    $('btn-random').onclick = () => { this.tab(true); this.randomize(); };
    $('tab-ready').onclick = () => this.tab(false); $('tab-make').onclick = () => { this.tab(true); this.composePhrase(); };
    this.tab(false, true);
    document.querySelectorAll('[data-shape]').forEach(b => (b.onclick = () => on.shape(b.dataset.shape)));
    const click = { 'btn-drawer': 'drawer', 'btn-send': 'send', 'btn-back': 'back', 'btn-close': 'close', 'btn-start': 'start', 'btn-again': 'restart', 'btn-restart': 'restart', 'btn-sound': 'sound' };
    for (const [id, name] of Object.entries(click)) $(id).onclick = () => on[name]();
  }

  // ── фраза ──
  tab(make, silent) {
    $('tab-ready').setAttribute('aria-selected', !make); $('tab-make').setAttribute('aria-selected', make);
    $('ready').hidden = make; $('make').hidden = !make;
    if (!make && !silent) this.setPhrase(READY.includes(this.phrase) ? this.phrase : READY[0]);
  }
  randomize(apply = true) {
    $('w-adj').value = rnd(ADJ.length); $('w-noun').value = rnd(NOUN.length); $('w-author').value = rnd(AUTHOR.length);
    this.agree();
    if (apply) this.composePhrase();
  }
  /** Определения в списке показываем сразу в роде выбранного слова. */
  agree() { const n = NOUN[$('w-noun').value]?.g ?? 'n'; ADJ.forEach((a, i) => ($('w-adj').options[i + 1].text = a[n])); }
  composePhrase() {
    this.agree();
    const v = id => ($(id).value === '' ? null : +$(id).value);
    let text = compose(v('w-adj'), v('w-noun'), v('w-author'));
    if (!text) { $('w-noun').value = 0; this.agree(); text = compose(null, 0, null); }
    this.setPhrase(text);
  }
  setPhrase(p) {
    this.phrase = p;
    for (const b of $('ready').children) b.setAttribute('aria-pressed', b.textContent === p);
    this.on.phrase(p);
  }
  setShape(shape, wet = 0) {
    this.shape = shape;
    document.querySelectorAll('[data-shape]').forEach(b => b.setAttribute('aria-checked', b.dataset.shape === shape));
    const ap = shape === 'approve'; $('phrases').hidden = ap; $('approve-note').hidden = !ap;
    if (ap) $('approve-note').textContent = wet >= 3 ? `В руке печать «${APPROVED}». Она мокрая, зелёная и смотрит на вас. Ещё не поздно взять другую.` : 'Печать высохла в 1974 году. Чернила в ящике, рядом с ней.';
  }
  preview(imprint, alpha = 1) {
    const c = $('preview').getContext('2d'); c.clearRect(0, 0, 320, 320); c.globalAlpha = alpha; c.drawImage(imprint, 6, 6, 308, 308);
  }

  // ── показ частей ──
  show(id, on) { if ($(id).hidden === on) $(id).hidden = !on; }
  screenFor({ phase, view }) {
    const work = phase === 'work';
    this.show('hud', phase !== 'title'); this.show('panel', work && view === 'doc'); this.show('btn-close', work && view === 'drawer');
    document.body.classList.toggle('reading', view === 'doc');
  }
  /** Прямоугольник экрана, свободный от панели. */
  freeRect(w, h) {
    if (w <= h) { const top = Math.min(84, h * 0.12); return { x: 0, y: top, w, h: h * 0.55 - top }; }
    const pw = h <= 480 ? 330 : 374; const top = h <= 480 ? 6 : 58; return { x: 0, y: top, w: w - pw, h: h - top - 8 };
  }
  text(id, t) { if ($(id).textContent !== t) $(id).textContent = t; }
  hint(t) { this.text('hint', t); }
  time(t) { this.text('time', t); }
  sound(on) { $('btn-sound').setAttribute('aria-pressed', on); }
  canSend(on) { $('btn-send').disabled = !on; }
  ready() { $('btn-start').disabled = false; $('btn-start').textContent = 'Начать рабочий день'; }

  // ── ярлыки в пространстве ──
  tag(name, text, pos, { hot = false } = {}) {
    let el = this.tags.get(name);
    if (!text) { el?.remove(); this.tags.delete(name); return; }
    if (!el) { el = document.createElement('button'); el.className = 'tag'; el.onclick = () => this.on.tag(name); $('tags').append(el); this.tags.set(name, el); }
    if (el.textContent !== text) { el.textContent = text; el.w = 0; }
    el.classList.toggle('hot', hot);
    el.w ||= el.offsetWidth;
    const x = Math.min(innerWidth - el.w - 6, Math.max(6, pos.x - el.w / 2));
    const y = Math.min(innerHeight - 48, pos.y);
    el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
  clearTags() { for (const n of [...this.tags.keys()]) this.tag(n, null); }
  bubble(text, pos) {
    const b = $('bubble'); if (!text) { this.show('bubble', false); return; }
    this.show('bubble', true); if (b.textContent !== text) { b.textContent = text; b.style.width = 'max-content'; b.w = b.offsetWidth; b.h = b.offsetHeight; }
    const x = Math.min(innerWidth - b.w - 8, Math.max(8, pos.x - b.w / 2)), y = Math.max(76, pos.y - b.h - 14);
    b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
  tip(text, x = 0, y = 0) { this.show('tip', !!text); if (text) { this.text('tip', text); $('tip').style.transform = `translate(${x + 14}px,${y + 18}px)`; } }
  toast(text, ms = 3600) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = text; $('toasts').append(t);
    while ($('toasts').children.length > 3) $('toasts').firstChild.remove();
    this.later(() => t.remove(), ms);
  }
  later(fn, ms) { const id = setTimeout(() => { this.timers.delete(id); fn(); }, ms); this.timers.add(id); }

  // ── телефон ──
  async call({ who, lines }, onSyllable) {
    $('call-who').textContent = who; this.show('call', true);
    for (const [text, replies] of lines) await new Promise(next => {
      const box = $('call-replies'); box.replaceChildren(); let i = 0;
      const finish = () => {
        clearInterval(this.typing); $('call').onclick = null; $('call-text').textContent = text;
        for (const r of replies) { const b = document.createElement('button'); b.className = 'btn'; b.textContent = r; b.onclick = e => { e.stopPropagation(); next(); }; box.append(b); }
      };
      $('call').onclick = finish; // тап — дописать сразу
      this.typing = setInterval(() => { i++; $('call-text').textContent = text.slice(0, i); if (i % 4 === 1 && /\p{L}/u.test(text[i] ?? '')) onSyllable(); if (i >= text.length) finish(); }, 34);
    });
    this.show('call', false);
  }

  end({ no, title, text, doc }) {
    $('end-no').textContent = no; $('end-title').textContent = title; $('end-text').textContent = text;
    this.show('end-fig', !!doc); if (doc) $('end-doc').getContext('2d').drawImage(doc, 0, 0, 360, 509);
    this.show('end', true); this.tip(null); this.bubble(null);
  }
  reset() {
    this.timers.forEach(clearTimeout); this.timers.clear(); clearInterval(this.typing);
    for (const id of ['call', 'end', 'start', 'tip', 'bubble']) this.show(id, false);
    $('toasts').replaceChildren(); this.clearTags();
  }
}
