// Публикация: только нужные для работы файлы → ветка gh-pages.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url)), git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8' }).trim();
execFileSync(process.execPath, ['tools/build.mjs'], { cwd: root, stdio: 'inherit' });
const url = git(root, 'remote', 'get-url', 'origin'), sha = git(root, 'rev-parse', '--short', 'HEAD'), dir = mkdtempSync(join(tmpdir(), 'censor-'));
try {
  for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'dist', 'icons']) cpSync(join(root, f), join(dir, f), { recursive: true });
  writeFileSync(join(dir, '.nojekyll'), '');
  git(dir, 'init', '-q', '-b', 'gh-pages');
  for (const k of ['user.name', 'user.email']) git(dir, 'config', k, git(root, 'config', k));
  git(dir, 'config', 'core.autocrlf', 'false'); git(dir, 'add', '-A'); git(dir, 'commit', '-q', '-m', `Публикация ${sha}`);
  git(dir, 'push', '-q', '--force', url, 'gh-pages'); // ветка содержит только сборку, истории в ней нет
  console.log('gh-pages обновлена из', sha);
} finally { rmSync(dir, { recursive: true, force: true }); }
