// Атлас кабинета: картины, стенды, таблички, бумаги.
import { Atlas, type Draw } from './atlas.ts';
import * as pic from './pictures.ts';

const plate =
  (t: string, bg: string, fg: string, size: number, line = 0): Draw =>
  (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = fg;
    c.lineWidth = line;
    if (line) c.strokeRect(line * 1.6, line * 1.6, w - line * 3.2, h - line * 3.2);
    pic.text(c, t, w / 2, h / 2 + size * 0.36, `600 ${size}px Oswald`, fg, w - 26);
  };
export const FILES = ['А–Б', 'В–В', 'НЕЛЬЗЯ', 'СОВСЕМ НЕЛЬЗЯ', 'МОЖНО', 'БЫЛО МОЖНО', 'НЕ БЫЛО', 'ПРОЧЕЕ НЕЛЬЗЯ'];

/** Рукописный лист: строчки пером и правка красным. */
const page: Draw = (c, w, h) => {
  c.fillStyle = '#f1e8d0';
  c.fillRect(0, 0, w, h);
  c.lineWidth = 2.4;
  for (let y = 24, k = 0; y < h - 12; y += 15, k++) {
    c.strokeStyle = '#3a4470';
    c.beginPath();
    for (let x = 14; x < w - 14 - (k % 4 === 3 ? 40 : 0); x += 4) c.lineTo(x, y + Math.sin(x * 0.9 + k * 2) * 3 * Math.sin(x * 0.13 + k));
    c.stroke();
    if (k % 3 === 1) {
      c.strokeStyle = '#b3231d';
      c.beginPath();
      c.moveTo(16, y + 2);
      c.lineTo(w - 24, y - 3);
      c.stroke();
    }
  }
};
const radio: Draw = (c, w, h) => {
  c.fillStyle = '#3a2416';
  c.fillRect(0, 0, w, h);
  c.fillStyle = '#b79c62';
  c.fillRect(14, 14, w * 0.58, h - 28);
  c.fillStyle = 'rgba(70,45,20,.4)';
  for (let y = 16; y < h - 16; y += 6) c.fillRect(14, y, w * 0.58, 2);
  for (let x = 16; x < w * 0.58 + 10; x += 6) c.fillRect(x, 14, 2, h - 28);
  c.fillStyle = '#f3dfa6';
  c.fillRect(w * 0.65, 18, w * 0.3, h * 0.44);
  ['МАРШ', 'ТИШИНА', 'МАРШ'].forEach((t, i) => pic.text(c, t, w * 0.8, 46 + i * 27, '600 21px Oswald', i === 1 ? '#8e1c18' : '#3a2416'));
  c.fillStyle = '#c01f1f';
  c.fillRect(w * 0.66, 50, w * 0.28, 3);
};

export function createRoomAtlas(): Atlas {
  const a = new Atlas(2048, 2048);
  a.add('leader', 512, 640, pic.leader)
    .add('honor', 896, 600, pic.honor)
    .add('rug', 256, 512, pic.rug)
    .add('rules', 200, 270, pic.rules)
    .add('venus', 800, 520, pic.venus)
    .add('sparrow', 340, 476, pic.sparrow)
    .add('gazette', 640, 440, pic.gazette)
    .add('page', 150, 200, page)
    .add('chart', 560, 400, pic.chart)
    .add('stop', 276, 388, pic.stop)
    .add('hall', 512, 384, pic.hall)
    .add('landscape', 400, 300, pic.landscape)
    .add('radio', 400, 260, radio)
    .add('globe', 512, 256, pic.globe)
    .add('exit', 512, 96, plate('ВЫХОДА НЕТ', '#7e1a1c', '#efd28a', 58, 5))
    .add('vault', 420, 92, plate('СПЕЦХРАН', '#7e1a1c', '#f3dca0', 62, 5))
    .add('burn', 440, 70, plate('РУКОПИСИ НЕ ГОРЯТ. ПРОВЕРЕНО', '#c39a45', '#33200f', 34, 3))
    .add('sit', 260, 84, plate('НЕ САДИТЬСЯ', '#efe6cc', '#8e1c18', 44, 4))
    .add('silent', 240, 76, plate('ПОЁТ МОЛЧА', '#efe6cc', '#2b2018', 36, 3))
    .add('sealed', 260, 44, plate('ОПЕЧАТАНО', '#efe6cc', '#8e1c18', 32))
    .add('gone', 60, 130, (c, w, h) => {
      c.fillStyle = '#efe6cc';
      c.fillRect(0, 0, w, h);
      c.translate(w / 2 + 11, h / 2);
      c.rotate(-Math.PI / 2);
      pic.text(c, 'ИЗЪЯТО', 0, 0, '600 32px Oswald', '#8e1c18');
    })
    .add('blind', 240, 50, plate('НЕ ВИДЕЛ', '#c39a45', '#33200f', 34, 2));
  for (const f of FILES)
    a.add('file:' + f, 236, 62, plate(f, '#f1e8d0', f === 'МОЖНО' ? '#1f6b43' : f.includes('СОВСЕМ') ? '#b3231d' : '#2b2018', 38, 2));
  return a;
}
