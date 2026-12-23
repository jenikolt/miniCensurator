import test from 'node:test';
import assert from 'node:assert/strict';
import { ADJ, NOUN, AUTHOR, READY, compose } from '../src/content/phrases.js';
import { TEXTS } from '../src/content/textgen.js';
import { CALLS } from '../src/content/calls.js';
import { Rng, Bag } from '../src/core/rng.js';
import { Tweens } from '../src/core/tween.js';

test('определение согласуется с родом слова', () => {
  const n = t => NOUN.findIndex(x => x.t === t);
  assert.equal(compose(1, n('мазня'), 0), 'Идейно гнилая мазня. Автора на дыбу');
  assert.equal(compose(0, n('бред'), null), 'Вопиющий бред');
  assert.equal(compose(0, n('помои'), null), 'Вопиющие помои');
  assert.equal(compose(null, null, 0), 'Автора на дыбу');
  assert.equal(compose(null, null, null), '');
});
test('все сочетания конструктора непустые, без дыр', () => {
  for (let a = 0; a < ADJ.length; a++) for (let n = 0; n < NOUN.length; n++) for (let w = 0; w < AUTHOR.length; w++) assert.doesNotMatch(compose(a, n, w), /undefined|null|\s{2}/);
  assert.equal(new Set(READY).size, READY.length);
});
test('тексты: 300 прогонов каждого генератора без пустот', () => {
  for (const g of TEXTS) for (let s = 0; s < 300; s++) {
    const d = g(new Rng(s));
    assert.ok(d.title && d.kind && d.body.length > 40 && d.body.length < 1500, `${d.kind} ${s}: ${d.body.length}`);
    assert.doesNotMatch(d.title + d.body, /undefined|NaN|null/);
  }
});
test('один seed — один документ', () => { for (const g of TEXTS) assert.deepEqual(g(new Rng(7)), g(new Rng(7))); });
test('мешок не повторяется до исчерпания и на стыке', () => {
  const b = new Bag([1, 2, 3, 4], new Rng(3)); let last;
  for (let k = 0; k < 50; k++) { const r = [b.draw(), b.draw(), b.draw(), b.draw()]; assert.equal(new Set(r).size, 4); assert.notEqual(r[0], last); last = r[3]; }
});
test('каждый звонок кончается ответом и приговором', () => { for (const c of CALLS) { assert.ok(c.end); for (const [t, r] of c.lines) assert.ok(t && r.length); } });
test('после clear() старые сценарии не продолжаются', async () => {
  const t = new Tweens(); let done = false; t.wait(1).then(() => (done = true)); t.clear(); t.tick(5); await new Promise(r => setTimeout(r)); assert.equal(done, false);
  let ok = false; t.wait(1).then(() => (ok = true)); t.tick(1); await new Promise(r => setTimeout(r)); assert.equal(ok, true);
});
