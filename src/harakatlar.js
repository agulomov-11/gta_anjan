// Odamning qo'shimcha harakatlari: tayyor "turish" holatidan suyaklarni burib yasaladi (o'tirib yurish, suzish, oshib o'tish, sakrash)
const B = { pelvis: 0, bel: 1, bel1: 2, bel2: 3, boyin: 4, bosh: 5, lk: 6, ly: 7, lb: 8, lq: 9, rk: 10, ry: 11, rb: 12, rq: 13, ls: 14, lt: 15, lo: 16, lp: 17, rs: 18, rt: 19, ro: 20, rp: 21 };
const OTA = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 3, 10, 11, 12, 0, 14, 15, 16, 0, 18, 19, 20], NB = 22, W = 3 + NB * 4, D = Math.PI / 180, S = 16000;
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const oq = (x, y, z) => { const q = (a, i) => { const r = [0, 0, 0, Math.cos(a * D / 2)]; r[i] = Math.sin(a * D / 2); return r; }; return qmul(q(y, 1), qmul(q(x, 0), q(z, 2))); };
const bola = (b, a) => { for (let i = b; i >= 0; i = OTA[i]) if (i === a) return true; return false; };
/** asos: 22 suyak yo'nalishi; bur: {suyak: [x, y, z] gradus} (x: + oldinga egilish, qo'l-oyoqda - oldinga); dy: tos balandligi; tan: butun tana */
function holat(asos, bur, y, tan) { const q = asos.map(v => v.slice()); for (const k in bur) { const r = oq(...bur[k]), b = B[k]; for (let i = 0; i < NB; i++) if (bola(i, b)) q[i] = qmul(r, q[i]); } if (tan) { const r = oq(...tan); for (let i = 0; i < NB; i++) q[i] = qmul(r, q[i]); } return { q, y }; }
const TAU = Math.PI * 2, s = Math.sin, c = Math.cos;
/** Harakat: nomi -> [kadrlar, davomiyligi, qadam uzunligi, f(p, tik)] ; tik - turgandagi tos balandligi */
const YANGI = {
  och: [2, 2, 0, (p, t) => [{ ls: [-88, 0, 6], lt: [112, 0, 0], lo: [-24, 0, 0], rs: [-40, 0, -6], rt: [118, 0, 0], ro: [-40, 0, 0], bel: [24, 0, 0], bosh: [-18, 0, 0], ly: [-34, 0, 0], lb: [-46, 0, 0], ry: [-30, 0, 0], rb: [-50, 0, 0] }, t - .4]],
  ochy: [20, 1.1, 1.15, (p, t) => { const a = s(p * TAU), b = c(p * TAU); return [{ ls: [-62 - 30 * a, 0, 5], lt: [84 + 26 * Math.max(0, b) + 14 * a, 0, 0], lo: [-22 + 8 * b, 0, 0], rs: [-62 + 30 * a, 0, -5], rt: [84 + 26 * Math.max(0, -b) - 14 * a, 0, 0], ro: [-22 - 8 * b, 0, 0], bel: [30, 4 * a, 0], bosh: [-22, 0, 0], ly: [-20 + 22 * a, 0, 0], lb: [-58, 0, 0], ry: [-20 - 22 * a, 0, 0], rb: [-58, 0, 0] }, t - .3 + .02 * c(p * TAU * 2)]; }],
  suz: [24, 1.5, 1.5, p => { const a = p * TAU, k = s(a * 3) * 13; return [{ ls: [k - 4, 0, 0], lt: [10 + Math.max(0, -k), 0, 0], lo: [48, 0, 0], rs: [-k - 4, 0, 0], rt: [10 + Math.max(0, k), 0, 0], ro: [48, 0, 0], bosh: [-46, 16 * s(a), 0], bel: [-6, 12 * s(a), 0], ly: [-p * 360, 0, 10], lb: [-30 - 30 * Math.max(0, s(a)), 0, 0], ry: [-p * 360 - 180, 0, -10], rb: [-30 + 30 * Math.min(0, s(a)), 0, 0] }, -.02, [80, 0, 0]]; }],
  suzt: [20, 1.6, 0, (p, t) => { const a = p * TAU; return [{ ls: [-34 - 20 * s(a), 0, 8], lt: [60 + 20 * c(a), 0, 0], rs: [-34 + 20 * s(a), 0, -8], rt: [60 - 20 * c(a), 0, 0], ly: [-38, 30 * s(a), 38], lb: [-34, 0, 0], ry: [-38, -30 * s(a), -38], rb: [-34, 0, 0], bosh: [-10, 0, 0], bel: [8, 0, 0] }, t - 1.36 + .05 * s(a)]; }],
  osh: [16, 1, 0, (p, t) => { const k = Math.min(1, p * 1.5), e = Math.max(0, (p - .45) / .55), a = s(p * TAU); return [{ bel: [14 + 44 * e * (1 - e) * 3, 0, 0], bosh: [-26 * (1 - e), 0, 0], ly: [-168 + 120 * e, 0, 8], lb: [-14 - 34 * k * (1 - e), 0, 0], ry: [-160 + 112 * e, 0, -8], rb: [-22 - 30 * k * (1 - e), 0, 0], ls: [-20 - 80 * Math.max(0, a), 0, 8], lt: [30 + 74 * Math.max(0, a), 0, 0], rs: [-14 - 84 * Math.max(0, -a), 0, -8], rt: [26 + 76 * Math.max(0, -a), 0, 0] }, t]; }],
  mot: [2, 1, 0, () => [{ bel: [13, 0, 0], bosh: [-9, 0, 0], ls: [-72, 0, 13], lt: [86, 0, 0], lo: [0, 0, 0], rs: [-72, 0, -13], rt: [86, 0, 0], ly: [-44, 0, 16], lb: [-36, 0, -14], ry: [-44, 0, -16], rb: [-36, 0, 14] }, 0]],
  vel: [24, 1.2, 4.6, p => { const a = p * TAU, f = q => [-52 - 24 * s(q), 70 + 26 * s(q + 1.1)], [l1, l2] = f(a), [r1, r2] = f(a + Math.PI); return [{ bel: [24, 0, 0], bosh: [-18, 0, 0], ls: [l1, 0, 3], lt: [l2, 0, 0], rs: [r1, 0, -3], rt: [r2, 0, 0], ly: [-62, 0, 8], lb: [-12, 0, -6], ry: [-62, 0, -8], rb: [-12, 0, 6] }, 0]; }],
  sak: [2, 1, 0, (p, t) => [{ ls: [-58, 0, 3], lt: [70, 0, 0], lo: [20, 0, 0], rs: [16, 0, -3], rt: [46, 0, 0], ro: [30, 0, 0], bel: [10, 0, 0], ly: [26, 0, 20], lb: [-48, 0, 0], ry: [-54, 0, -20], rb: [-40, 0, 0] }, t]],
};
/** HM - kadrlar (Int16), CL - harakatlar. Har jins kadrlari ketma-ket tursin uchun qayta yig'iladi */
export function qosh(HM, CL) {
  const out = [], yangi = {}; let at = 0; const joyla = (id, kad, o) => { yangi[id] = { ...o, id, at, n: kad.length, sx: id[0] }; for (const k of kad) out.push(k); at += kad.length; };
  for (const sx of ['m', 'f']) {
    for (const k in CL) if (k[0] === sx) { const e = CL[k], kad = []; for (let i = 0; i < e.n; i++) kad.push(HM.subarray((e.at + i) * W, (e.at + i + 1) * W)); joyla(k, kad, e); }
    const t0 = CL[sx + '_tur'].at * W, asos = Array.from({ length: NB }, (_, b) => { const q = [0, 1, 2, 3].map(i => HM[t0 + 3 + b * 4 + i] / S), l = Math.hypot(...q); return q.map(v => v / l); }), tik = HM[t0 + 1] / S;
    for (const id in YANGI) { const [n, T, step, f] = YANGI[id], kad = []; for (let i = 0; i < n; i++) { const [bur, y, tan] = f(i / n, tik), h = holat(asos, bur, y, tan), a = new Int16Array(W); a[0] = HM[t0]; a[1] = Math.round(h.y * S); a[2] = HM[t0 + 2]; h.q.forEach((q, b) => q.forEach((v, j) => a[3 + b * 4 + j] = Math.round(v * S))); kad.push(a); } joyla(sx + '_' + id, kad, { T, step }); }
  }
  const H = new Int16Array(out.length * W); out.forEach((k, i) => H.set(k, i * W)); return { H, C: yangi };
}
