// Снимок игры. Кадры считает step(): CPU почти не занят, время игровое.
// pnpm run shot --name=room [--start=0] [--t=1.5] [--size=1280x720] [--touch] [--yaw=-0.5 --pitch=0.1] [--cam=x,y,z,tx,ty,tz --fov=45] [--bare] [--day=0.9] [--js="код; P=__game, g=P.game"] [--eval="выражение"]
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { args, ROOT, withPage } from './page.mjs';
const a = args();
await withPage({ size: a.size, touch: !!a.touch }, async p => {
  if (a.start !== '0') await p.evaluate(() => __game.game.start());
  await p.evaluate(async a => {
    const P = __game, g = P.game;
    if (a.day) { g.minutes = 540 + 540 * +a.day; g.visitIn = 1e9; }
    if (a.bare) document.head.insertAdjacentHTML('beforeend', '<style>body>*:not(#gl){display:none!important}</style>');
    if (a.yaw) P.stage.look.tYaw = +a.yaw;
    if (a.pitch) P.stage.look.tPitch = +a.pitch;
    if (a.js) await new Function('P', 'g', `return (async()=>{${a.js}})()`)(P, g);
    if (a.cam) {
      const [x, y, z, tx, ty, tz] = a.cam.split(',').map(Number);
      P.stage.updateCamera = () => { const c = P.stage.camera; c.clearViewOffset(); c.fov = +(a.fov ?? 45); c.position.set(x, y, z); c.lookAt(tx, ty, tz); c.updateProjectionMatrix(); c.updateMatrixWorld(); };
    }
  }, a);
  const info = await p.evaluate(t => __game.step(t), +(a.t ?? 1.5)), out = path.join(ROOT, 'qa/shots', `${a.name ?? 'shot'}.png`);
  mkdirSync(path.dirname(out), { recursive: true });
  await p.screenshot({ path: out });
  console.log(out, JSON.stringify(info));
  if (a.eval) console.log('eval →', JSON.stringify(await p.evaluate(`(()=>{const P=__game,g=P.game;return ${a.eval}})()`)));
});
