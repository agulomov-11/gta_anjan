// Mashina fizikasi (o'zimizniki): ikki o'qli shina modeli, og'irlik ko'chishi, tormoz/gaz bilan bo'lishilgan ilashish, osma prujinalari
import { clamp, wrap, hyp, TAU, roadAt } from './data.js';
const G = 9.81, RWD = { damas: 1, zhiguli: 1, bus: 1, moto: 1, skuter: 1, velo: 1 }, AWD = { champion: 1 };
/** Har turning o'z fe'li: qaysi g'ildirak tortadi, og'irlik markazi, yumshoqlik */
export function sozla(C, type) { return C.fz ||= { rwd: RWD[type] ? 1 : AWD[type] ? .5 : 0, h: C.moto ? .46 : C.bus ? 1.1 : C.van ? .78 : C.suv ? .68 : .54, a: C.wb * (RWD[type] && !C.van ? .5 : C.van ? .49 : .44), yum: C.bus ? 1.2 : C.van ? 1.45 : C.suv ? 1.25 : C.v > 210 ? .75 : 1, k2: (C.L ** 2 + C.W ** 2) / 12 * 1.12, mu: C.moto ? (C.moto > 1 ? .62 : .86) : C.bus ? .95 : C.van ? 1.16 : C.v > 210 ? 1.38 : C.v > 180 ? 1.3 : 1.24 }; }
/** Shina kuchi: burchakka qarab o'sadi, keyin ozgina pasayadi (sirpanish) */
const shina = al => Math.sin(1.42 * Math.atan(8.5 * al));
const NT = [0, 0, 0], PER = [0, .19, .34, .53, .77, 1.12];
/** Uzatmalar qutisi: aylanish (rn 0..1), avtomat almashish, momenti aylanishga bog'liq */
function quti(c, f, g, vm, dt) { if (c.C.ev) { c.rn = Math.min(1, Math.abs(f) / vm); c.ge = 1; return 1; } const s = Math.abs(f) / vm, k = .82 + Math.abs(g) * .2; c.ge ||= 1; c.sh = Math.max(0, (c.sh || 0) - dt); if (f < -.3) c.ge = 1; else if (!c.sh) { if (c.ge < 5 && s > PER[c.ge] * k) { c.ge++; c.sh = .2; c.otdi = 1; } else if (c.ge > 1 && s < PER[c.ge - 1] * k * .7) { c.ge--; c.sh = .1; } } const rn = Math.min(1.04, s / PER[c.ge]); c.rn = (c.rn || 0) + (Math.max(rn, s < .03 ? Math.abs(g) * .45 : 0) - (c.rn || 0)) * Math.min(1, dt * 11); const m = .8 + .36 * Math.sin(Math.min(1, .16 + rn * .84) * Math.PI * .82); return c.sh > .03 ? m * .25 : m; }
/** g: gaz -1..1, b: tormoz, st: rul (+ chapga), hb: qo'l tormozi, gr: yo'l ilashishi 0..1 */
export function yur(c, dt, g, b, st, hb, gr) {
  const C = c.C, F = sozla(C, c.type), n = Math.max(1, Math.ceil(dt * 125)), h = dt / n;
  const rd = roadAt(c.x, c.z, 1.5), rough = !rd || rd.d > 0, dead = c.dmg >= 100, vm = C.v / 3.6 * (rough ? .7 : 1) * (1 + (c.tn?.[0] || 0) * .06), mu = F.mu * (1 + (c.tn?.[1] || 0) * .07) * gr * (rough ? .8 : 1), tn = c.tn || NT, pw = C.a * 1.6 * (1 + tn[0] * .16) * (1 - .4 * c.dmg / 100);
  if (c.rough !== undefined && c.rough !== rough) c.hv = (c.hv || 0) + Math.min(.9, Math.abs(c.v) * .05); c.rough = rough;
  const mom = quti(c, c.v, g, C.v / 3.6, dt);
  let slip = 0, acc = 0, al = 0; c.yr ||= 0;
  // drift: qo'l tormozidan keyin orqa g'ildirak biroz sirpanib turadi, gaz bosilsa davom etadi
  if (!C.moto) { const v = Math.abs(c.v); if (hb && v > 5) c.dr = 1; else c.dr = Math.max(0, (c.dr || 0) - dt * (v < 5 ? 4 : g > .2 && Math.abs(st) > .2 ? .55 : 1.7)); } const dr = c.dr || 0;
  for (let i = 0; i < n; i++) {
    const s = Math.sin(c.yaw), q = Math.cos(c.yaw), f = c.vx * s + c.vz * q, l = c.vx * q - c.vz * s, sp = hyp(f, l), af = Math.abs(f), d = f < -.3 ? -1 : 1;
    // rul: tezlikda burchak kamayadi, sirpanganda o'zi biroz teskariga oladi
    const sur = sp > 5 && f > 0 ? Math.atan2(l, af) : 0, lim = Math.min(.62, Math.atan(C.wb * mu * G / Math.max(6, sp * sp)) * 1.05 + .055), want = clamp(st * lim + clamp(sur * (.85 - dr * .25), -.55, .55), -.72, .72), rate = (Math.abs(want) < Math.abs(c.steer) ? 5 : 3.4) / (1 + sp * .03);
    c.steer += clamp(want - c.steer, -rate * h, rate * h);
    // o'qlarga tushgan og'irlik (g ga nisbatan)
    const bb = C.wb - F.a, tr = clamp((c.ax || 0) * F.h / C.wb / G, -.3, .3), Nf = clamp(bb / C.wb - tr, .12, .88), Nr = 1 - Nf;
    // bo'ylama kuchlar
    let eng = 0; if (g && !dead) eng = g > 0 ? pw * Math.max(0, 1 - (Math.max(0, f) / vm) ** 1.7) * g * mom : f > -7.5 ? g * pw * .8 : 0;
    const cap = mu * G, brF = Math.min(b * 6.1, cap * Nf), brR = Math.min(b * 3.4 + hb * (C.moto ? 7 : 4.2), cap * Nr * (hb ? .8 : 1));
    let ef = eng * (1 - F.rwd), er = eng * F.rwd; const lf = cap * Nf, lr = cap * Nr, spinR = Math.abs(er) > lr, spinF = Math.abs(ef) > lf; ef = clamp(ef, -lf, lf); er = clamp(er, -lr * .92, lr * .92); c.wsp = spinR || spinF ? 1 : 0;
    const res = (g ? 0 : .4 + .7 * (c.rn || 0) / c.ge) + (rough ? .9 : .12) + .00125 * sp * sp + (dead ? .6 : 0), fb = -Math.sign(f) * Math.min(af / h, brF + brR + res);
    // yon kuchlar: bo'ylama kuch qancha ko'p bo'lsa, yon ilashish shuncha kam
    const fx = (F_, N, br) => Math.sqrt(Math.max(.12, 1 - Math.min(1, (Math.abs(F_) + br) / (cap * N)) ** 2 * .8));
    const vk = clamp((sp - 1.2) / 3.2, 0, 1), aF = Math.atan2(l + c.yr * F.a, Math.max(af, 1.2)) - c.steer * d, aR = Math.atan2(l - c.yr * bb, Math.max(af, 1.2));
    const yF = -shina(aF) * cap * Nf * fx(ef, Nf, brF), yR = -shina(aR) * cap * Nr * fx(er, Nr, brR) * (C.moto ? hb ? .5 : 1.04 : 1.04 - dr * (C.van ? .33 : .52)), cs = Math.cos(c.steer), sn = Math.sin(c.steer);
    let fa = ef * cs + er + fb - yF * sn * d * .6, la = yF * cs + yR; const ya = (F.a * yF * cs - bb * yR) / F.k2;
    c.yr += ya * h * vk; c.yr *= Math.exp(-h * (.5 + (hb ? 0 : .5)));
    if (vk < 1) { const w = f * Math.tan(c.steer) / C.wb, k = (1 - vk) * Math.min(1, h * 14); c.yr += (w - c.yr) * k; la = la * vk + (w * bb - l) / h * k; } // sekin yurganda oddiy burilish
    c.yr = clamp(c.yr, -3.2, 3.2);
    if (af < .25 && !g && (b || hb)) { c.vx *= 1 - Math.min(1, h * 20); c.vz *= 1 - Math.min(1, h * 20); c.yr *= 1 - Math.min(1, h * 20); fa = la = 0; }
    c.vx += (fa * s + la * q) * h; c.vz += (fa * q - la * s) * h; c.yaw = wrap(c.yaw + c.yr * h); c.x += c.vx * h; c.z += c.vz * h;
    c.ax = (c.ax || 0) + (fa - (c.ax || 0)) * Math.min(1, h * 12); slip = Math.max(slip, Math.abs(Math.sin(aR)) * sp, sp > 4 ? Math.abs(l - c.yr * bb) : 0); acc = fa; al = la;
    // osma: egilish va cho'kish prujinasi
    const Yu = F.yum * (1 - tn[2] * .2), Kk = 62 / Yu, Dd = 6.4, rT = clamp(la * .0056 * Yu, -.1, .1), pT = clamp(-c.ax * .0046 * Yu, -.045, .06); c.rv = (c.rv || 0) + ((rT - c.roll) * Kk - (c.rv || 0) * Dd) * h; c.roll += c.rv * h; c.pv = (c.pv || 0) + ((pT - c.pitch) * Kk - (c.pv || 0) * Dd) * h; c.pitch += c.pv * h;
    c.hv = (c.hv || 0) + (-(c.hy || 0) * 170 - (c.hv || 0) * 10 + (rough ? (Math.random() - .5) * Math.min(1, sp / 9) * 130 : (Math.random() - .5) * Math.min(1, sp / 25) * 12)) * h; c.hy = clamp((c.hy || 0) + c.hv * h, -.09, .12);
  }
  const s = Math.sin(c.yaw), q = Math.cos(c.yaw); c.v = c.vx * s + c.vz * q; c.bob = c.hy; c.spin = (c.spin + (hb && Math.abs(c.v) > 3 ? .1 : c.wsp && g ? 1 : 1) * (c.v + (c.wsp ? g * 5 : 0)) * dt / C.r) % TAU; c.brake = b > 0 || hb > 0; c.slip = slip; c.gz = Math.abs(g); return rough;
}
/** Ezilish: urilgan joyga qarab [old, orqa, chap, o'ng] 0..1 */
export function ez(c, x, z, imp, chek = 1) { if (imp < 3) return; const s = Math.sin(c.yaw), q = Math.cos(c.yaw), dx = x - c.x, dz = z - c.z, f = clamp((dx * s + dz * q) / (c.C.L / 2), -1, 1), l = clamp((dx * q - dz * s) / (c.C.W / 2), -1, 1), k = Math.min(.3, (imp - 2.5) * .024), e = c.ez ||= [0, 0, 0, 0], add = (i, w) => { if (w > .25) e[i] = Math.max(e[i], Math.min(chek, e[i] + k * w)); }; const F = Math.abs(f), S = Math.abs(l); add(f > 0 ? 0 : 1, F > .72 ? 1 : F * .5); add(l > 0 ? 2 : 3, F < .8 ? S : S * .35); return e; }
/** Urilib uchgan odam: havoda aylanib, yerga tushib sudraladi, keyin turadi */
export function yiqit(p, vx, vz, kuch) { p.fall = Math.max(p.fall || 0, .05); p.kx = vx; p.kz = vz; p.vy = clamp(kuch * .32, .6, 5.2); p.y = p.y || .02; p.tum = 0; p.tumN = kuch > 13 ? 2 : kuch > 8 ? 1 : 0; p.tv = p.tumN ? 1 / (2 * p.vy / 11) : 0; p.kw = (Math.random() - .5) * Math.min(5, kuch * .5); p.downT = 1.9 + Math.min(4.5, kuch * .22); p.v = 0; p.stun = kuch; }
export function yiqilgan(p, dt) { p.downT -= dt; if (p.y > 0 || p.vy > 0) { p.vy -= 11 * dt; p.y += p.vy * dt; if (p.y <= 0) { p.y = 0; if (p.vy < -3) p.vy *= -.22; else p.vy = 0; } } const er = p.y <= .02, fr = er ? 5.5 : .3; p.kx -= clamp(p.kx, -fr * dt, fr * dt) + p.kx * dt * (er ? 1.4 : 0); p.kz -= clamp(p.kz, -fr * dt, fr * dt) + p.kz * dt * (er ? 1.4 : 0); p.x += p.kx * dt; p.z += p.kz * dt; p.yaw += (p.kw || 0) * dt; p.kw = (p.kw || 0) * Math.exp(-dt * (er ? 5 : .5)); if (p.tum < p.tumN) p.tum = Math.min(p.tumN, p.tum + p.tv * p.tumN * dt); p.fall = p.downT > .8 ? Math.min(1, p.fall + dt * 4.5) : Math.max(0, p.fall - dt * 1.6); p.v = 0; if (!p.fall) { p.y = 0; p.tum = p.tumN = 0; p.scare = 4; return true; } return false; }
