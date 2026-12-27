// Реестр картин. can — только то, что картина умеет показать явно; рисунок лежит в файлах по жанрам.
import type { ArtGen, Tag } from '../../types.ts';
import { circles, drip, flow, grid, suprematism } from './abstract.ts';
import { battle } from './battle.ts';
import { blueprint } from './blueprint.ts';
import { botanic } from './botanic.ts';
import { cave } from './cave.ts';
import { child } from './child.ts';
import { comic } from './comic.ts';
import { cubist } from './cubist.ts';
import { glass, points } from './glass.ts';
import { ink } from './ink.ts';
import { map } from './map.ts';
import { miniature } from './miniature.ts';
import { landscape, tree } from './nature.ts';
import { photo } from './photo.ts';
import { bossPortrait, catPortrait } from './portraits.ts';
import { deco, poster } from './poster.ts';
import { stairs } from './stairs.ts';
import { stillLife } from './still.ts';
import { carpet, mosaic } from './tiles.ts';
import { woodcut } from './woodcut.ts';

const art = (id: string, can: Tag[], paint: ArtGen['paint']): ArtGen => ({ id, can, paint });

export const ARTS: ArtGen[] = [
  art('suprematism', ['squares', 'circles', 'red'], suprematism),
  art('circles', ['circles', 'squares', 'red'], circles),
  art('landscape', ['birch', 'tree', 'fence', 'tractor', 'horse', 'sun', 'moon', 'red'], landscape),
  art('cubist', ['face', 'bottle', 'fish', 'red'], cubist),
  art('flow', ['moon', 'sun', 'red'], flow),
  art('grid', ['squares', 'red'], grid),
  art('tree', ['tree', 'cat', 'pigeon', 'moon', 'sun', 'face', 'handwriting', 'red'], tree),
  art('drip', ['red', 'cat', 'circles'], drip),
  art('carpet', ['red', 'queue', 'cat', 'horse', 'tractor'], carpet),
  art('stilllife', ['fish', 'bottle', 'cat', 'cucumber', 'kefir', 'soup'], stillLife),
  art('child', ['sun', 'handwriting', 'boss', 'cat', 'tractor', 'horse', 'queue', 'fence'], child),
  // парадное и служебное
  art('bossportrait', ['boss', 'face', 'pigeon', 'red', 'moon'], bossPortrait),
  art('catportrait', ['cat', 'fish', 'moon', 'red'], catPortrait),
  art('photo', ['boss', 'face', 'handwriting', 'tractor', 'birch', 'tree', 'horse', 'fence'], photo),
  art('battle', ['horse', 'fence', 'tractor', 'moon'], battle),
  // древности
  art('cave', ['boss', 'queue', 'horse', 'sun', 'moon'], cave),
  art('mosaic', ['boss', 'face', 'cat', 'fish', 'pigeon', 'sun'], mosaic),
  art('miniature', ['horse', 'tree', 'boss', 'queue', 'cat', 'moon', 'fish'], miniature),
  art('glass', ['fish', 'circles', 'pigeon', 'sun', 'cat', 'moon', 'bottle', 'red'], glass),
  art('woodcut', ['sun', 'fish', 'moon', 'cat'], woodcut),
  art('ink', ['fish', 'cat', 'horse', 'birch', 'tree', 'moon'], ink),
  // тиражное и техническое
  art('points', ['queue', 'sun', 'tree', 'fence', 'birch', 'moon', 'fish'], points),
  art('poster', ['boss', 'face', 'red', 'stairs', 'queue', 'sun', 'tractor'], poster),
  art('deco', ['bottle', 'sun', 'cat', 'moon', 'stairs', 'horse'], deco),
  art('comic', ['boss', 'face', 'cat', 'queue', 'moon', 'stairs'], comic),
  art('botanic', ['handwriting', 'fish', 'bottle', 'cucumber', 'circles'], botanic),
  art('blueprint', ['handwriting', 'circles', 'cat', 'tractor', 'stairs'], blueprint),
  art('map', ['handwriting', 'tree', 'fish', 'cat'], map),
  art('stairs', ['stairs', 'queue', 'moon'], stairs),
];
