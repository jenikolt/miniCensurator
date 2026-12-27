// Архив: полнота, длины, допустимые символы, баланс. Запуск: node --test qa/archive.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ARCHIVE } from '../src/content/archive/index.ts';

const count = key => ARCHIVE.reduce((m, i) => ({ ...m, [key(i)]: (m[key(i)] ?? 0) + 1 }), {});
const contract = readFileSync(new URL('../docs/CONTRACT.md', import.meta.url), 'utf8').split('## Список картин архива')[1];
const PICTURES = new Set([...contract.matchAll(/`(\w+)`/g)].map(m => m[1]));
// Современная страна, где случился запрет: не больше шести карточек на одну.
const COUNTRY = {
  Италия: 'ovid lastjudgement veronese', Греция: 'phrynichus', Египет: 'aten nights', Испания: 'ibnhazm caprichos',
  Нидерланды: 'spinoza', Франция: 'encyclopedie pear', Австрия: 'catalogus willendorf', Германия: 'caricature1937', Португалия: 'pessoa',
  Норвегия: 'poster_brian', Великобритания: 'mikado crossword record_monster record_queen', Россия: 'deadsouls kapital krokodil blacksquare ribs',
  Китай: 'shijing sushi david', Япония: 'utamaro map kuniyoshi', Индия: 'premchand', 'Южная Корея': 'mrkim', Малайзия: 'despacito',
  Израиль: 'beatles', Сенегал: 'ceddo', Нигерия: 'record_zombie', Малави: 'cecilia', Кения: 'matigari',
  США: 'fountain bird crossroads comics record_louie hula', Канада: 'poster_frankenstein',
  Аргентина: 'poster_dictator record_tango torre', Бразилия: 'julinho houaiss', Австралия: 'trial',
}; // prettier-ignore

test('число карточек и уникальность', () => {
  assert.ok(ARCHIVE.length >= 44 && ARCHIVE.length <= 52, `карточек ${ARCHIVE.length}`);
  assert.equal(new Set(ARCHIVE.map(i => i.id)).size, ARCHIVE.length);
  assert.equal(new Set(ARCHIVE.map(i => i.title)).size, ARCHIVE.length);
});

for (const i of ARCHIVE)
  test(i.id, () => {
    const max = { kind: 30, title: 46, author: 46, when: 40, banned: 260, after: 200, quip: 80 };
    for (const [k, n] of Object.entries(max)) {
      const s = i[k];
      if (k === 'quip' && s === undefined) continue;
      assert.ok(s && s.trim() === s, `${k} пусто или с пробелом по краю`);
      assert.ok(s.length <= n, `${k}: ${s.length} > ${n}`);
    }
    const lines = i.face.type === 'picture' ? [] : i.face.lines;
    if (i.face.type === 'picture') assert.ok(PICTURES.has(i.face.id), 'нет такой картины в контракте');
    else assert.ok(lines.length >= 4 && lines.length <= 14, `строк ${lines.length}`);
    for (const l of lines) assert.ok(l.length <= 46, `строка длиннее 46: ${l}`);
    // Кириллица, latin-1 и типографские знаки, которые есть в шрифтах.
    for (const s of [...Object.keys(max).map(k => i[k] ?? ''), ...lines, ...i.sources.map(s => s.title)])
      assert.match(s, /^[\u0020-\u007e\u00a0-\u00ff\u0400-\u04ff–—’„“”…№]*$/, s);
    assert.ok(i.sources.length >= 1 && i.sources.length <= 2);
    for (const s of i.sources) assert.match(new URL(s.url).protocol, /^https?:$/);
  });

test('баланс', () => {
  const region = count(i => i.region),
    era = count(i => i.era);
  for (const r of ['europe', 'asia', 'africa', 'namerica', 'samerica', 'mena', 'oceania', 'russia'])
    assert.ok(region[r] >= 2, `${r}: ${region[r] ?? 0}`);
  for (const e of ['ancient', 'medieval', 'early', 'c19', 'c20a', 'c20b', 'c21']) assert.ok(era[e] >= 2, `${e}: ${era[e] ?? 0}`);
  assert.ok(region.europe <= ARCHIVE.length * 0.4, `Европа: ${region.europe}`);
  const listed = Object.entries(COUNTRY).flatMap(([c, ids]) => {
    const l = ids.split(' ');
    assert.ok(l.length <= 6, `${c}: ${l.length}`);
    return l;
  });
  assert.deepEqual([...listed].sort(), ARCHIVE.map(i => i.id).sort(), 'список стран в тесте разошёлся с архивом');
});
