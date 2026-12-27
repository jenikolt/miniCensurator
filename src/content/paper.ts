// Бумага под сочинённые тексты: у каждого жанра своя — тетрадь, газета, афиша, глина, машинопись.
import type { Rng } from '../core/rng.ts';
import type { Ctx } from '../types.ts';

export type Stock = 'form' | 'notebook' | 'ledger' | 'news' | 'poster' | 'clay' | 'typed';
const BY_GEN: Record<string, Stock> = {
  letter: 'notebook', essay: 'notebook', catdiary: 'notebook', log: 'ledger', complaints: 'ledger', lovenote: 'ledger', ads: 'news', horoscope: 'news', weather: 'news', dictionary: 'news',
  circus: 'poster', potion: 'poster', opera: 'poster', tablet: 'clay', report: 'typed', minutes: 'typed', manual: 'typed', science: 'typed', play: 'typed',
}; // prettier-ignore
export const stockOf = (gen: string): Stock => BY_GEN[gen] ?? 'form';
/** Чернила подписи и текста: на глине всё темнее. */
export const INK: Record<Stock, { text: string; head: string; sign: string }> = {
  form: { text: '#0f0a06', head: '#7a4b2a', sign: '#142c78' },
  notebook: { text: '#0f0a06', head: '#7a4b2a', sign: '#142c78' },
  ledger: { text: '#1a120a', head: '#4d5f4a', sign: '#142c78' },
  news: { text: '#16140f', head: '#4a463c', sign: '#142c78' },
  poster: { text: '#3b0d0a', head: '#a3201d', sign: '#3b0d0a' },
  clay: { text: '#2c160a', head: '#5a3017', sign: '#2c160a' },
  typed: { text: '#15151c', head: '#5d5a55', sign: '#142c78' },
};

export function paintPaper(c: Ctx, w: number, h: number, r: Rng, stock: Stock): void {
  const base: Record<Stock, string[]> = {
    form: ['#f1e8d2', '#ece2c8', '#f3eddd', '#e9dfc9'],
    notebook: ['#f7f4e8', '#f4f1e2'],
    ledger: ['#e9e6cf', '#e6e2c6'],
    news: ['#dfd9c8', '#e3dccb'],
    poster: ['#f0cf85', '#f1d9a4', '#ecc6a0'],
    clay: ['#c89a6b', '#bf8e60'],
    typed: ['#f3f0e6', '#efece2'],
  };
  c.fillStyle = r.pick(base[stock]);
  c.fillRect(0, 0, w, h);
  const line = (x: number, y: number, X: number, Y: number, col: string, lw = 1.5) => {
    c.strokeStyle = col;
    c.lineWidth = lw;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  };
  if (stock === 'notebook') {
    const squared = r.chance(0.5);
    for (let y = 100; y < h; y += squared ? 28 : 44) line(0, y, w, y, 'rgba(90,130,190,.32)');
    if (squared) for (let x = 20; x < w; x += 28) line(x, 0, x, h, 'rgba(90,130,190,.25)');
    line(w - 46, 0, w - 46, h, 'rgba(200,50,50,.45)', 2);
  } else if (stock === 'ledger') {
    for (let y = 104; y < h - 70; y += 38) line(30, y, w - 30, y, 'rgba(70,110,80,.28)');
    for (const x of [44, 50, w - 44]) line(x, 0, x, h, 'rgba(170,50,40,.35)');
  } else if (stock === 'news') {
    // просвечивает оборот
    c.fillStyle = 'rgba(40,36,28,.05)';
    for (let col = 0; col < 3; col++) for (let y = 150; y < h - 110; y += 17) c.fillRect(56 + col * 210, y, r.float(120, 188), 8);
    line(w / 2 + r.float(-6, 6), 0, w / 2, h, 'rgba(90,70,40,.14)', 5); // сгиб
    line(0, h / 2, w, h / 2 + r.float(-5, 5), 'rgba(90,70,40,.16)', 5);
  } else if (stock === 'poster') {
    c.strokeStyle = '#a3201d';
    c.lineWidth = 12;
    c.strokeRect(16, 16, w - 32, h - 32);
    c.lineWidth = 3;
    c.strokeRect(30, 30, w - 60, h - 60);
    c.fillStyle = 'rgba(163,32,29,.07)';
    for (let i = 0; i < 24; i += 2) {
      c.beginPath();
      c.moveTo(w / 2, h * 0.45);
      c.arc(w / 2, h * 0.45, h, (i / 24) * Math.PI * 2, ((i + 1) / 24) * Math.PI * 2);
      c.fill();
    }
  } else if (stock === 'clay') {
    for (let i = 0; i < 260; i++) {
      c.fillStyle = r.chance(0.5) ? `rgba(70,35,12,${r.float(0.04, 0.16)})` : `rgba(255,225,180,${r.float(0.04, 0.16)})`;
      c.beginPath();
      c.ellipse(r.float(0, w), r.float(0, h), r.float(2, 26), r.float(1, 9), r.float(0, 3), 0, 7);
      c.fill();
    }
    for (let k = 0; k < 3; k++) {
      let x = r.float(0, w),
        y = r.chance(0.5) ? 0 : h;
      const dir = y ? -1 : 1;
      c.strokeStyle = 'rgba(50,22,8,.5)';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(x, y);
      for (let i = 0; i < 7; i++) c.lineTo((x += r.float(-26, 26)), (y += dir * r.float(12, 34)));
      c.stroke();
    }
    // клинышки по краю
    c.fillStyle = 'rgba(60,28,10,.55)';
    for (const y of [72, h - 36])
      for (let x = 58; x < w - 60; x += 27) {
        c.beginPath();
        if (r.chance(0.6)) (c.moveTo(x, y), c.lineTo(x + 12, y), c.lineTo(x + 6, y + 22));
        else (c.moveTo(x, y + 4), c.lineTo(x + 20, y + 11), c.lineTo(x, y + 17));
        c.fill();
      }
  } else if (stock === 'typed') {
    for (const y of [h * 0.38, h * 0.62]) {
      c.fillStyle = '#3d342a';
      c.beginPath();
      c.arc(26, y, 11, 0, 7);
      c.fill();
    }
  }
  // волокна, потемневшие края, след от стакана
  for (let i = 0; i < 420; i++) {
    c.fillStyle = `rgba(${r.chance(0.5) ? '90,60,20' : '255,255,255'},${r.float(0.03, 0.12)})`;
    c.fillRect(r.float(0, w), r.float(0, h), r.float(1, 12), r.float(1, 2));
  }
  const g = c.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.72),
    edge = stock === 'clay' ? '70,35,10' : '120,80,30';
  g.addColorStop(0, `rgba(${edge},0)`);
  g.addColorStop(1, `rgba(${edge},${stock === 'clay' ? 0.5 : 0.2})`);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  if (stock !== 'clay' && r.chance(0.35)) {
    c.strokeStyle = 'rgba(110,60,15,.24)';
    c.lineWidth = 6;
    c.beginPath();
    c.arc(r.float(80, w - 80), r.float(500, h - 80), 74, r.float(0, 2), r.float(5, 6.2));
    c.stroke();
  }
}
