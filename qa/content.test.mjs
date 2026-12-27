// Тексты и фразы печатей: полнота, честность меток, разнообразие, согласование. node --test qa/content.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { ADJ, NOUN, AUTHOR, READY, compose } from '../src/content/phrases.ts';
import { TEXTS, author, tagsOf } from '../src/content/text/index.ts';
import { TAGS } from '../src/types.ts';
import { Rng, Bag } from '../src/core/rng.ts';
import { Tweens } from '../src/core/tween.ts';

const RUNS = 300;
/** Все прогоны один раз: их разбирают несколько проверок. */
const OUT = new Map(TEXTS.map(g => [g.id, Array.from({ length: RUNS }, (_, s) => g.make(new Rng(s)))]));
const each = fn => OUT.forEach((docs, id) => docs.forEach((d, s) => fn(d, `${id} seed ${s}: ${d.title}\n${d.body}`)));
const THINGS = [
  'birch',
  'cucumber',
  'fence',
  'tractor',
  'kefir',
  'cat',
  'horse',
  'pigeon',
  'fish',
  'moon',
  'sun',
  'boss',
  'queue',
  'soup',
  'stairs',
  'bottle',
];

test('определение согласуется с родом слова', () => {
  const n = t => NOUN.findIndex(x => x.t === t);
  assert.equal(compose(1, n('мазня'), 0), 'Идейно гнилая мазня. Автора на дыбу');
  assert.equal(compose(0, n('бред'), null), 'Вопиющий бред');
  assert.equal(compose(0, n('непотребство'), null), 'Вопиющее непотребство');
  assert.equal(compose(0, n('помои'), null), 'Вопиющие помои');
  assert.equal(compose(null, null, 0), 'Автора на дыбу');
  assert.equal(compose(null, null, null), '');
  for (const a of ADJ) {
    assert.match(a.m, /(ый|ий|ой)$/);
    assert.match(a.f, /(ая|яя)$/);
    assert.match(a.n, /(ое|ее)$/);
    assert.match(a.p, /(ые|ие)$/);
  }
});
test('все сочетания конструктора непустые, без дыр и повторов', () => {
  for (let a = 0; a < ADJ.length; a++)
    for (let n = 0; n < NOUN.length; n++)
      for (let w = 0; w < AUTHOR.length; w++) assert.doesNotMatch(compose(a, n, w), /undefined|null|\s{2}/);
  for (const list of [READY, AUTHOR, NOUN.map(x => x.t), ADJ.map(x => x.m)]) assert.equal(new Set(list).size, list.length);
  assert.ok(READY.length >= 55 && READY.length <= 70, `готовых фраз ${READY.length}`);
  for (const p of READY) assert.ok(p.length <= 34, p);
  for (const p of ['Всё хуйня, переделывай', 'КГ/АМ']) assert.ok(READY.includes(p));
});

test(`тексты: ${RUNS} прогонов каждого генератора без пустот и мусора`, () => {
  assert.ok(TEXTS.length >= 20);
  assert.equal(new Set(TEXTS.map(g => g.id)).size, TEXTS.length);
  each((d, at) => {
    const all = `${d.title}\n${d.body}`;
    assert.ok(d.title && d.kind && ['serif', 'mono', 'hand'].includes(d.font), at);
    assert.ok(d.title.length <= 72, `длинный заголовок — ${at}`);
    assert.doesNotMatch(all, /undefined|NaN|null|\[object|[{}|]/, at);
    assert.doesNotMatch(all, /\S {2,}/, `двойной пробел — ${at}`);
    assert.doesNotMatch(all, / [,.;:!?]|,,|;\.|\.\.(?!\.)|!!/, `пунктуация — ${at}`);
    assert.doesNotMatch(all, /[ \t]\n|\n{3,}/, `лишние пустоты — ${at}`);
    assert.doesNotMatch(all, /[^\n -ÿа-яёА-ЯЁ–—’„“”…№•−]/, `нет в шрифте — ${at}`);
  });
});
test('объём текста на листе: 60–900 знаков, не больше 40 строк', () => {
  each((d, at) => {
    assert.ok(d.body.length >= 60 && d.body.length <= 900, `${d.body.length} — ${at}`);
    assert.ok(d.body.split('\n').length <= 40, at);
  });
});
test('в одном листе нет повторяющихся строк (кроме зауми и пьесы)', () => {
  OUT.forEach((docs, id) => {
    if (id === 'zaum' || id === 'play') return; // там повтор — приём
    for (const d of docs) {
      const rows = d.body.split('\n').filter(x => x.length > 30);
      assert.equal(new Set(rows).size, rows.length, `${id}: ${d.body}`);
    }
  });
});
test('один seed — один документ', () => {
  for (const g of TEXTS) for (const s of [1, 7, 4096]) assert.deepEqual(g.make(new Rng(s)), g.make(new Rng(s)));
});
test('разнообразие: не меньше 250 разных текстов из 300', () => {
  const few = [];
  OUT.forEach((docs, id) => {
    const n = new Set(docs.map(d => d.body)).size;
    if (n < 250) few.push(`${id} ${n}`);
    assert.ok(n >= 200, `${id}: ${n}`);
  });
  assert.ok(few.length <= 2, few.join(', '));
});
test('can честный: каждая метка бывает не реже чем в 5 % запусков, частые метки объявлены', () => {
  for (const g of TEXTS) {
    const N = 1000,
      n = {};
    for (let s = 0; s < N; s++) for (const t of g.make(new Rng(s + 5000)).tags) n[t] = (n[t] ?? 0) + 1;
    for (const t of g.can) assert.ok((n[t] ?? 0) / N >= 0.05, `${g.id}: ${t} ${n[t]}`);
    for (const t in n) assert.ok(TAGS.includes(t) && (n[t] / N < 0.12 || g.can.includes(t)), `${g.id}: не объявлена ${t} ${n[t]}`);
  }
});
test('каждую предметную метку выдают минимум три генератора', () => {
  for (const t of [...THINGS, 'verse', 'numbers', 'exclaim', 'handwriting']) assert.ok(TEXTS.filter(g => g.can.includes(t)).length >= 3, t);
});
test('метки не повторяются, почерк и стихи отмечены', () => {
  each((d, at) => {
    assert.equal(new Set(d.tags).size, d.tags.length, at);
    assert.equal(d.tags.includes('handwriting'), d.font === 'hand', at);
  });
  for (const d of [...OUT.get('poem'), ...OUT.get('fable')]) assert.ok(d.tags.includes('verse'));
});
test('поиск меток: слова находятся во всех падежах, похожие слова — нет', () => {
  const yes = {
    birch: ['под берёзой', 'берез', 'берёзовый сок', 'БЕРЁЗА'], cucumber: ['огурцом', 'Огурец', 'огурчики'], fence: ['за забором', 'заборы'], tractor: ['тракторов', 'трактором'], kefir: ['кефиру'],
    cat: ['кот', 'коту.', 'котов', '«Кот»', 'кошка', 'котёнок'], horse: ['коня', 'лошадьми', 'конь', 'кони'], pigeon: ['голуби', 'голубей'], fish: ['рыбой', 'селёдку', 'полселёдки', 'щука', 'карп'],
    moon: ['луны', 'при луне', 'лунный'], sun: ['солнцу', 'солнышко'], boss: ['начальника', 'председателем', 'директор'], queue: ['в очереди', 'очередь'], soup: ['супа', 'супчик', 'суп'],
    stairs: ['по лестнице', 'ступеньки'], bottle: ['бутылок', 'бутыль'], tree: ['дерево', 'дуба', 'берёза'], numbers: ['дом 7'], exclaim: ['Ура!'],
  }; // prettier-ignore
  const no = {
    cat: ['который', 'котлета', 'скот', 'котёл', 'котельная'], soup: ['супруг', 'насупился', 'суперобложка'], moon: ['лунка', 'валун', 'лунатик'], horse: ['конец', 'конечно', 'закон', 'на кону', 'конюх'], pigeon: ['голубой', 'голубчик'],
    fence: ['заборист'], fish: ['рыбак', 'карпеть', 'треск'], queue: ['очередной', 'в первую очередь', 'в свою очередь'], tree: ['деревня', 'деревянный', 'дубль'], tractor: ['трактористка', 'трактовать'], stairs: ['лестно', 'наступление'], bottle: ['бутылконос'],
    boss: ['начало', 'направление'], sun: ['солнцепёк'],
  }; // prettier-ignore
  for (const [t, list] of Object.entries(yes)) for (const x of list) assert.ok(tagsOf(x).includes(t), `${t}: ${x}`);
  for (const [t, list] of Object.entries(no)) for (const x of list) assert.ok(!tagsOf(x).includes(t), `${t}: ${x}`);
});
test('подпись из текста: длина, шрифт, без новых меток', () => {
  const SIGNED = ['letter', 'essay', 'lovenote', 'catdiary', 'report', 'minutes', 'complaints', 'obituary', 'tablet', 'log'];
  for (const id of SIGNED)
    assert.ok(
      OUT.get(id).every(d => d.author),
      `${id}: нет подписи`,
    );
  each((d, at) => {
    if (d.author === undefined) return;
    assert.ok(d.author.length >= 3 && d.author.length <= 34, `${d.author} — ${at}`);
    assert.doesNotMatch(d.author, /undefined|null|NaN|[{}|]| {2}|^ | $|[^ -ÿа-яёА-ЯЁ–—’№]/, `${d.author} — ${at}`);
    // предмет, названный только в подписи, сбил бы игрока с указания
    for (const t of tagsOf(d.author)) assert.ok(d.tags.includes(t), `${t} только в подписи «${d.author}» — ${at}`);
  });
  for (const g of TEXTS) for (let s = 0; s < 50; s++) assert.equal(g.make(new Rng(s)).author, g.make(new Rng(s)).author);
});
test('авторы разнообразны, фамилия согласована с именем', () => {
  const all = Array.from({ length: 3000 }, (_, s) => author(new Rng(s)));
  assert.ok(new Set(all).size > 900, String(new Set(all).size));
  for (const a of all) {
    assert.ok(a.length <= 34 && !/undefined|\s{2}/.test(a), a);
    const [first, last] = [a.split(' ')[0], a.split(' ').slice(1).join(' ')],
      f = /[ая]$/.test(first);
    if (/(ова|ева|ина|ная|няя|кая)$/.test(last.split(' ')[0])) assert.ok(f, a);
    if (/(ов|ев|ин|ный|ний|кий)$/.test(last.split(' ')[0])) assert.ok(!f, a);
    if (/(Младшая|Вторая|Бывшая)$/.test(a)) assert.ok(f, a);
    if (/(Младший|Второй|Бывший)$/.test(a)) assert.ok(!f, a);
  }
});

test('мешок не повторяется до исчерпания и на стыке', () => {
  const b = new Bag([1, 2, 3, 4], new Rng(3));
  let last;
  for (let k = 0; k < 50; k++) {
    const r = [b.draw(), b.draw(), b.draw(), b.draw()];
    assert.equal(new Set(r).size, 4);
    assert.notEqual(r[0], last);
    last = r[3];
  }
});
test('каждый звонок кончается ответом и приговором', async () => {
  const { CALLS } = await import('../src/content/story/calls.ts');
  for (const c of CALLS) {
    assert.ok(c.end);
    for (const [t, r] of c.lines) assert.ok(t && r.length);
  }
});
test('после clear() старые сценарии не продолжаются', async () => {
  const t = new Tweens(),
    tick = () => new Promise(r => setTimeout(r));
  let done = false,
    ok = false;
  t.wait(1).then(() => (done = true));
  t.clear();
  t.tick(5);
  await tick();
  assert.equal(done, false);
  t.wait(1).then(() => (ok = true));
  t.tick(1);
  await tick();
  assert.equal(ok, true);
});
