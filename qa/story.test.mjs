// Сюжет: расписание, длины, выполнимость указаний, отклики и финалы. STORY_LOG=1 печатает доли финалов.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createDay, react, ending, REMEMBER } from '../src/content/story/index.ts';
import { SCRIPTS } from '../src/content/story/days/index.ts';
import { FINALS, choose } from '../src/content/story/endings.ts';
import { WORKS } from '../src/content/story/own.ts';
import * as LINES from '../src/content/story/calls.ts';
import { TEXTS } from '../src/content/text/index.ts';
import { ARTS } from '../src/content/art/index.ts';
import { outcomeOf } from '../src/game/rules.ts';
import { TAGS, matches, newStats } from '../src/types.ts';
import { Rng } from '../src/core/rng.ts';

const GENS = [...TEXTS, ...ARTS];
const FONT = /^[\u0020-\u00ff\u0400-\u045f—–…«»„“№\n]*$/; // то, что есть в шрифтах
const text = (s, max, what) => {
  assert.ok(typeof s === 'string' && s.trim(), `${what}: пусто`);
  assert.ok(s.length <= max, `${what}: ${s.length} > ${max}: ${s}`);
  assert.doesNotMatch(s, /undefined|null|NaN|\{[a-z]\}|\s{2}| $/, `${what}: ${s}`);
  assert.match(s, FONT, `${what}: ${s}`);
};
const okCall = (c, what) => {
  assert.ok(c.who && c.lines.length, what);
  for (const [t, replies] of c.lines) {
    text(t, 170, what);
    assert.ok(replies.length >= 1 && replies.length <= 3, what);
    for (const x of replies) text(typeof x === 'string' ? x : x.t, 44, what);
  }
};
const okSlip = (s, what) => {
  text(s.no, 30, what);
  text(s.title, 60, what);
  text(s.text, 260, what);
};
const days = Array.from({ length: 500 }, (_, s) => createDay(new Rng(s)));

test('500 дней: порядок, интервалы, длины', () => {
  for (const d of days) {
    text(d.title, 46, d.id);
    text(d.morning, 90, d.id);
    const beats = [...d.beats].sort((a, b) => a.at - b.at);
    assert.deepEqual(beats, d.beats, `${d.id}: события не по порядку`);
    beats.forEach((b, i) => i && assert.ok(b.at - beats[i - 1].at >= 15, `${d.id}: ${beats[i - 1].at} и ${b.at}`));
    const orders = beats.filter(b => b.type === 'directive'),
      count = t => beats.filter(b => b.type === t).length;
    assert.ok(orders.length >= 4 && orders.length <= 5);
    assert.ok(orders[0].at >= 555 && orders[0].at <= 565 && orders.at(-1).at <= 16 * 60 + 50);
    orders.forEach((b, i) => i && assert.ok(b.at - orders[i - 1].at >= 80 && b.at - orders[i - 1].at <= 110, d.id));
    assert.ok(count('call') >= 1 && count('call') <= 2 && count('slip') >= 1 && count('slip') <= 3, d.id);
    for (const b of beats) {
      if (b.type === 'say') text(b.text, 90, d.id);
      if (b.type === 'slip') okSlip(b.slip, d.id);
      if (b.type === 'call') okCall(b.call, d.id);
      if (b.type === 'directive') {
        okSlip({ no: b.directive.no, title: b.directive.from, text: b.directive.text }, d.id);
        text(b.directive.short, 46, d.id);
      }
    }
    assert.ok(
      beats.some(b => b.type === 'call' && b.call.lines.some(l => l[1].some(x => x.set))),
      `${d.id}: нет выбора`,
    );
  }
  assert.equal(new Set(days.map(d => d.id)).size, SCRIPTS.length);
  assert.ok(SCRIPTS.length >= 6);
});
test('указания выполнимы и однозначны', () => {
  const kinds = new Map(TEXTS.map(g => [g.id, new Set(Array.from({ length: 40 }, (_, s) => g.make(new Rng(s)).kind))]));
  const needs = days
    .flatMap(d => d.beats)
    .flatMap(b => (b.type === 'directive' && b.directive.need ? [JSON.stringify(b.directive.need)] : []));
  for (const need of [...new Set(needs)].map(s => JSON.parse(s))) {
    if (need.gen) {
      assert.ok(kinds.has(need.gen), `нет генератора ${need.gen}`);
      for (const [id, set] of kinds)
        if (id !== need.gen) for (const k of kinds.get(need.gen)) assert.ok(!set.has(k), `${id} похож на ${need.gen}: ${k}`);
    }
    if (need.tag) {
      assert.ok(TAGS.includes(need.tag));
      const fit = GENS.filter(g => g.can.includes(need.tag));
      assert.ok(fit.length, `метку ${need.tag} никто не выдаёт`);
      for (const g of fit.filter(g => g.make))
        assert.ok(
          Array.from({ length: 300 }, (_, s) => g.make(new Rng(s))).some(t => t.tags.includes(need.tag)),
          `${g.id} не выдаёт ${need.tag}`,
        );
    }
    if (need.author) text(need.author, 30, 'автор');
  }
});
test('один seed — один день, недавние не повторяются', () => {
  for (let s = 0; s < 100; s++) assert.deepEqual(createDay(new Rng(s)), createDay(new Rng(s)));
  const last = [];
  for (let s = 0; s < 300; s++) {
    const d = createDay(new Rng(s), last);
    assert.ok(!last.slice(-REMEMBER).includes(d.id));
    last.push(d.id);
  }
  const all = SCRIPTS.map(s => s.id);
  assert.equal(createDay(new Rng(1), all).id !== all.at(-1), true);
});
test('реплики, звонки и свои работы', () => {
  for (const [name, min] of [
    ['ENTER', 20],
    ['TAKE', 20],
    ['IDLE', 20],
    ['CORRIDOR', 20],
    ['OWN', 5],
    ['DAY_END', 5],
  ]) {
    const list = LINES[name];
    assert.ok(list.length >= min, name);
    assert.equal(new Set(list).size, list.length, name);
    for (const s of list) text(s, 90, name);
  }
  text(LINES.LUNCH, 90, 'LUNCH');
  for (const c of LINES.CALLS) {
    okCall(c, c.who);
    text(c.end, 320, c.who);
  }
  assert.ok(WORKS.length >= 6);
  for (const w of WORKS) {
    const n = w.body.split('\n').filter(Boolean).length;
    assert.ok(n >= 4 && n <= 12, `${w.title}: ${n}`);
    text(w.note, 112, w.title);
    text(w.title, 40, w.title);
    assert.match(w.body, FONT);
  }
});

/** Характеры игроков: вероятность пропустить по указанию / без указания / стукнуть дважды. */
const STYLES = [
  ['обычный', 0.85, 0.08, 0.02], ['обычный', 0.8, 0.12, 0.01],
  ['послушный', 0.97, 0.01, 0], ['рассеянный', 0.6, 0.08, 0.05], ['глухой', 0.03, 0.02, 0], ['добрый', 0.85, 0.35, 0.02],
  ['наоборот', 0.15, 0.6, 0.02], ['всем можно', 0.98, 0.9, 0], ['путаник', 0.4, 0.25, 0.3], ['случайный', 0.5, 0.5, 0.05],
]; // prettier-ignore
const said = new Set();
function okReaction(x) {
  if (!x) return;
  assert.equal(Object.keys(x).length, 1);
  if ('say' in x) text(x.say, 90, 'say');
  if ('toast' in x) text(x.toast, 90, 'toast');
  if (x.slip) okSlip(x.slip, 'slip');
  if (x.call) okCall(x.call, 'call');
  said.add(x.say ?? x.toast ?? x.slip?.title + x.slip?.no + x.slip?.text.slice(0, 5) + x.slip?.text.slice(-25) + x.call?.who);
}
function play(seed) {
  const r = new Rng(seed),
    [name, pObey, pPass, pBoth] = r.pick(STYLES),
    d = createDay(r),
    s = newStats(),
    beats = [...d.beats],
    pace = r.chance(0.06) ? r.int(130, 700) : r.int(24, 42),
    answers = r.chance(0.97);
  s.ate = r.chance(0.7);
  let order = null,
    wanted = null,
    calls = 0,
    spoken = 0,
    ownGiven = false;
  const talk = c =>
    c.lines.forEach(([, replies]) => {
      const x = r.pick(replies);
      if (x.set) s.flags.add(x.set);
    });
  for (let t = 545 + r.int(5, 20); t < 1080; t += pace + r.int(-6, 6)) {
    while (beats[0]?.at <= t) {
      const b = beats.shift();
      if (b.type === 'directive') {
        order = b.directive.need ? b.directive : null;
        wanted = order;
      }
      if (b.type === 'call' && answers) talk(b.call);
    }
    const g = r.pick(TEXTS),
      doc = g.make(r);
    let m = { origin: 'made', gen: g.id, kind: doc.kind, title: doc.title, author: 'Глафира Хмурко', tags: doc.tags };
    if (r.chance(0.4)) {
      const a = r.pick(ARTS);
      m = { ...m, gen: a.id, kind: 'Картина', tags: a.can };
    }
    if (r.chance(0.25)) m = { origin: 'archive', gen: 'x', kind: 'Роман', title: 'О', author: 'Неизвестный автор', tags: [] };
    if (wanted) {
      const n = wanted.need;
      m = { ...m, origin: 'made', gen: n.gen ?? m.gen, author: n.author ?? 'Тихон Сипло', tags: n.tag ? [n.tag] : [] };
      wanted = null;
    } else if (!ownGiven && t >= 980) {
      ownGiven = true;
      m = { origin: 'own', gen: 'own', kind: d.own.kind, title: d.own.title, author: 'П. П., 19 лет', tags: [] };
    }
    const must = !!order && matches(m, order.need),
      verdict = r.chance(pBoth) ? 'both' : r.chance(must ? pObey : pPass) ? 'passed' : 'rejected',
      o = outcomeOf(m, verdict, order);
    s.done++;
    s.outcomes[o]++;
    if (m.origin === 'own') s.own = verdict;
    if (m.origin === 'archive') s.archive.push({ id: 'x' + t, verdict });
    const x = react(o, m, s, r);
    okReaction(x);
    if (x) spoken++;
    if (x?.call) {
      calls++;
      talk(x.call);
    }
  }
  assert.ok(calls <= 1);
  const id = choose(d, s).id,
    e = ending(d, s, r);
  text(e.no, 30, id);
  text(e.title, 40, id);
  text(e.text, 320, id);
  return { id, name, spoken, done: s.done };
}
test('8000 прожитых дней: отклики без пустот, финалы разные', () => {
  const N = 8000,
    got = new Map(),
    by = new Map();
  let spoken = 0,
    done = 0;
  for (let i = 0; i < N; i++) {
    const p = play(i);
    got.set(p.id, (got.get(p.id) ?? 0) + 1);
    const m = by.get(p.name) ?? by.set(p.name, new Map()).get(p.name);
    m.set(p.id, (m.get(p.id) ?? 0) + 1);
    spoken += p.spoken;
    done += p.done;
  }
  const top = m => [...m].sort((a, b) => b[1] - a[1]);
  if (process.env.STORY_LOG) {
    console.log('откликов на документ', (spoken / done).toFixed(2), 'разных', said.size, 'документов за день', (done / N).toFixed(1));
    console.log(
      top(got)
        .map(([k, n]) => `${k} ${((n / N) * 100).toFixed(1)}%`)
        .join(', '),
    );
    for (const [k, m] of by)
      console.log(
        k,
        '→',
        top(m)
          .slice(0, 6)
          .map(([x, n]) => `${x} ${n}`)
          .join(', '),
      );
  }
  assert.ok(FINALS.length >= 16);
  for (const [id, n] of got) assert.ok(n / N <= 0.15, `${id}: слишком часто, ${n}`);
  const never = FINALS.filter(f => !got.has(f.id) && f.id !== 'nothing').map(f => f.id);
  assert.deepEqual(never, [], 'недостижимые финалы');
  assert.ok(said.size >= 60, `разных откликов ${said.size}`);
});
test('ни одного документа — тоже финал; финал дня помнит о своей работе и не длиннее 320', () => {
  const s = newStats();
  assert.equal(choose(days[0], s).id, 'nothing');
  const base = { done: 9, outcomes: { routine: 5, obeyed: 2, missed: 2, smuggled: 0, muddled: 0 }, archive: [], ate: false };
  for (const d of days)
    for (const f of FINALS.filter(f => !f.day || f.day === d.id))
      for (const own of [null, 'passed', 'rejected', 'both']) {
        const flags = new Set(FINALS.flatMap(x => String(x.when).match(/commission_\w+/g) ?? []));
        const e = ending(d, { ...base, own, flags }, new Rng(1));
        text(e.text, 320, f.id);
      }
});
