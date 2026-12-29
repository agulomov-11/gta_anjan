// Piyoda harakat (Vice City uslubida): sekin yurish, yo'rtish, chopish, o'tirib yurish, sakrash, to'siqdan oshish, suzish
import { hyp, clamp, lerp, wrap, roadAt } from './data.js';
import * as W from './world.js';
import * as TR from './traffic.js';
import * as SND from './sound.js';
import * as FX from './effekt.js';
import { S } from './save.js';
import { yiqit, yiqilgan } from './fizika.js';
let H, P, K, inp, look, tolqin = 0, puf = 0;
export const ulash = h => { H = h; ({ P, K, inp, look } = h); };
/** Ko'nikmalar 0..100: nafas (chidamlilik), haydash, suzish */
export const kn = k => (S.kn?.[k] || 0) / 100;
export function osir(k, n) { const o = S.kn ||= {}, a = Math.floor((o[k] || 0) / 10); o[k] = Math.min(100, (o[k] || 0) + n); if (Math.floor(o[k] / 10) > a) H.toast(`${{ nafas: 'Chidamlilik', hayd: 'Haydash mahorati', suz: 'Suzish' }[k]} oshdi: <b>${Math.floor(o[k])} / 100</b>`, 'good'); }
const proj = (w, x, z) => { const dx = w[2] - w[0], dz = w[3] - w[1], t = clamp(((x - w[0]) * dx + (z - w[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1), X = w[0] + dx * t, Z = w[1] + dz * t; return [X, Z, hyp(x - X, z - Z)]; };
/** Devor, daraxt va ustunlardan o'tmaslik; sakraganda past to'siqdan oshib o'tadi */
export function devor(rr) {
  W.wallsAt(P.x, P.z, w => { if (P.y > w[4] - .12) return; const [X, Z, d] = proj(w, P.x, P.z); if (d < rr && d > 1e-4) { P.x += (P.x - X) / d * (rr - d); P.z += (P.z - Z) / d * (rr - d); } });
  for (const [x, z, r, l] of W.treeSolids) { if (l?.yiq) continue; const nx = P.x - x, nz = P.z - z, d = hyp(nx, nz); if (d < r + .3 && d > 1e-4) { P.x += nx / d * (r + .3 - d); P.z += nz / d * (r + .3 - d); } }
}
/** Oldida oshib o'tsa bo'ladigan devor bormi (balandligi 2.8 m gacha) va narigi tomonida joy bormi */
export function oshJoy() {
  const s = Math.sin(P.yaw), c = Math.cos(P.yaw); let b = null, bd = 1.05;
  W.wallsAt(P.x, P.z, w => { if (w[4] < .5) return; const [X, Z, d] = proj(w, P.x, P.z); if (d < bd && ((X - P.x) * s + (Z - P.z) * c) / (d || 1) > .55) { bd = d; b = { w, X, Z, d }; } });
  if (!b || b.w[4] > 2.8 || !b.d) return null; const nx = (b.X - P.x) / b.d, nz = (b.Z - P.z) / b.d;
  for (const o of [.75, 1.1, 1.5]) { const x = b.X + nx * o, z = b.Z + nz * o; let ok = true; W.wallsAt(x, z, w => { if (!ok) return; if (proj(w, x, z)[2] < .36 && w !== b.w) ok = false; if (w[4] > 2.8) { const rx = x - P.x, rz = z - P.z, sx = w[2] - w[0], sz = w[3] - w[1], D = rx * sz - rz * sx; if (Math.abs(D) > 1e-6) { const t = ((w[0] - P.x) * sz - (w[1] - P.z) * sx) / D, u = ((w[0] - P.x) * rz - (w[1] - P.z) * rx) / D; if (t > 0 && t < 1 && u >= 0 && u <= 1) ok = false; } } }); if (ok && !W.treeNear(x, z, .4)) return { t: 0, h: b.w[4], x0: P.x, z0: P.z, xw: b.X - nx * .3, zw: b.Z - nz * .3, x1: x, z1: z, yaw: Math.atan2(nx, nz) }; }
  return null;
}
function oshish(dt) { const o = P.osh, T = .55 + o.h * .34; o.t += dt / T; const t = Math.min(1, o.t); P.yaw += wrap(o.yaw - P.yaw) * Math.min(1, dt * 14); P.v = 0;
  if (t < .62) { const k = t / .62, e = Math.min(1, k * 4); P.x = lerp(o.x0, o.xw, e); P.z = lerp(o.z0, o.zw, e); P.y = Math.max(0, (o.h - .35) * k * k * (3 - 2 * k)); }
  else { const k = (t - .62) / .38; P.x = lerp(o.xw, o.x1, k); P.z = lerp(o.zw, o.z1, k); P.y = (o.h - .35) * (1 - k * k) + Math.sin(k * Math.PI) * .22; }
  if (o.t >= 1) { P.osh = null; P.y = 0; P.vy = 0; P.och = false; SND.step(); SND.step(); P.v = 1.5; } }
/** Bir qadam. true qaytarsa - odatdagi yurish bajarilmadi */
export function yur(dt) {
  if (P.fall) { P.osh = null; if (yiqilgan(P, dt)) P.v = 0; devor(.34); return; }
  if (P.ush > 0) { P.ush -= dt; P.v = 0; return; }
  if (P.osh) return oshish(dt);
  const ix = (K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0) + inp.x, iy = (K.KeyW || K.ArrowUp ? 1 : 0) - (K.KeyS || K.ArrowDown ? 1 : 0) + inp.y, m = Math.min(1, hyp(ix, iy)), er = !(P.y > 0), chop = !!(K.ShiftLeft || K.ShiftRight || inp.run), sekin = !!(K.AltLeft || K.AltRight);
  const suv = er && W.suvda(P.x, P.z); if (suv && !P.suz) { SND.suv(.6); FX.sep('suv', P.x, .1, P.z, 22); P.och = false; } if (P.suz && !suv) { SND.suv(.3); P.hol2 = 6; } P.suz = !!suv;
  P.kuch ??= 1; if (P.hol && P.kuch > .3) P.hol = false; if (P.kuch <= 0) P.hol = true;
  const run = chop && !P.hol && m > .5 && !sekin, nf = 1 + kn('nafas') * 1.6; P.kuch = clamp(P.kuch + dt * (run ? -(P.suz ? .1 : .115) / nf : P.v < .5 ? .3 : .15), 0, 1); if (run && P.v > 4) osir('nafas', dt * .09);
  if (run && P.och) P.och = false;
  // Tezliklar: sekin 1.7, yo'rtish 4.1, chopish 7.2; o'tirib 1.5; suvda 1.3 / 2.4
  let T = m < .12 ? 0 : P.suz ? (run ? 2.5 : 1.35) * (1 + kn('suz') * .5) : P.och ? 1.5 * m : run ? 7.2 : sekin || m < .55 ? 1.7 : 4.1 * Math.min(1, m * 1.05); if (P.hol && T > 4) T = 3.6;
  P.v += clamp(T - P.v, -dt * (P.suz ? 3 : er ? 20 : 1.2), dt * (P.suz ? 4 : er ? 13 : 1.2));
  if (m > .12) { const a = look.y + Math.atan2(-ix, iy), da = wrap(a - P.yaw), tez = P.suz ? 4 : er ? (P.v > 5 ? 9 : 13) : 2.5; if (er && Math.abs(da) > 2.1 && P.v > 5) P.v *= 1 - Math.min(.9, dt * 11); P.yaw = wrap(P.yaw + clamp(da, -tez * dt * 1.6, tez * dt * 1.6) * Math.min(1, .35 + dt * tez)); P.lean = lerp(P.lean || 0, clamp(-da * P.v * .035, -.2, .2), Math.min(1, dt * 9)); } else P.lean = (P.lean || 0) * (1 - Math.min(1, dt * 9));
  if (P.suz) { P.lean *= .3; osir('suz', P.v > .5 ? dt * .12 : 0); if ((tolqin -= dt * (1 + P.v)) < 0) { tolqin = .9; FX.sep('suv', P.x + Math.sin(P.yaw) * .4, .08, P.z + Math.cos(P.yaw) * .4, P.v > .6 ? 5 : 2); if (P.v > .6) SND.suv(.12); } }
  // Sakrash, oldida devor bo'lsa oshib o'tish
  if ((K.Space || inp.sak) && !P.sak) { const o = (er || P.y < 1) && !P.suz && oshJoy(); if (o && (o.h > .95 || P.v < 1)) { P.osh = o; P.och = false; P.sak = true; P.kuch = Math.max(0, P.kuch - .1); SND.step(); return; } if (er && !P.suz) { P.och = false; P.vy = P.v > 5 ? 4.6 : 4.9; P.y = .02; P.kuch = Math.max(0, P.kuch - .06); } } P.sak = !!(K.Space || inp.sak);
  if (P.y > 0) { P.vy -= 13 * dt; P.y += P.vy * dt; if (P.y <= 0) { P.y = 0; SND.step(); SND.step(); P.v *= .7; if (P.v > 4) FX.sep('chang', P.x, .06, P.z, 2); } }
  P.x += Math.sin(P.yaw) * P.v * dt; P.z += Math.cos(P.yaw) * P.v * dt; const o = P.ph; P.ph += P.v * dt * (P.v > 2.6 ? 2.6 : 4.1);
  if (er && !P.suz && P.v > .5 && Math.floor(o / Math.PI) !== Math.floor(P.ph / Math.PI)) { SND.step(P.och ? .02 : P.v > 5 ? .09 : .05); if (P.v > 5.5 && !roadAt(P.x, P.z, .5)) FX.sep('chang', P.x, .05, P.z, 1); } S.pm = (S.pm || 0) + P.v * dt;
  if (P.hol && (puf -= dt) < 0) { puf = 1.1; SND.nafas(); } devor(.34);
  for (const q of TR.people) { if (q.fall) continue; const dx = q.x - P.x, dz = q.z - P.z, d = hyp(dx, dz); if (d < .55 && d > 1e-3) { const k = .55 - d; q.x += dx / d * k; q.z += dz / d * k; P.v *= 1 - Math.min(.5, dt * 6); if (P.v > 6 && !q.act && !q.ypx) { yiqit(q, dx / d * 2.2, dz / d * 2.2, 2.2); SND.boom(.12); H.gapir(q, 'urish', 3); } else if (P.v > 2.6 && !q.act && H.gapir(q, 'urish', 3)) q.qara = 1.6; } }
  H.mashinaUrdi();
}
