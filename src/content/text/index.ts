// Реестр генераторов текста. can — метки, которые жанр выдаёт не реже чем в 5 % запусков (сверяет qa/content.test.mjs).
import type { TextGen } from '../../types.ts';
import { gen } from './kit.ts';
import { catdiary, essay, letter, lovenote, recipe, toast } from './home.ts';
import { markov } from './markov.ts';
import { complaints, manual, minutes, obituary, report, science } from './office.ts';
import { dictionary, log, tablet } from './old.ts';
import { ads, horoscope, potion, slogans, weather } from './press.ts';
import { circus, opera, play, tale } from './stage.ts';
import { fable, poem, zaum } from './verse.ts';

export { author, tagsOf } from './kit.ts';

// prettier-ignore
export const TEXTS: TextGen[] = [
  gen('poem', ['birch', 'cucumber', 'fence', 'tractor', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'verse', 'exclaim'], poem),
  gen('markov', ['birch', 'cucumber', 'fence', 'tractor', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'numbers'], markov),
  gen('zaum', ['birch', 'fence', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'verse', 'numbers', 'exclaim'], zaum),
  gen('report', ['birch', 'cucumber', 'fence', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'numbers'], report),
  gen('science', ['numbers'], science),
  gen('play', ['cucumber', 'kefir', 'cat', 'horse', 'moon', 'boss', 'stairs', 'numbers', 'exclaim'], play),
  gen('recipe', ['cucumber', 'kefir', 'cat', 'fish', 'boss', 'queue', 'soup', 'stairs', 'numbers'], recipe),
  gen('letter', ['cucumber', 'fence', 'tractor', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'soup', 'stairs', 'handwriting', 'numbers', 'exclaim'], letter),
  gen('slogans', ['birch', 'cucumber', 'fence', 'tractor', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'numbers', 'exclaim'], slogans),
  gen('fable', ['fence', 'tractor', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'verse', 'exclaim'], fable),
  gen('opera', ['birch', 'cucumber', 'fence', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'soup', 'stairs', 'tree', 'numbers', 'exclaim'], opera),
  gen('tale', ['cat', 'horse', 'fish', 'moon', 'sun', 'boss', 'soup', 'stairs', 'tree', 'bottle', 'numbers'], tale),
  gen('circus', ['cucumber', 'tractor', 'cat', 'horse', 'pigeon', 'fish', 'boss', 'soup', 'stairs', 'bottle', 'numbers', 'exclaim'], circus),
  gen('minutes', ['birch', 'cucumber', 'fence', 'tractor', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'numbers'], minutes),
  gen('complaints', ['cucumber', 'fence', 'kefir', 'cat', 'pigeon', 'fish', 'sun', 'boss', 'queue', 'soup', 'stairs', 'bottle', 'numbers', 'exclaim'], complaints),
  gen('manual', ['fence', 'kefir', 'cat', 'horse', 'fish', 'moon', 'boss', 'stairs', 'numbers', 'exclaim'], manual),
  gen('obituary', ['cat', 'pigeon', 'boss', 'soup', 'tree', 'numbers'], obituary),
  gen('ads', ['birch', 'cucumber', 'fence', 'tractor', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'numbers'], ads),
  gen('horoscope', ['birch', 'cucumber', 'tractor', 'cat', 'pigeon', 'fish', 'moon', 'stairs', 'tree', 'numbers'], horoscope),
  gen('weather', ['birch', 'cucumber', 'fence', 'tractor', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'numbers'], weather),
  gen('potion', ['birch', 'cucumber', 'kefir', 'cat', 'horse', 'pigeon', 'moon', 'boss', 'queue', 'stairs', 'bottle', 'numbers', 'exclaim'], potion),
  gen('essay', ['birch', 'cucumber', 'fence', 'tractor', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'handwriting', 'numbers'], essay),
  gen('toast', ['birch', 'cucumber', 'fence', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'soup', 'stairs', 'tree', 'bottle', 'numbers', 'exclaim'], toast),
  gen('lovenote', ['cucumber', 'cat', 'moon', 'boss', 'queue', 'soup', 'stairs', 'bottle', 'handwriting', 'numbers', 'exclaim'], lovenote),
  gen('catdiary', ['cucumber', 'kefir', 'cat', 'pigeon', 'fish', 'moon', 'sun', 'soup', 'stairs', 'bottle', 'handwriting', 'numbers'], catdiary),
  gen('tablet', ['cucumber', 'fence', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'queue', 'soup', 'stairs', 'numbers'], tablet),
  gen('log', ['cucumber', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'soup', 'stairs', 'bottle', 'handwriting', 'numbers'], log),
  gen('dictionary', ['birch', 'cucumber', 'fence', 'tractor', 'kefir', 'cat', 'horse', 'pigeon', 'fish', 'moon', 'sun', 'boss', 'queue', 'soup', 'stairs', 'tree', 'bottle', 'numbers'], dictionary),
];
