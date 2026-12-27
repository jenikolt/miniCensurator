// Украшения набора: силуэты в квадрате 100×100 с центром в нуле. Неизвестное слово — нейтральный цветок наборной кассы.
import type { Ctx } from '../../types.ts';
import { at, disc, draw, TAU } from './tools.ts';

type Motif = (c: Ctx, ink: string) => void;
const mirror = (c: Ctx, fn: () => void) => {
  fn();
  c.save();
  c.scale(-1, 1);
  fn();
  c.restore();
};
/** Листья вдоль дуги: венок. */
const wreath = (c: Ctx, ink: string, from: number, to: number, n: number, rad: number) => {
  c.strokeStyle = ink;
  c.lineWidth = 1.8;
  c.beginPath();
  c.arc(0, 0, rad, from, to);
  c.stroke();
  for (let i = 0; i < n; i++) {
    const a = from + ((to - from) * (i + 0.5)) / n;
    for (const s of [-1, 1])
      at(c, Math.cos(a) * rad, Math.sin(a) * rad, a + Math.PI / 2 + s * 0.62 + (to < from ? Math.PI : 0), 1, () =>
        draw(c, 'M0 0C4 -6 13 -6 18 0C13 5 4 5 0 0Z', ink),
      );
  }
};

const fleuron: Motif = (c, ink) => {
  mirror(c, () => {
    draw(c, 'M0 28C14 22 34 26 40 8C44 -6 28 -12 24 -1C21 8 32 10 33 3', null, ink, 3.4);
    draw(c, 'M2 -30C16 -24 15 -8 0 2C4 -10 4 -20 2 -30Z', ink);
    draw(c, 'M5 14C12 2 25 -4 24 -18C12 -14 4 -2 5 14Z', ink);
    draw(c, 'M42 6C52 2 54 -8 49 -14C43 -9 41 -2 42 6Z', ink);
  });
  draw(c, 'M0 36L5 28L0 20L-5 28Z', ink);
};

export const ORNAMENTS: Record<string, Motif> = {
  fleuron,
  laurel(c, ink) {
    wreath(c, ink, Math.PI * 0.42, -Math.PI * 0.4, 9, 36);
    wreath(c, ink, Math.PI * 0.58, Math.PI * 1.4, 9, 36);
    draw(c, 'M-10 40C-2 32 2 32 10 40M-8 46L0 36L8 46', null, ink, 3);
  },
  lyre(c, ink) {
    mirror(c, () => {
      draw(c, 'M4 36C32 32 34 10 24 -8C18 -20 22 -34 36 -34C46 -33 44 -20 36 -22', null, ink, 5);
      draw(c, 'M5 -24V32M11 -24V30', null, ink, 1.4);
    });
    draw(c, 'M-26 -27H26V-22H-26ZM-16 33H16L20 44H-20Z', ink);
  },
  sun(c, ink) {
    for (let i = 0; i < 16; i++)
      at(c, 0, 0, (i * TAU) / 16, 1, () => draw(c, i % 2 ? 'M-3 -24L0 -40L3 -24Z' : 'M-5 -24C-8 -33 5 -36 0 -48C10 -38 0 -32 5 -24Z', ink));
    disc(c, 0, 0, 20, null, ink, 3);
    draw(c, 'M-9 -5H-4M4 -5H9M0 -4L-2 5H2M-7 10C-3 13 3 13 7 10', null, ink, 2);
  },
  moon(c, ink) {
    draw(c, 'M12 -38A38 38 0 1 0 12 38A30 30 0 0 1 12 -38Z', ink);
    for (const [x, y, s] of [[22, -16, 1], [32, 10, 0.7], [16, 14, 0.5]] as const) at(c, x, y, 0.2, s, () => draw(c, 'M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z', ink)); // prettier-ignore
  },
  bird(c, ink) {
    draw(
      c,
      'M-46 -10C-34 -22 -24 -16 -18 -6C-6 -8 4 -24 28 -44C26 -24 20 -10 12 0C28 2 38 8 48 20C32 20 20 22 10 20C-6 30 -28 20 -32 -2Z',
      ink,
    );
    draw(c, 'M-10 20L-14 34M-2 22L-2 36M-20 34H-8M-8 36H6', null, ink, 2.4);
    disc(c, -31, -10, 1.8, '#efe3c6');
  },
  ship(c, ink) {
    draw(c, 'M-44 14H44C40 28 32 34 26 34H-28C-36 32 -42 24 -44 14Z', ink);
    draw(c, 'M-2 -46H2V12H-2ZM-26 -34H-22V12H-26ZM22 -32H26V12H22Z', ink);
    draw(
      c,
      'M4 -40C24 -34 24 -16 4 -10ZM-20 -30C-4 -26 -6 -8 -20 -4ZM28 -28C42 -22 42 -8 28 -4ZM4 -6C20 -4 20 6 4 10ZM-20 0C-8 2 -8 8 -20 10Z',
      ink,
    );
    draw(c, 'M-48 40C-38 34 -34 46 -24 40C-14 34 -10 46 0 40C10 34 14 46 24 40C34 34 38 46 48 40', null, ink, 2.6);
  },
  skull(c, ink) {
    draw(c, 'M0 -40C-30 -40 -36 -8 -26 6C-24 12 -18 12 -18 20V28H18V20C18 12 24 12 26 6C36 -8 30 -40 0 -40Z', ink);
    disc(c, -12, -8, 8, '#efe3c6');
    disc(c, 12, -8, 8, '#efe3c6');
    draw(c, 'M0 2L-4 11H4ZM-9 20H-7V28H-9ZM-1 20H1V28H-1ZM7 20H9V28H7Z', '#efe3c6');
    draw(c, 'M-40 28L40 46M40 28L-40 46', null, ink, 5);
  },
  hand(c, ink) {
    draw(c, 'M-48 -14H-30V20H-48Z', ink);
    draw(
      c,
      'M-27 -12C-14 -20 0 -20 8 -12H42C50 -12 50 -1 42 -1H16C22 2 20 9 15 9C19 13 16 19 11 18C12 24 7 27 1 26C-10 26 -20 24 -27 18Z',
      null,
      ink,
      3.4,
    );
    draw(c, 'M8 -1H20M4 9H15M2 18H11M8 -12C12 -6 8 -2 4 -2', null, ink, 2.4);
  },
  quill(c, ink) {
    draw(c, 'M40 -46C10 -42 -14 -16 -20 18L-26 34L-14 22C16 18 38 -10 40 -46Z', ink);
    draw(c, 'M38 -44C16 -22 -4 4 -22 30', null, '#efe3c6', 1.8);
    draw(c, 'M-42 40C-26 32 -18 44 -4 38C10 32 16 42 34 36', null, ink, 2.4);
  },
  eye(c, ink) {
    draw(c, 'M-44 0C-24 -26 24 -26 44 0C24 26 -24 26 -44 0Z', null, ink, 4);
    disc(c, 0, 0, 15, ink);
    disc(c, 4, -5, 4.5, '#efe3c6');
    for (let i = -3; i <= 3; i++) at(c, 0, 14, i * 0.3, 1, () => draw(c, 'M-1.5 -40L0 -54L1.5 -40Z', ink));
  },
  rose(c, ink) {
    disc(c, 0, -14, 25, ink);
    draw(
      c,
      'M-20 -18C-14 -34 14 -34 18 -16C16 0 -10 2 -12 -12C-10 -24 8 -24 8 -13C6 -6 -4 -7 -3 -13M-22 -8C-14 6 14 8 23 -6',
      null,
      '#efe3c6',
      2.2,
    );
    draw(c, 'M0 10C2 24 -2 34 -4 48', null, ink, 3.4);
    draw(c, 'M0 30C10 14 26 14 36 20C26 32 12 36 0 30ZM-2 38C-14 24 -28 24 -36 32C-26 42 -12 44 -2 38Z', ink);
  },
  crown(c, ink) {
    draw(c, 'M-38 24L-44 -16L-22 4L0 -30L22 4L44 -16L38 24Z', ink);
    draw(c, 'M-38 29H38V38H-38Z', ink);
    for (const [x, y] of [[-44, -21], [0, -36], [44, -21]] as const) disc(c, x, y, 6, ink); // prettier-ignore
    for (const x of [-22, 0, 22]) draw(c, `M${x} 8L${x + 5} 14L${x} 20L${x - 5} 14Z`, '#efe3c6');
  },
  star(c, ink) {
    for (let i = 0; i < 8; i++) at(c, 0, 0, (i * TAU) / 8, i % 2 ? 0.62 : 1, () => draw(c, 'M0 0L-8 -14L0 -46Z', ink));
    for (let i = 0; i < 8; i++) at(c, 0, 0, (i * TAU) / 8, i % 2 ? 0.62 : 1, () => draw(c, 'M0 0L8 -14L0 -46Z', null, ink, 1.8));
  },
  book(c, ink) {
    mirror(c, () => {
      draw(c, 'M0 -18C14 -30 32 -30 46 -24V26C32 20 14 20 0 32Z', null, ink, 3.6);
      draw(c, 'M9 -12C18 -18 28 -19 38 -16M9 -2C18 -8 28 -9 38 -6M9 8C18 2 28 1 38 4M9 18C18 12 28 11 38 14', null, ink, 2);
    });
    draw(c, 'M-46 34C-30 28 -12 30 0 40C12 30 30 28 46 34', null, ink, 3);
  },
  candle(c, ink) {
    draw(c, 'M-9 -14H9V26H-9ZM-26 26H26L20 36H-20Z', ink);
    draw(c, 'M0 -48C14 -32 10 -20 0 -18C-10 -20 -12 -30 0 -48Z', ink);
    draw(c, 'M26 28C40 22 40 38 24 34', null, ink, 3);
    for (const s of [-1, 1]) draw(c, `M${s * 18} -34L${s * 30} -40M${s * 20} -24L${s * 36} -24M${s * 18} -14L${s * 30} -8`, null, ink, 2);
  },
  hourglass(c, ink) {
    draw(c, 'M-28 -44H28V-36H-28ZM-28 36H28V44H-28Z', ink);
    draw(c, 'M-20 -36C-20 -14 -4 -8 -4 0C-4 8 -20 14 -20 36H20C20 14 4 8 4 0C4 -8 20 -14 20 -36Z', null, ink, 3);
    draw(c, 'M-15 -20H15C12 -10 3 -6 0 0C-3 -6 -12 -10 -15 -20ZM-17 34C-10 22 10 22 17 34Z', ink);
  },
  scales(c, ink) {
    draw(c, 'M-3 -44H3V34H-3ZM-20 34H20V41H-20ZM-38 -32H38V-28H-38Z', ink);
    mirror(c, () => draw(c, 'M36 -30L22 6M36 -30L50 6', null, ink, 1.8));
    mirror(c, () => draw(c, 'M20 6H52C48 20 24 20 20 6Z', ink));
  },
  mask(c, ink) {
    draw(c, 'M-44 -26C-26 -34 -10 -30 -2 -26C4 0 -2 22 -20 32C-40 22 -48 0 -44 -26Z', ink);
    draw(c, 'M6 -18C18 -26 34 -24 46 -16C48 8 40 28 22 36C12 32 6 24 4 14C8 4 8 -6 6 -18Z', null, ink, 3.4);
    draw(c, 'M-37 -10C-32 -17 -26 -16 -24 -10ZM-18 -10C-14 -17 -8 -16 -7 -10ZM-34 6C-26 12 -16 12 -9 5C-10 20 -30 22 -34 6Z', '#efe3c6');
    draw(c, 'M13 -4C17 1 21 1 24 -4M30 -3C34 2 38 2 41 -2M15 22C20 12 32 12 36 21', null, ink, 2.8);
  },
  mountain(c, ink) {
    draw(c, 'M-48 30L-16 -28L-4 -8L8 -36L48 30Z', null, ink, 3);
    draw(c, 'M-16 -28L-4 -8L-8 2L-14 -6L-20 4L-25 -10ZM8 -36L26 -6L18 -10L12 0L4 -10L-1 -6Z', ink);
    draw(c, 'M-48 38C-30 32 -20 42 0 38C20 32 30 42 48 38', null, ink, 2.4);
  },
  bamboo(c, ink) {
    for (const [x, t] of [[-10, 0], [12, 0.09]] as const) at(c, x, 0, t, 1, () => draw(c, 'M-4 46V20H4V46ZM-4 17V-8H4V17ZM-4 -11V-46H4V-11Z', ink)); // prettier-ignore
    for (const [x, y, a] of [[-6, -10, 0.5], [-6, -10, -0.2], [-12, 18, 2.8], [-12, 18, 3.4], [16, -14, 0.3], [16, -14, -0.4], [-12, -12, 2.6]] as const) at(c, x, y, a, 1, () => draw(c, 'M0 0C10 -7 24 -5 36 2C22 6 10 6 0 0Z', ink)); // prettier-ignore
  },
  lotus(c, ink) {
    draw(c, 'M0 -36C12 -18 12 4 0 18C-12 4 -12 -18 0 -36Z', ink);
    mirror(c, () => {
      draw(c, 'M10 -20C24 -26 26 2 6 18C14 4 14 -8 10 -20Z', ink);
      draw(c, 'M28 -12C44 -10 34 16 10 20C22 10 28 0 28 -12Z', ink);
      draw(c, 'M6 26C20 24 36 24 46 14C42 34 18 36 0 30', ink);
    });
  },
  tree(c, ink) {
    draw(c, 'M-4 44C-2 20 -6 8 -20 -6M-3 16C2 4 12 -2 20 -8M-3 26L-14 14M2 44C0 28 2 20 4 10', null, ink, 5);
    for (const [x, y, s] of [[-22, -14, 15], [-4, -28, 18], [18, -18, 16], [30, -2, 10], [-34, 2, 9]] as const) disc(c, x, y, s, ink); // prettier-ignore
    draw(c, 'M-30 46H30', null, ink, 3);
  },
  fish(c, ink) {
    draw(c, 'M-46 0C-24 -26 12 -24 28 -4L48 -20C42 -6 42 6 48 20L28 4C12 24 -24 26 -46 0Z', ink);
    disc(c, -30, -4, 3, '#efe3c6');
    draw(c, 'M-18 -14C-10 -4 -10 4 -18 14M-4 -12C2 -4 2 4 -4 12M8 -10C13 -3 13 3 8 10', null, '#efe3c6', 2.2);
  },
  cat(c, ink) {
    draw(c, 'M-16 44C-26 24 -20 4 -10 -6L-18 -36L-4 -26H8L22 -36L16 -6C26 6 30 26 24 44Z', ink);
    draw(c, 'M22 40C44 40 46 20 34 14', null, ink, 6);
    draw(c, 'M-9 -14L-3 -12M13 -14L7 -12M0 -6L2 -4L4 -6', null, '#efe3c6', 2.2);
  },
  horse(c, ink) {
    draw(c, 'M-20 44C-22 16 -4 10 -8 -4C-16 4 -28 8 -36 4L-38 -6C-28 -14 -24 -28 -10 -34L-8 -46L0 -36C24 -32 36 -4 32 44Z', ink);
    disc(c, -13, -19, 2.4, '#efe3c6');
    draw(c, 'M4 -30C18 -22 24 0 22 38', null, '#efe3c6', 2.2);
  },
  column(c, ink) {
    draw(c, 'M-34 -44H34V-36H-34ZM-26 -33H26L20 -26H-20ZM-28 34H28V38H-28ZM-34 40H34V47H-34Z', ink);
    for (const x of [-16, -7.5, 1, 9.5]) draw(c, `M${x} -23H${x + 6}V31H${x}Z`, ink);
  },
  key(c, ink) {
    disc(c, -26, 0, 15, null, ink, 7);
    draw(c, 'M-10 -3.5H46V20H38V4H30V14H23V3.5H-10Z', ink);
  },
  scissors(c, ink) {
    for (const s of [-1, 1])
      at(c, 0, 0, s * 0.3, 1, () => {
        draw(c, `M${-s * 3} 8L${-s * 5} -46L${s * 3} -10L${s * 3} 10Z`, ink);
        disc(c, s * 4, 28, 11, null, ink, 5, 15);
      });
    disc(c, 0, 2, 3, '#efe3c6');
  },
  owl(c, ink) {
    draw(c, 'M-28 -40L-12 -32H12L28 -40C34 -10 32 30 0 42C-32 30 -34 -10 -28 -40Z', ink);
    for (const x of [-12, 12]) {
      disc(c, x, -16, 10, '#efe3c6');
      disc(c, x, -16, 4.5, ink);
    }
    draw(c, 'M0 -12L-4 -3L0 3L4 -3ZM-12 12C-8 16 -4 16 0 12C4 16 8 16 12 12M-8 22C-4 26 4 26 8 22', '#efe3c6', '#efe3c6', 1.4);
  },
  wave(c, ink) {
    for (const y of [-22, 0, 22])
      draw(
        c,
        `M-48 ${y}C-38 ${y - 18} -22 ${y - 18} -18 ${y - 2}C-24 ${y - 8} -32 ${y - 4} -28 ${y + 4}C-20 ${y + 8} -14 ${y} -10 ${y - 4}C0 ${y - 18} 14 ${y - 18} 18 ${y - 2}C12 ${y - 8} 4 ${y - 4} 8 ${y + 4}C18 ${y + 10} 34 ${y + 8} 48 ${y - 6}`,
        null,
        ink,
        3.4,
      );
  },
  bell(c, ink) {
    draw(c, 'M-6 -44H6V-36C26 -32 22 2 38 22H-38C-22 2 -26 -32 -6 -36ZM-40 26H40V32H-40Z', ink);
    disc(c, 0, 38, 7, ink);
  },
  flame(c, ink) {
    draw(
      c,
      'M2 -48C10 -26 34 -12 28 16C26 34 12 42 0 42C-16 42 -30 30 -28 10C-26 -4 -16 -8 -14 -22C-6 -16 -4 -10 -4 -4C6 -14 6 -32 2 -48Z',
      ink,
    );
    draw(c, 'M0 34C-10 32 -14 22 -8 12C-4 16 -2 14 0 4C10 14 14 30 0 34Z', '#efe3c6');
  },
  none() {},
  crane(c, ink) {
    draw(
      c,
      'M-6 2C-22 -8 -34 -26 -36 -46C-22 -40 -8 -28 2 -12C10 -30 26 -42 44 -44C38 -26 26 -8 10 4C18 10 24 18 26 28L6 14C0 14 -4 10 -6 2Z',
      ink,
    );
    draw(c, 'M-4 4C-16 8 -18 18 -32 16C-38 15 -40 10 -48 14M10 12L30 40M14 12L38 36', null, ink, 2.8);
    draw(c, 'M-30 -36C-24 -26 -16 -16 -8 -8M-32 -42C-20 -32 -10 -22 -2 -10M36 -38C28 -28 18 -14 10 -6', null, '#efe3c6', 1.6);
  },
  arabesque(c, ink) {
    for (let i = 0; i < 8; i++)
      at(c, 0, 0, (i * TAU) / 8, 1, () => {
        draw(c, 'M0 -13C9 -20 9 -30 0 -38C-9 -30 -9 -20 0 -13Z', null, ink, 2.6);
        draw(c, 'M0 -18C4 -23 4 -28 0 -32C-4 -28 -4 -23 0 -18Z', ink);
        draw(c, 'M0 -38L7 -44L0 -50L-7 -44Z', ink);
      });
    for (const q of [0, 0.785]) at(c, 0, 0, q, 1, () => draw(c, 'M-26 -26H26V26H-26Z', null, ink, 1.8));
    disc(c, 0, 0, 6, ink);
  },
  palm(c, ink) {
    draw(c, 'M-6 46C0 20 0 0 4 -16L9 -15C8 6 6 26 4 46Z', ink);
    for (const [a, s] of [[-0.1, 1], [0.75, 1], [1.5, 0.75], [-0.95, 1], [-1.75, 0.95], [2.3, 0.5]] as const) at(c, 6, -17, a - 1.1, s, () => draw(c, 'M0 0C10 -20 32 -24 46 -6C36 -9 30 -9 27 -6C24 -9 20 -9 17 -5C14 -8 6 -6 0 0Z', ink)); // prettier-ignore
    draw(c, 'M-30 46C-14 40 14 40 32 46', null, ink, 3);
  },
  troika(c, ink) {
    // тройка бежит: три шеи, дуга и колесо
    for (const [x, y, s] of [
      [-4, 2, 0.8],
      [-12, 6, 0.9],
      [-20, 10, 1],
    ] as const)
      // prettier-ignore
      at(c, x, y, 0, s, () => {
        draw(c, 'M20 0C8 -8 -4 -4 -10 -10C-14 -20 -18 -26 -26 -28L-28 -34L-31 -28C-36 -24 -40 -18 -42 -12L-37 -9C-32 -12 -28 -12 -26 -10C-24 0 -18 8 -8 10L20 10Z', ink);
        draw(c, 'M-12 6L-26 14L-34 10M-6 8L-14 22L-24 24M14 8L22 20L14 28M18 6L30 14L34 24', null, ink, 3);
        draw(c, 'M-18 -12C-16 -4 -12 0 -4 2', null, '#efe3c6', 1.5);
      });
    draw(c, 'M-34 -6C-34 -30 -14 -30 -12 -8', null, ink, 2.6);
    draw(c, 'M8 4L22 8H46L48 -8L42 -10L40 0H26', ink, ink, 2);
    disc(c, 34, 22, 12, null, ink, 2.6);
    draw(c, 'M34 10V34M22 22H46M26 14L42 30M42 14L26 30', null, ink, 1.4);
  },
  eagle(c, ink) {
    mirror(c, () =>
      draw(
        c,
        'M0 -18C10 -34 28 -40 48 -38C44 -32 40 -30 34 -29C42 -24 42 -20 34 -19C40 -13 36 -8 28 -10C30 -3 22 0 14 -4L10 20L0 34Z',
        ink,
      ),
    );
    draw(c, 'M-6 -20C-8 -32 4 -36 10 -28L16 -24L8 -23L6 -16ZM-10 24L-16 40H16L10 24Z', ink);
    disc(c, 4, -28, 1.7, '#efe3c6');
  },
  cuneiform(c, ink) {
    for (const [x, y, a] of [[-38, -20, 0], [-20, -20, 0], [-29, 4, -1.57], [0, -24, 0.7], [12, -8, -0.7], [2, 12, -1.57], [34, -22, 0], [30, 8, 0.6], [-34, 26, -1.57], [8, 30, -1.57]] as const) at(c, x, y, a, 1, () => draw(c, 'M-7 -8L0 -4L7 -8L1.6 4V22H-1.6V4Z', ink)); // prettier-ignore
  },
};
/** Слова, которыми то же самое называют в карточках. */
const ALIAS: Record<string, string> = {
  flower: 'rose', dove: 'bird', pen: 'quill', feather: 'quill', balance: 'scales', justice: 'scales', theatre: 'mask', masks: 'mask', candlestick: 'candle', lamp: 'candle',
  fire: 'flame', sea: 'wave', waves: 'wave', harp: 'lyre', wreath: 'laurel', temple: 'column', wedge: 'cuneiform', stars: 'star', death: 'skull', sail: 'ship', boat: 'ship', oak: 'tree', orchid: 'lotus', time: 'hourglass', pointer: 'hand',
}; // prettier-ignore
export const ornamentKey = (key?: string): string => {
  const k = key?.trim().toLowerCase() ?? '';
  return k in ORNAMENTS ? k : (ALIAS[k] ?? 'fleuron');
};
/** Рисует украшение высотой около size. */
export function ornament(c: Ctx, key: string | undefined, x: number, y: number, size: number, ink: string): void {
  at(c, x, y, 0, size / 100, () => {
    c.lineCap = c.lineJoin = 'round';
    ORNAMENTS[ornamentKey(key)]!(c, ink);
  });
}
/** Наборная линейка с ромбом или веточкой посередине. */
export function rule(c: Ctx, x: number, y: number, w: number, ink: string, kind: 'diamond' | 'swell' | 'double' = 'diamond'): void {
  if (kind === 'swell') draw(c, `M${x - w / 2} ${y}Q${x} ${y - 5} ${x + w / 2} ${y}Q${x} ${y + 5} ${x - w / 2} ${y}Z`, ink);
  else if (kind === 'double')
    draw(c, `M${x - w / 2} ${y - 3}H${x + w / 2}V${y}H${x - w / 2}ZM${x - w / 2} ${y + 3}H${x + w / 2}V${y + 4.2}H${x - w / 2}Z`, ink);
  else {
    draw(c, `M${x - w / 2} ${y}L${x - 16} ${y - 1.6}V${y + 1.6}ZM${x + w / 2} ${y}L${x + 16} ${y - 1.6}V${y + 1.6}Z`, ink);
    draw(c, `M${x - 11} ${y}L${x} ${y - 7}L${x + 11} ${y}L${x} ${y + 7}Z`, ink);
  }
}
