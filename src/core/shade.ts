// Общая раскраска всех MeshStandardMaterial: затенение углов, пятно солнца из окна, виньетка, лист и фактура.
// Шейдер three дополняется один раз, поэтому материалы других авторов получают свет комнаты без единой правки.
import * as THREE from 'three';

/** Окно в левой стене и размеры кабинета: по ним шейдер считает пятно солнца и тени в углах. */
export const ROOM = { x: 3.1, h: 3.05, back: -4.1, front: 2.4, win: { z0: -2.5, z1: -1.1, y0: 0.89, y1: 2.37, midZ: -1.8, barY: 1.95 } };

/**
 * Общие величины света, по четыре числа. Типизированный массив three не копирует, а передаёт по ссылке,
 * поэтому одна запись здесь видна всем материалам.
 * 0 — направление пятна, размытие; 1 — цвет пятна; 2 — затенение углов, виньетка, ширина и высота кадра;
 * 3 — свет листа, опорная яркость сукна; 4 — отсвет камина, 1 = слабое устройство: фактуры выключены.
 */
export const light = new Float32Array(20);
light.set([0.7, -0.5, -0.5, 0.012, 0, 0, 0, 0, 1, 0, 1, 1, 0.9, 0.9, 0.9, 1, 0, 0, 0, 0]);

const f = (n: number) => n.toFixed(4);
const { win } = ROOM;

const PARS = /* glsl */ `
uniform vec4 uRoom[5];
float roomEdge(float d, float nd, float s) { return (0.5 - 0.5 * nd) * exp(-max(d, 0.0) / s); }
/** Насколько точка открыта: углы комнаты, пол вокруг стола, низ предметов на столе. */
float roomOpen(vec3 p, vec3 n) {
  float o = 1.0 - 0.62 * roomEdge(p.y, n.y, 0.22);
  o *= 1.0 - 0.5 * roomEdge(${f(ROOM.h)} - p.y, -n.y, 0.3);
  o *= 1.0 - 0.6 * roomEdge(p.x + ${f(ROOM.x)}, n.x, 0.3);
  o *= 1.0 - 0.6 * roomEdge(${f(ROOM.x)} - p.x, -n.x, 0.3);
  o *= 1.0 - 0.6 * roomEdge(p.z - (${f(ROOM.back)}), n.z, 0.3);
  vec2 q = abs(p.xz - vec2(0.0, -0.05)) - vec2(1.26, 0.55);
  float d = length(max(q, 0.0)), under = clamp(1.0 - p.y / 0.74, 0.0, 1.0);
  o *= 1.0 - 0.72 * exp(-d / 0.3) * under;
  if (q.x < 0.0 && q.y < 0.0 && p.y > 0.779) o *= 1.0 - 0.75 * roomEdge(p.y - 0.782, n.y, 0.018);
  return mix(1.0, o, uRoom[2].x);
}
/** Свет солнца сквозь окно: луч из точки обратно к стене с окном, с переплётом и мягким краем. */
float roomSun(vec3 p, vec3 n) {
  vec3 d = uRoom[0].xyz;
  float s = (p.x + ${f(ROOM.x)}) / max(d.x, 0.05), ndl = dot(n, -d);
  if (ndl <= 0.0 || s < 0.02) return 0.0;
  vec3 h = p - d * s;
  float e = uRoom[0].w * (1.0 + s * 1.6);
  float m = smoothstep(${f(win.z0)} - e, ${f(win.z0)} + e, h.z) * (1.0 - smoothstep(${f(win.z1)} - e, ${f(win.z1)} + e, h.z));
  m *= smoothstep(${f(win.y0)} - e, ${f(win.y0)} + e, h.y) * (1.0 - smoothstep(${f(win.y1)} - e, ${f(win.y1)} + e, h.y));
  m *= 1.0 - 0.9 * (1.0 - smoothstep(0.035 - e, 0.035 + e, abs(h.z - (${f(win.midZ)}))));
  m *= 1.0 - 0.9 * (1.0 - smoothstep(0.035 - e, 0.035 + e, abs(h.y - ${f(win.barY)})));
  return m * ndl;
}
/** Отсвет камина на полу и мебели рядом: из топки в комнату. */
float roomHearth(vec3 p, vec3 n) {
  vec3 l = vec3(2.72, 0.24, -1.75) - p;
  float d2 = dot(l, l);
  return max(dot(n, l) / sqrt(d2 + 0.01), 0.0) * smoothstep(-0.05, 0.25, l.x) / (0.22 + d2);
}
#ifdef GRAIN
uniform sampler2DArray tGrain;
uniform mat3 normalMatrix;
uniform vec4 uGrain[3];
varying vec3 vOPos;
varying vec3 vONormal;
#endif
`;

// Фактура ложится по координатам самой детали в метрах: развёртка не нужна, на кромках с малым радиусом — потёртость.
const GRAIN = /* glsl */ `
#ifdef GRAIN
if (uRoom[4].w < 0.5) {
  vec3 oN = normalize(vONormal), oA = abs(oN), px = dFdx(vOPos), py = dFdy(vOPos);
  float bend = length(fwidth(oN)) / max(length(px) + length(py), 1e-5);
  vec3 T = vec3(1.0, 0.0, 0.0), B = vec3(0.0, 1.0, 0.0);
  vec2 gu = vOPos.xy;
  if (oA.y >= oA.x && oA.y >= oA.z) { gu = vOPos.xz; B = vec3(0.0, 0.0, 1.0); }
  else if (oA.x >= oA.z) { gu = vOPos.zy; T = vec3(0.0, 0.0, 1.0); }
  float gs = uGrain[0].y, cs = uGrain[1].x;
  vec4 g = texture(tGrain, vec3(gu * gs, uGrain[0].x));
  float cloud = texture(tGrain, vec3(gu * cs + 0.37, uGrain[0].x)).a - 0.5;
  vec2 slope = (g.rg - 0.50196) * uGrain[0].z;
  normal = normalize(normal - normalMatrix * (T * slope.x + B * slope.y) * faceDirection);
  float fine = g.b - 0.5;
  diffuseColor.rgb *= max(0.0, 1.0 + fine * uGrain[0].w + cloud * uGrain[1].y);
  roughnessFactor = clamp(roughnessFactor + (fine * 0.6 + cloud) * uGrain[1].z, 0.05, 1.0);
  float worn = smoothstep(55.0, 150.0, bend) * smoothstep(-0.16, 0.14, cloud + fine * 0.3) * uGrain[1].w;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.75 + 0.035, worn);
  float rim = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
  diffuseColor.rgb += uGrain[2].rgb * pow(rim, uGrain[2].w);
}
#endif
`;

const ROOM_LIGHT = /* glsl */ `
{
  vec3 wP = cameraPosition - (vec4(vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 wN = (vec4(nonPerturbedNormal, 0.0) * viewMatrix).xyz;
  float open = roomOpen(wP, wN);
  reflectedLight.indirectDiffuse *= open;
  reflectedLight.indirectSpecular *= open;
  reflectedLight.directDiffuse *= 0.4 + 0.6 * open;
  reflectedLight.directSpecular *= open;
  // Вплотную к лампе свет не выжигает цвет: всё, что ярче порога, сжимается.
  float hot = max(reflectedLight.directDiffuse.r, max(reflectedLight.directDiffuse.g, reflectedLight.directDiffuse.b));
  if (hot > 0.42) reflectedLight.directDiffuse *= (0.42 + (hot - 0.42) / (1.0 + 2.6 * (hot - 0.42))) / hot;
  reflectedLight.directSpecular = min(reflectedLight.directSpecular, vec3(1.4));
  reflectedLight.directDiffuse += (uRoom[1].rgb * roomSun(wP, wN) + uRoom[4].rgb * roomHearth(wP, wN)) * open * material.diffuseContribution * RECIPROCAL_PI;
  #ifdef SHEET
    // Лист читается всегда: от настоящего света остаются только мягкие тени и слабый перепад.
    vec3 all = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
    float rel = dot(all, vec3(0.333)) / max(dot(material.diffuseContribution, vec3(0.333)) * uRoom[3].w, 1e-4);
    reflectedLight.directDiffuse = material.diffuseContribution * uRoom[3].rgb * mix(0.66, 1.0, smoothstep(0.1, 1.0, rel));
    reflectedLight.indirectDiffuse = vec3(0.0);
    reflectedLight.directSpecular *= 0.15;
    reflectedLight.indirectSpecular *= 0.1;
  #endif
}
`;

const VIGNETTE = /* glsl */ `
#ifndef SHEET
  // Книжная краска: чуть меньше насыщенности, чем даёт тёплый свет на цветных предметах.
  outgoingLight = mix(vec3(dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722))), outgoingLight, 0.86);
  vec2 vig = gl_FragCoord.xy / uRoom[2].zw - 0.5;
  outgoingLight *= 1.0 - uRoom[2].y * smoothstep(0.12, 0.62, dot(vig, vig));
#endif
`;

const after = (src: string, mark: string, add: string): string => {
  if (!src.includes(mark)) throw new Error('Шейдер three изменился: нет ' + mark);
  return src.replace(mark, mark + '\n' + add);
};

let installed = false;
/** Один раз до сборки первого материала. */
export function installShade(): void {
  if (installed) return;
  installed = true;
  const lib = THREE.ShaderLib.physical;
  lib.uniforms.uRoom = { value: light };
  let v = lib.vertexShader;
  v = after(v, 'varying vec3 vViewPosition;', '#ifdef GRAIN\nvarying vec3 vOPos;\nvarying vec3 vONormal;\n#endif');
  v = after(v, 'vViewPosition = - mvPosition.xyz;', '#ifdef GRAIN\nvOPos = position;\nvONormal = normal;\n#endif');
  lib.vertexShader = v;
  let s = lib.fragmentShader;
  s = after(s, '#include <clipping_planes_pars_fragment>', PARS);
  s = after(s, '#include <normal_fragment_maps>', GRAIN);
  s = after(s, '#include <lights_fragment_end>', ROOM_LIGHT);
  s = s.replace('#include <opaque_fragment>', VIGNETTE + '\n#include <opaque_fragment>');
  lib.fragmentShader = s;
}
