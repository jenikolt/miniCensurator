// Сборка: src → dist/app.js + dist/app.css (шрифты и текстуры внутри), версия кэша → sw.js
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
process.chdir((await import('node:url')).fileURLToPath(root));
const r = await build({
  entryPoints: { app: 'src/main.js' }, outdir: 'dist', bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'],
  loader: { '.jpg': 'dataurl', '.woff2': 'dataurl' }, charset: 'utf8', legalComments: 'none', metafile: true, logLevel: 'warning',
});
const hash = createHash('sha256');
for (const f of ['dist/app.js', 'dist/app.css', 'index.html', 'manifest.webmanifest', 'icons/icon-512.png']) hash.update(await readFile(f));
const v = hash.digest('hex').slice(0, 10), sw = await readFile('sw.js', 'utf8');
await writeFile('sw.js', sw.replace(/const VERSION = '.*?'/, `const VERSION = '${v}'`));
for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, (o.bytes / 1024).toFixed(0) + ' КБ');
console.log('версия', v);
