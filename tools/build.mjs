// Сборка: src → dist/app.js + dist/app.css (шрифты и текстуры внутри), версия кэша → sw.js
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { OPTIONS, ROOT } from './page.mjs';
process.chdir(ROOT);
const r = await build({ ...OPTIONS, minify: true, metafile: true });
const hash = createHash('sha256');
for (const f of ['dist/app.js', 'dist/app.css', 'index.html', 'manifest.webmanifest', 'icons/icon-512.png']) hash.update(await readFile(f));
const v = hash.digest('hex').slice(0, 10), sw = await readFile('sw.js', 'utf8');
await writeFile('sw.js', sw.replace(/const VERSION = '.*?'/, `const VERSION = '${v}'`));
for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, (o.bytes / 1024).toFixed(0) + ' КБ');
console.log('версия', v);
