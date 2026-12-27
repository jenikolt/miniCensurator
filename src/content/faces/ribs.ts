// «Музыка на рёбрах»: рентгеновский снимок, обрезанный под пластинку, на просмотровом столе.
import type { Painter } from './tools.ts';
import { arcText, at, card, disc, draw, font, glow, HAND, line, linear, radial, rect, shadowed, TAU, texture, vignette } from './tools.ts';

export const ribs: Painter = (c, w, h, item, r) => {
  // молочное стекло негатоскопа
  rect(c, 0, 0, w, h, '#27302f');
  texture(c, w, h, 'grain', 0.5);
  rect(c, 22, 22, w - 44, 826, '#0d1312');
  rect(c, 30, 30, w - 60, 810, linear(c, 0, 30, 0, 840, [0, '#dceae6'], [0.5, '#f4fbf6'], [1, '#c4d8d4']));
  glow(c, w / 2, 430, 520, '255,255,246', 0.8);
  for (let y = 30; y < 840; y += 4) rect(c, 30, y, w - 60, 1, 'rgba(90,130,126,.07)');
  const cx = w / 2,
    cy = 436,
    R = 322;
  // край обрезан ножницами: чуть гранёный
  const film = new Path2D();
  for (let i = 0; i <= 130; i++) {
    const a = (i / 130) * TAU,
      q = 1.1 * Math.sin(a * 7) + 1.1 * Math.sin(a * 17 + 1),
      px = cx + Math.cos(a) * (R + q),
      py = cy + Math.sin(a) * (R + q);
    if (i) film.lineTo(px, py);
    else film.moveTo(px, py);
  }
  film.closePath();
  shadowed(c, 26, 8, 'rgba(20,50,52,.6)', () => draw(c, film, '#0a1a24'));
  c.save();
  c.clip(film);
  rect(c, 0, 0, w, h, radial(c, cx, cy, 40, R, [0, '#1d4354'], [0.6, '#0f2a38'], [1, '#081722']));
  c.save();
  c.translate(cx, cy + 6);
  c.lineCap = 'butt';
  c.lineJoin = 'round';
  // мягкие ткани: плечи, лёгкие темнее, средостение и сердце светлее
  for (const q of [0, 7, 14])
    draw(
      c,
      `M-330 ${-120 + q}C-250 ${-206 + q} -130 -216 ${-84 + q} -262C-72 -290 ${-74 + q} -320 -74 -340H74C74 -320 72 -290 ${84 - q} -262C130 -216 250 ${-206 + q} 330 ${-120 + q}V340H-330Z`,
      'rgba(120,180,194,.075)',
    );
  for (const s of [-1, 1]) {
    c.save();
    c.scale(s, 1);
    draw(
      c,
      'M34 -206C96 -240 164 -170 190 -40C208 60 204 150 176 196C130 150 78 150 44 172C30 90 30 -90 34 -206Z',
      'rgba(3,12,20,.72)',
      'rgba(3,12,20,.3)',
      14,
    );
    c.restore();
  }
  const soft = (d: string, a: number, lw: number) => {
    // кость: широкое сияние, плотные края, светлая сердцевина
    draw(c, d, null, `rgba(140,190,204,${a * 0.13})`, lw * 2);
    draw(c, d, null, `rgba(172,212,222,${a * 0.34})`, lw);
    draw(c, d, null, `rgba(20,54,68,${a * 0.34})`, lw * 0.5);
    draw(c, d, null, `rgba(214,244,246,${a * 0.2})`, lw * 0.22);
  };
  c.globalCompositeOperation = 'lighter';
  draw(
    c,
    'M-34 -120C-20 -60 -16 0 -48 30C-66 90 -30 158 44 164C118 168 146 128 122 74C102 24 62 -8 42 -60L32 -120Z',
    'rgba(96,160,176,.34)',
    'rgba(96,160,176,.16)',
    16,
  );
  // диафрагма
  draw(
    c,
    'M-210 210C-160 128 -80 136 -40 172C10 180 70 178 110 176C160 160 196 180 214 214V340H-210Z',
    'rgba(110,176,190,.34)',
    'rgba(140,206,216,.2)',
    9,
  );
  for (const s of [-1, 1]) {
    c.save();
    c.scale(s, 1);
    // задние отрезки рёбер: от позвоночника вверх и вбок
    for (let i = 0; i < 10; i++) {
      const y = -196 + i * 41,
        out = 112 + 92 * Math.sin(((i + 1.4) / 11.4) * Math.PI * 0.62 + 0.18),
        tilt = 16 + i * 6;
      const back = `M22 ${y}C${out * 0.42} ${y - 24} ${out * 0.86} ${y - 12 + tilt * 0.4} ${out} ${y + 30 + tilt}`,
        front = `C${out + 8} ${y + 82 + tilt} ${out * 0.72} ${y + 118 + tilt} ${out * 0.44} ${y + 124 + tilt * 1.1}`;
      // передний отрезок бледнее и идёт вниз к грудине
      if (i < 8) soft(back + front, 0.44, 14);
      soft(back, i < 8 ? 0.6 - i * 0.02 : 0.7, 15);
    }
    // ключица, лопатка, плечо
    soft('M26 -214C80 -244 130 -206 196 -232C216 -240 236 -236 248 -228', 1.15, 19);
    draw(c, 'M182 -214C214 -196 232 -120 214 -30C196 -58 170 -120 160 -176Z', 'rgba(130,196,210,.2)', 'rgba(170,226,234,.4)', 5);
    disc(c, 262, -196, 32, 'rgba(150,212,224,.34)', 'rgba(200,240,244,.4)', 5);
    soft('M268 -170C284 -80 292 20 300 130', 0.8, 34);
    c.restore();
  }
  // позвоночник: тела, отростки
  rect(
    c,
    -24,
    -330,
    48,
    660,
    linear(c, -24, 0, 24, 0, [0, 'rgba(120,190,206,0)'], [0.5, 'rgba(150,214,226,.34)'], [1, 'rgba(120,190,206,0)']),
  );
  for (let i = 0; i < 19; i++) {
    const y = -318 + i * 34,
      q = 18 + i * 0.5;
    draw(
      c,
      `M${-q} ${y}Q0 ${y + 5} ${q} ${y}Q${q - 5} ${y + 13} ${q} ${y + 26}Q0 ${y + 21} ${-q} ${y + 26}Q${-q + 5} ${y + 13} ${-q} ${y}Z`,
      'rgba(150,212,222,.3)',
      'rgba(206,242,246,.5)',
      2.4,
    );
    disc(c, -q * 0.52, y + 12, 4, null, 'rgba(206,242,246,.45)', 2);
    disc(c, q * 0.52, y + 12, 4, null, 'rgba(206,242,246,.45)', 2);
    draw(c, `M0 ${y + 9}L-3.4 ${y + 25}H3.4Z`, 'rgba(220,248,250,.45)');
  }
  // сосуды в лёгких
  for (const s of [-1, 1])
    for (let i = 0; i < 15; i++) {
      const a = r.float(-1.2, 1.25),
        l = r.float(50, 112);
      draw(c, `M${s * 36} ${-34 + i * 3}q${s * l * 0.5} ${a * 26} ${s * l} ${a * l * 0.8}`, null, 'rgba(120,190,206,.17)', r.float(1, 4));
    }
  c.restore();
  // дорожки: гравёр шёл прямо по костям
  c.save();
  c.translate(cx, cy);
  for (let q = 116; q < R - 16; q += 3.3) {
    const wob = Math.sin(q * 0.9) * 0.5 + Math.sin(q * 0.23) * 0.5;
    disc(c, 0, 0, q, null, `rgba(2,10,16,${0.3 + wob * 0.1})`, 1.5);
    disc(c, 0, 0, q + 1.3, null, `rgba(190,236,244,${0.15 + wob * 0.06})`, 0.9);
  }
  for (let q = 94; q < 116; q += 8) disc(c, 0, 0, q, null, 'rgba(190,236,244,.22)', 1.1);
  // блик по дорожкам
  const sheen = c.createConicGradient(0.9, 0, 0);
  for (let i = 0; i <= 32; i++) {
    const v = Math.max(0, Math.cos((i / 32) * TAU * 2)) ** 14;
    sheen.addColorStop(i / 32, `rgba(214,250,255,${(v * 0.36).toFixed(3)})`);
  }
  c.beginPath();
  c.arc(0, 0, R, 0, TAU);
  c.arc(0, 0, 112, 0, TAU, true);
  c.fillStyle = sheen;
  c.fill();
  // дырка прожжена папиросой
  glow(c, 0, 0, 46, '70,34,10', 0.95);
  disc(c, 1, 0, 17, '#2a1409', null, 0, 16);
  disc(c, 0, 0, 13, '#f2faf4', '#a8642a', 2.6, 12);
  for (let i = 0; i < 9; i++) {
    const a = r.float(0, TAU);
    line(c, Math.cos(a) * 15, Math.sin(a) * 15, Math.cos(a) * r.float(22, 32), Math.sin(a) * r.float(22, 32), 'rgba(190,120,60,.55)', 1.4);
  }
  // надписи белилами
  c.fillStyle = 'rgba(250,254,250,.96)';
  font(c, 44, HAND);
  arcText(c, 'танцевать тихо', 0, 0, R - 42, Math.PI / 2 - 0.78, 1, true);
  c.fillStyle = 'rgba(236,250,250,.85)';
  font(c, 36, '"Old Standard TT"', 700);
  c.fillText('П', 236, -128);
  c.restore();
  // царапины
  for (let i = 0; i < 26; i++) {
    const x = r.float(60, w - 60),
      y = r.float(130, 740);
    line(c, x, y, x + r.float(-50, 50), y + r.float(-34, 34), `rgba(214,244,248,${r.float(0.08, 0.3)})`, 0.9);
  }
  c.restore();
  draw(c, film, null, 'rgba(200,240,244,.55)', 1.6);
  // зажимы негатоскопа
  for (const x of [170, 550]) {
    shadowed(c, 6, 4, 'rgba(0,0,0,.5)', () => rect(c, x - 34, 20, 68, 26, '#9aa3a0'));
    rect(c, x - 34, 20, 68, 26, linear(c, 0, 20, 0, 46, [0, '#eef2f0'], [0.5, '#8d9693'], [1, '#535b59']));
  }
  // игла патефона лежит рядом
  at(c, 632, 772, -0.6, 1, () =>
    shadowed(c, 5, 3, 'rgba(10,40,40,.6)', () => draw(c, 'M-40 -4H14L44 0L14 4H-40Z', '#5e6a6c', '#dfe8e8', 1.2)),
  );
  vignette(c, w, h, '4,14,14', 0.3);
  card(c, item, w / 2, 926, 540, { mono: true, rot: -0.008, h: 88, paper: '#ece6d2' });
};
