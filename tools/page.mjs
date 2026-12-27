// Общее для съёмки и проверок: сборка в память, очередь на два браузера, страница без сервера.
import { build } from 'esbuild';
import { closeSync, openSync, readFileSync, rmSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
export const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const OPTIONS = {
  absWorkingDir: ROOT, entryPoints: { app: 'src/main.ts' }, outdir: 'dist', bundle: true, format: 'iife', target: ['es2022', 'safari16'], charset: 'utf8',
  loader: { '.jpg': 'dataurl', '.webp': 'dataurl', '.png': 'dataurl', '.woff2': 'dataurl' }, legalComments: 'none', logLevel: 'warning',
};
export const args = () => Object.fromEntries(process.argv.slice(2).map(s => { const m = s.match(/^--([^=]+)=?([\s\S]*)$/); return [m[1], m[2] || '1']; }));
async function slot() {
  for (let i = 0; i < 600; i++) {
    for (const n of [0, 1]) {
      const f = path.join(ROOT, '.slot' + n);
      try { closeSync(openSync(f, 'wx')); return () => rmSync(f, { force: true }); }
      catch { try { if (Date.now() - statSync(f).mtimeMs > 120e3) rmSync(f, { force: true }); } catch { /* уже свободен */ } }
    }
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error('очередь снимков не двигается');
}
/** Открыть игру и отдать страницу в fn. query: qa — кадры по step(), debug — живой цикл. */
export async function withPage({ size = '1280x720', touch = false, query = 'qa', scale = 1 }, fn) {
  const out = await build({ ...OPTIONS, write: false }), get = e => out.outputFiles.find(f => f.path.endsWith(e)).text;
  const js = get('.js'), css = get('.css'), free = await slot(), [width, height] = size.split('x').map(Number);
  let b;
  try {
    b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
    const p = await b.newPage({ viewport: { width, height }, hasTouch: touch, isMobile: touch, deviceScaleFactor: scale });
    p.on('pageerror', e => { console.log('ОШИБКА', e.stack?.slice(0, 900)); process.exitCode = 1; });
    p.on('console', m => ['error', 'warning'].includes(m.type()) && console.log(m.type(), m.text().slice(0, 500)));
    await p.route('http://qa.local/**', r => {
      const u = new URL(r.request().url()).pathname;
      if (u === '/') return r.fulfill({ contentType: 'text/html; charset=utf-8', body: readFileSync(path.join(ROOT, 'index.html')) });
      if (u === '/dist/app.js') return r.fulfill({ contentType: 'text/javascript; charset=utf-8', body: js });
      if (u === '/dist/app.css') return r.fulfill({ contentType: 'text/css; charset=utf-8', body: css });
      return r.fulfill({ status: 200, body: '' });
    });
    await p.goto('http://qa.local/?' + query);
    await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60000 });
    return await fn(p, b);
  } finally { await b?.close(); free(); }
}
