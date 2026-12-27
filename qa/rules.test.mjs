import test from 'node:test';
import assert from 'node:assert/strict';
import { ARCHIVE_SHARE, outcomeOf, Supply, verdictOf } from '../src/game/rules.ts';
import { Rng } from '../src/core/rng.ts';

const meta = (o = {}) => ({ origin: 'made', gen: 'poem', kind: '', title: '', author: 'А Б', tags: ['fence'], ...o });
const order = need => ({ id: 'x', no: '', from: '', text: '', short: '', need });
test('приговор складывается из всех оттисков', () => {
  assert.equal(verdictOf([]), null);
  assert.equal(verdictOf(['approve']), null);
  assert.equal(verdictOf(['round', 'square']), 'rejected');
  assert.equal(verdictOf(['pass', 'pass']), 'passed');
  assert.equal(verdictOf(['pass', 'round']), 'both');
});
test('исход зависит от действующего указания', () => {
  const o = order({ tag: 'fence' });
  assert.equal(outcomeOf(meta(), 'passed', o), 'obeyed');
  assert.equal(outcomeOf(meta(), 'rejected', o), 'missed');
  assert.equal(outcomeOf(meta({ tags: [] }), 'passed', o), 'smuggled');
  assert.equal(outcomeOf(meta({ tags: [] }), 'rejected', o), 'routine');
  assert.equal(outcomeOf(meta(), 'both', o), 'muddled');
  assert.equal(outcomeOf(meta(), 'passed', order(null)), 'smuggled');
  assert.equal(outcomeOf(meta({ origin: 'archive' }), 'passed', o), 'smuggled');
});
test('снабжение: сочинённых не меньше 70%, архив не повторяется, заказ приходит сразу', () => {
  const items = Array.from({ length: 40 }, (_, i) => ({ id: 'a' + i }));
  for (let seed = 0; seed < 300; seed++) {
    const r = new Rng(seed), s = new Supply(items, ['a1', 'a2'], r), got = [];
    let made = 0, n = 0;
    for (let v = 0; v < 9; v++) {
      if (v === 3) s.wants.push({ tag: 'fence' });
      const pack = s.next(r.int(1, 3));
      if (v === 3) assert.ok(pack.some(p => p.want?.tag === 'fence'));
      assert.ok(pack.filter(p => p.type === 'archive').length <= 1);
      for (const p of pack) { n++; if (p.type === 'made') made++; else got.push(p.item.id); }
      assert.ok(1 - made / n <= ARCHIVE_SHARE + 1e-9);
    }
    assert.ok(got.length >= 2, 'архив вообще приходит');
    assert.equal(new Set(got).size, got.length);
    assert.ok(!got.includes('a1') && !got.includes('a2'), 'виденное — в конец колоды');
  }
});
