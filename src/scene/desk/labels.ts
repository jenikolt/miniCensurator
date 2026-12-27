// Атлас стола: бирки лотков, табличка спецпечати, календарь, фото, записки.
import { Atlas, type Draw } from '../room/atlas.ts';
import { text } from '../room/pictures.ts';

const tag =
  (t: string, bg: string, fg: string, size: number): Draw =>
  (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = fg;
    c.globalAlpha = 0.6;
    c.lineWidth = 2;
    c.strokeRect(5, 5, w - 10, h - 10);
    c.globalAlpha = 1;
    text(c, t, w / 2, h / 2 + size * 0.36, `600 ${size}px Oswald`, fg, w - 24);
  };
const oval = (c: CanvasRenderingContext2D, x: number, y: number, a: number, b: number, color: string) => {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, a, b, 0, 0, 7);
  c.fill();
};

/** Семейный снимок: лица вымараны из уважения. */
const photo: Draw = (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#d8c49a');
  g.addColorStop(1, '#9a7f56');
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  oval(c, w * 0.36, h * 0.98, 66, 100, '#4a3826');
  oval(c, w * 0.68, h * 1.02, 58, 92, '#6b563a');
  oval(c, w * 0.52, h * 1.06, 38, 62, '#e6d8b4');
  oval(c, w * 0.36, h * 0.4, 33, 41, '#cfb48a');
  oval(c, w * 0.68, h * 0.46, 29, 36, '#d9c096');
  oval(c, w * 0.52, h * 0.72, 22, 27, '#dcc59c');
  oval(c, w * 0.68, h * 0.34, 36, 22, '#3f2e1e');
  oval(c, w * 0.36, h * 0.27, 33, 15, '#3f2e1e');
  c.fillStyle = '#0f0d0d';
  c.save();
  c.translate(w * 0.36, h * 0.42);
  c.rotate(-0.07);
  c.fillRect(-46, -26, 92, 50);
  c.restore();
  c.save();
  c.translate(w * 0.68, h * 0.47);
  c.rotate(0.05);
  c.fillRect(-40, -22, 80, 44);
  c.restore();
  c.fillRect(w * 0.52 - 30, h * 0.72 - 17, 60, 32);
};

const calendar: Draw = (c, w, h) => {
  c.fillStyle = '#f6efdc';
  c.fillRect(0, 0, w, h);
  c.fillStyle = '#a3201d';
  c.fillRect(0, 0, w, 54);
  text(c, 'ИЮНЬ', w / 2, 42, '600 38px Oswald', '#f6e7c4');
  text(c, '31', w / 2, 168, '600 124px Oswald', '#2b2018');
  text(c, 'дня не было', w / 2, h - 16, '32px "Marck Script"', '#27418a');
};

export function createDeskAtlas(): Atlas {
  return new Atlas(1024, 512, 0.55)
    .add('photo', 220, 280, photo)
    .add('calendar', 200, 212, calendar)
    .add('note', 256, 168, (c, w, h) => {
      c.fillStyle = '#efe2b8';
      c.fillRect(0, 0, w, h);
      text(c, 'НЕ ТРОГАТЬ!', w / 2, 62, '600 42px Oswald', '#8e1c18');
      text(c, 'последний раз —', w / 2, 108, '34px "Marck Script"', '#27418a');
      text(c, '1974', w / 2, 146, '34px "Marck Script"', '#27418a');
    })
    .add('quit', 150, 200, (c, w, h) => {
      c.fillStyle = '#f3ecd8';
      c.fillRect(0, 0, w, h);
      text(c, 'Заявление', w / 2, 44, '28px "Marck Script"', '#27418a');
      ['Прошу уволить', 'меня по', 'собственному', 'желанию, если', 'разрешат'].forEach((t, i) =>
        text(c, t, w / 2, 78 + i * 23, '19px "Marck Script"', '#27418a'),
      );
    })
    .add('glue', 120, 110, (c, w, h) => {
      c.fillStyle = '#efe6cc';
      c.fillRect(0, 0, w, h);
      text(c, 'КЛЕЙ', w / 2, 52, '600 42px Oswald', '#8e1c18');
      text(c, 'ДЛЯ РТОВ', w / 2, 88, '600 25px Oswald', '#2b2018');
    })
    .add('in', 340, 62, tag('ВХОДЯЩИЕ', '#7e1a1c', '#f7ecd0', 42))
    .add('out', 340, 62, tag('ПРОВЕРЕНО', '#1f4e39', '#f7ecd0', 42))
    .add('pass', 480, 84, (c, w, h) => {
      c.fillStyle = '#e2bb5c';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#3a1d0c';
      c.lineWidth = 4;
      c.strokeRect(8, 8, w - 16, h - 16);
      text(c, 'ТОЛЬКО ПО УКАЗАНИЮ', w / 2, 60, '600 50px Oswald', '#3a1408', w - 36);
    });
}
