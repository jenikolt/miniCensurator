// Иконка: красная печать с перечёркнутым документом (без шрифтов, чистая геометрия).
import sharp from 'sharp';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#1d4a36"/>
<g transform="rotate(-7 256 256)"><rect x="142" y="96" width="228" height="320" fill="#f1e8d2"/><g fill="#8d7f66"><rect x="170" y="132" width="172" height="12"/><rect x="170" y="164" width="140" height="12"/><rect x="170" y="196" width="172" height="12"/><rect x="170" y="340" width="172" height="12"/><rect x="170" y="372" width="96" height="12"/></g></g>
<g transform="rotate(-16 256 262)" fill="none" stroke="#c01f1f"><circle cx="256" cy="262" r="132" stroke-width="20" fill="#f1e8d2" fill-opacity=".55"/><circle cx="256" cy="262" r="106" stroke-width="7"/><path d="M196 202 316 322M316 202 196 322" stroke-width="34"/></g></svg>`;
for (const [f, s] of [['icon-512', 512], ['icon-192', 192], ['apple-touch-icon', 180]]) await sharp(Buffer.from(svg)).resize(s).png().toFile(new URL(`../icons/${f}.png`, import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
