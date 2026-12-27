import { READY, ADJ, NOUN, AUTHOR, APPROVED, compose } from './content/phrases.ts';
import type { ArchiveItem, Call, Directive, Ending, Shape, Slip, Stats, Verdict } from './types.ts';
import type { Rect } from './views.ts';

const $ = <T extends HTMLElement = HTMLElement>(id: string): T => document.getElementById(id) as T;
const sel = (id: string) => $<HTMLSelectElement>(id);
const rnd = (n: number) => Math.floor(Math.random() * n);
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}
interface Pos {
  x: number;
  y: number;
}
type Sized = HTMLElement & { w?: number; h?: number };
export interface Handlers {
  phrase(): void;
  shape(s: Shape): void;
  send(): void;
  back(): void;
  drawer(): void;
  close(): void;
  start(): void;
  restart(): void;
  sound(): void;
  tag(type: string): void;
  page(): void;
}
const VERDICT: Record<Verdict, string> = { rejected: 'Вы запретили. ', passed: 'Вы пропустили. ', both: 'Вы запретили и пропустили. ' };

/** Весь DOM: панель печатей, подсказки, ярлыки, бумаги, карточки спецхрана, телефон, экраны. */
export class UI {
  on: Handlers;
  phrase = READY[0]!;
  tags = new Map<string, Sized>();
  timers = new Set<ReturnType<typeof setTimeout>>();
  typing?: ReturnType<typeof setInterval>;
  onVault: () => void = () => {};
  /** Закрыть верхнюю бумагу. */
  private closers: (() => void)[] = [];

  constructor(on: Handlers) {
    this.on = on;
    for (const p of READY) {
      const b = el('button', '', p);
      b.setAttribute('aria-pressed', String(p === this.phrase));
      b.onclick = () => this.setPhrase(p);
      $('ready').append(b);
    }
    const fill = (id: string, items: string[]) => {
      sel(id).append(new Option('—', ''));
      items.forEach((t, i) => sel(id).append(new Option(t, String(i))));
      sel(id).onchange = () => this.composePhrase();
    };
    fill('w-adj', ADJ.map(a => a.f)); // prettier-ignore
    fill('w-noun', NOUN.map(n => n.t)); // prettier-ignore
    fill('w-author', AUTHOR);
    this.randomize(false);
    $('btn-random').onclick = () => {
      this.tab(true);
      this.randomize();
    };
    $('tab-ready').onclick = () => this.tab(false);
    $('tab-make').onclick = () => {
      this.tab(true);
      this.composePhrase();
    };
    this.tab(false, true);
    document.querySelectorAll<HTMLElement>('[data-shape]').forEach(b => (b.onclick = () => on.shape(b.dataset.shape as Shape)));
    const click: Record<string, () => void> = {
      'btn-drawer': on.drawer,
      'btn-send': on.send,
      'btn-back': on.back,
      'btn-close': on.close,
      'btn-start': on.start,
      'btn-again': on.restart,
      'btn-restart': on.restart,
      'btn-sound': on.sound,
      'btn-vault': () => this.onVault(),
      'btn-vault-end': () => this.onVault(),
      order: () => on.tag('order'),
      mail: () => on.tag('tube'),
    };
    for (const [id, fn] of Object.entries(click)) $(id).onclick = () => fn();
  }

  // ── фраза ──
  tab(make: boolean, silent = false): void {
    $('tab-ready').setAttribute('aria-selected', String(!make));
    $('tab-make').setAttribute('aria-selected', String(make));
    $('ready').hidden = make;
    $('make').hidden = !make;
    if (!make && !silent) this.setPhrase(READY.includes(this.phrase) ? this.phrase : READY[0]!);
  }
  randomize(apply = true): void {
    sel('w-adj').value = String(rnd(ADJ.length));
    sel('w-noun').value = String(rnd(NOUN.length));
    sel('w-author').value = String(rnd(AUTHOR.length));
    this.agree();
    if (apply) this.composePhrase();
  }
  /** Определения в списке показываем сразу в роде выбранного слова. */
  agree(): void {
    const v = sel('w-noun').value,
      g = v === '' ? 'n' : NOUN[+v]!.g;
    ADJ.forEach((a, i) => (sel('w-adj').options[i + 1]!.text = a[g]));
  }
  composePhrase(): void {
    this.agree();
    const v = (id: string) => (sel(id).value === '' ? null : +sel(id).value);
    let text = compose(v('w-adj'), v('w-noun'), v('w-author'));
    if (!text) {
      sel('w-noun').value = '0';
      this.agree();
      text = compose(null, 0, null);
    }
    this.setPhrase(text);
  }
  setPhrase(p: string): void {
    this.phrase = p;
    for (const b of $('ready').children) b.setAttribute('aria-pressed', String(b.textContent === p));
    this.on.phrase();
  }
  setShape(shape: Shape, wet = 0, order: Directive | null = null): void {
    document.querySelectorAll<HTMLElement>('[data-shape]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.shape === shape)));
    const special = shape === 'approve' || shape === 'pass';
    $('phrases').hidden = special;
    $('approve-note').hidden = !special;
    if (shape === 'approve')
      this.text(
        'approve-note',
        wet >= 3
          ? `В руке печать «${APPROVED}». Она мокрая, зелёная и смотрит на вас. Ещё не поздно взять другую.`
          : 'Печать высохла в 1974 году. Чернила в ящике, рядом с ней.',
      );
    if (shape === 'pass')
      this.text(
        'approve-note',
        order
          ? `Спецпечать руководства. Действует указание: ${order.short}. Всё остальное пропускать не велено. Хотя резина этого не знает.`
          : 'Спецпечать руководства. Указаний сейчас нет, пропускать нечего. Каждый самовольный оттиск где-то записывают.',
      );
  }
  preview(imprint: HTMLCanvasElement, alpha = 1): void {
    const c = $<HTMLCanvasElement>('preview').getContext('2d')!;
    c.clearRect(0, 0, 320, 320);
    c.globalAlpha = alpha;
    c.drawImage(imprint, 6, 6, 308, 308);
  }

  // ── показ частей ──
  show(id: string, on: boolean): void {
    if ($(id).hidden === on) $(id).hidden = !on;
  }
  screenFor({ phase, view }: { phase: string; view: string }): void {
    const work = phase === 'work';
    this.show('hud', phase !== 'title');
    this.show('panel', work && view === 'doc');
    this.show('btn-close', work && view === 'drawer');
    if (view !== 'doc') this.mailWaiting(false);
    document.body.classList.toggle('reading', view === 'doc');
  }
  /** Прямоугольник экрана, свободный от панели. */
  freeRect(w: number, h: number): Rect {
    if (w <= h) {
      const top = Math.min($('order').hidden && $('mail').hidden ? 70 : 118, h * 0.15);
      return { x: 0, y: top, w, h: h * 0.55 - top };
    }
    const pw = h <= 480 ? 330 : 374,
      top = h <= 480 ? 6 : 58;
    return { x: 0, y: top, w: w - pw, h: h - top - 8 };
  }
  text(id: string, t: string): void {
    if ($(id).textContent !== t) $(id).textContent = t;
  }
  hint(t: string): void {
    this.text('hint', t);
  }
  time(t: string): void {
    this.text('time', t);
  }
  sound(on: boolean): void {
    $('btn-sound').setAttribute('aria-pressed', String(on));
  }
  canSend(on: boolean): void {
    $<HTMLButtonElement>('btn-send').disabled = !on;
  }
  ready(): void {
    $<HTMLButtonElement>('btn-start').disabled = false;
    $('btn-start').textContent = 'Начать рабочий день';
  }
  /** Действующее указание: видно всегда, по касанию — письмо целиком. */
  order(d: Directive | null): void {
    this.show('order', !!d);
    if (d) this.text('order-text', d.short);
  }
  mailWaiting(on: boolean): void {
    this.show('mail', on);
  }

  // ── ярлыки в пространстве ──
  tag(name: string, text: string | false | null | undefined, pos?: Pos, { hot = false } = {}): void {
    // спокойный ярлык за краем экрана не нужен, срочный прижимается к краю
    if (pos && !hot && (pos.x < 0 || pos.x > innerWidth || pos.y < 0 || pos.y > innerHeight)) text = null;
    let e = this.tags.get(name);
    if (!text || !pos) {
      e?.remove();
      this.tags.delete(name);
      return;
    }
    if (!e) {
      e = el('button', 'tag');
      e.onclick = () => this.on.tag(name);
      $('tags').append(e);
      this.tags.set(name, e);
    }
    if (e.textContent !== text) {
      e.textContent = text;
      e.w = 0;
    }
    e.classList.toggle('hot', hot);
    e.w ||= e.offsetWidth;
    const x = Math.min(innerWidth - e.w - 6, Math.max(6, pos.x - e.w / 2)),
      y = Math.min(innerHeight - 48, pos.y);
    e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
  clearTags(): void {
    for (const n of [...this.tags.keys()]) this.tag(n, null);
  }
  /** face — высота головы говорящего, пикс.: если сверху тесно, реплика встаёт рядом с лицом, а не на него. */
  bubble(text: string | null, pos?: Pos, face = 0): void {
    const b: Sized = $('bubble');
    if (!text || !pos) {
      this.show('bubble', false);
      return;
    }
    this.show('bubble', true);
    if (b.textContent !== text) {
      b.textContent = text;
      b.style.width = 'max-content';
      b.w = b.offsetWidth;
      b.h = b.offsetHeight;
    }
    const min = innerWidth <= innerHeight ? 122 : 76,
      above = pos.y - b.h! - 14,
      tight = face > 0 && above < min,
      wide = tight && innerWidth > innerHeight;
    b.classList.toggle('aside', tight);
    const left = wide ? pos.x + face * 0.6 : pos.x - b.w! / 2,
      top = wide ? pos.y + face * 0.2 : tight ? pos.y + face * 1.55 : above;
    const x = Math.min(innerWidth - b.w! - 8, Math.max(8, left)),
      y = Math.max(min, top);
    b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
  tip(text: string | null, x = 0, y = 0): void {
    this.show('tip', !!text);
    if (text) {
      this.text('tip', text);
      $('tip').style.transform = `translate(${x + 14}px,${y + 18}px)`;
    }
  }
  toast(text: string, ms = 3600): void {
    const t = el('div', 'toast', text);
    $('toasts').append(t);
    while ($('toasts').children.length > 3) $('toasts').firstChild!.remove();
    this.later(() => t.remove(), ms);
  }
  later(fn: () => void, ms: number): void {
    const id = setTimeout(() => {
      this.timers.delete(id);
      fn();
    }, ms);
    this.timers.add(id);
  }

  // ── бумаги поверх стола ──
  /** Показать секцию и ждать, пока её закроют кнопкой или Esc. */
  private modal(id: string, button: string): Promise<void> {
    this.show(id, true);
    this.tip(null);
    $(button).focus({ preventScroll: true });
    return new Promise(done => {
      const close = () => {
        this.show(id, false);
        $(button).onclick = null;
        this.closers = this.closers.filter(c => c !== close);
        this.on.page();
        done();
      };
      $(button).onclick = close;
      this.closers.push(close);
    });
  }
  escape(): boolean {
    const c = this.closers.at(-1);
    c?.();
    return !!c;
  }
  paper(slip: Slip, order: boolean): Promise<void> {
    this.text('paper-no', slip.no);
    this.text('paper-title', slip.title);
    this.text('paper-text', slip.text);
    $('paper').classList.toggle('order', order);
    this.text('paper-ok', order ? 'Принять к исполнению' : 'Принять к сведению');
    return this.modal('paper', 'paper-ok');
  }
  /** Историческая справка. verdict — что решил игрок; без него — просмотр из спецхрана. */
  card(item: ArchiveItem, image: HTMLCanvasElement, verdict?: Verdict): Promise<void> {
    $<HTMLCanvasElement>('card-img').getContext('2d')!.drawImage(image, 0, 0, 360, 509);
    this.text('card-title', item.title);
    this.text('card-author', `${item.author}. ${item.when}`);
    this.text('card-lead', verdict ? VERDICT[verdict] + 'А было так.' : '');
    this.show('card-lead', !!verdict);
    this.text('card-banned', item.banned);
    this.text('card-after', item.after);
    this.text('card-quip', item.quip ?? '');
    $('card-src').replaceChildren(
      ...item.sources.map(s => {
        const a = el('a', '', s.title);
        a.href = s.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        return a;
      }),
    );
    $('card').scrollTop = 0;
    return this.modal('card', 'card-ok');
  }
  vault(seen: ArchiveItem[], all: number, paint: (i: ArchiveItem) => HTMLCanvasElement): Promise<void> {
    this.text('vault-count', `Подшито ${seen.length} из ${all}`);
    this.show('vault-empty', !seen.length);
    $('vault-list').replaceChildren(
      ...seen.map(i => {
        const b = el('button');
        b.append(el('b', '', i.title), el('span', '', `${i.author}. ${i.when}`));
        b.onclick = () => void this.card(i, paint(i));
        return b;
      }),
    );
    return this.modal('vault', 'vault-ok');
  }

  // ── телефон ──
  /** Возвращает флаги выбранных реплик. */
  async call({ who, lines }: Call, onSyllable: () => void): Promise<string[]> {
    const flags: string[] = [];
    $('call-who').textContent = who;
    this.show('call', true);
    for (const [text, replies] of lines)
      await new Promise<void>(next => {
        const box = $('call-replies');
        box.replaceChildren();
        let i = 0;
        const finish = () => {
          clearInterval(this.typing);
          $('call').onclick = null;
          $('call-text').textContent = text;
          for (const r of replies) {
            const b = el('button', 'btn', typeof r === 'string' ? r : r.t);
            b.onclick = e => {
              e.stopPropagation();
              if (typeof r !== 'string') flags.push(r.set);
              next();
            };
            box.append(b);
          }
        };
        $('call').onclick = finish; // тап — дописать сразу
        this.typing = setInterval(() => {
          i++;
          $('call-text').textContent = text.slice(0, i);
          if (i % 4 === 1 && /\p{L}/u.test(text[i] ?? '')) onSyllable();
          if (i >= text.length) finish();
        }, 34);
      });
    this.show('call', false);
    return flags;
  }

  end({ no, title, text }: Ending, s: Stats, doc: HTMLCanvasElement | null, vault: { seen: number; all: number }): void {
    this.text('end-no', no);
    this.text('end-title', title);
    this.text('end-text', text);
    const o = s.outcomes,
      rows: [string, number][] = [
        ['Рассмотрено', s.done],
        ['Запрещено как положено', o.routine],
        ['Пропущено по указанию', o.obeyed],
        ['Указаний не выполнено', o.missed],
        ['Пропущено самовольно', o.smuggled],
        ['Запрещено и пропущено', o.muddled],
      ];
    $('end-stats').replaceChildren(...rows.filter(([, n], i) => !i || n).flatMap(([k, n]) => [el('dt', '', k), el('dd', '', String(n))]));
    this.text('btn-vault-end', `Спецхран: ${vault.seen} из ${vault.all}`);
    this.show('end-fig', !!doc);
    if (doc) $<HTMLCanvasElement>('end-doc').getContext('2d')!.drawImage(doc, 0, 0, 360, 509);
    this.show('end', true);
    $('end').scrollTop = 0;
    this.tip(null);
    this.bubble(null);
  }
  reset(): void {
    this.timers.forEach(clearTimeout);
    this.timers.clear();
    clearInterval(this.typing);
    this.closers = [];
    for (const id of ['call', 'end', 'start', 'tip', 'bubble', 'paper', 'card', 'vault', 'mail', 'order']) this.show(id, false);
    $('toasts').replaceChildren();
    this.clearTags();
  }
}
