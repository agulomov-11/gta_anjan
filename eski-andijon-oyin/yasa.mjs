// OpenStreetMap ma'lumotidan o'yin xaritasini yasaydi: node yasa.mjs osm.json -> index.html
import { readFileSync, writeFileSync } from 'node:fs'; import { join } from 'node:path';
const els = JSON.parse(readFileSync(process.argv[2], 'utf8')).elements, dir = import.meta.dirname;
const [S, W, N, E] = [40.762, 72.322, 40.802, 72.378], U = 5, KY = 111050, KX = 111320 * Math.cos((S + N) / 2 * Math.PI / 180);
const px = (lat, lon) => [Math.round((lon - W) * KX * U), Math.round((N - lat) * KY * U)], size = px(S, E), M = 200 * U;
const geo = e => (e.geometry || []).filter(Boolean).map(g => px(g.lat, g.lon)).filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]);
const near = p => p[0] > -M && p[1] > -M && p[0] < size[0] + M && p[1] < size[1] + M;
const bytes = [], num = v => { v = v < 0 ? -v * 2 - 1 : v * 2; while (v > 127) { bytes.push(v & 127 | 128); v = Math.floor(v / 128); } bytes.push(v); };
let lx = 0, ly = 0; const line = pts => { num(pts.length); for (const [x, y] of pts) { num(x - lx); num(y - ly); lx = x; ly = y; } };
const ROAD = { primary: 0, primary_link: 1, trunk: 0, secondary: 1, secondary_link: 2, tertiary: 2, tertiary_link: 3, unclassified: 3, residential: 3, living_street: 3, service: 4, footway: 5, path: 5, pedestrian: 5 };
const names = [''], clean = n => { n = (n || '').replace(/[ʻʼ‘’`]/g, "'").trim(); const m = n.match(/^улица\s+(.+)$/i); if (m) n = m[1]; if (/[а-яё]/i.test(n)) { const T = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'s',ч:'ch',ш:'sh',ы:'i',э:'e',ю:'yu',я:'ya',ь:'',ъ:"'" }; n = n.toLowerCase().replace(/[а-яё]/g, c => T[c] ?? '').replace(/^./, c => c.toUpperCase()); } return m ? n + " ko'chasi" : n; };
const roads = [], areas = [], houses = [];
for (const e of els) { const t = e.tags || {}; if (e.type !== 'way') continue; const g = geo(e); if (g.length < 2) continue;
  if (t.highway in ROAD || t.railway === 'rail' || t.waterway) {
    const kind = t.waterway ? 7 : t.railway ? 6 : ROAD[t.highway]; let n = names.indexOf(clean(t.name)); if (n < 0) n = names.push(clean(t.name)) - 1;
    let part = []; for (const p of g) { if (near(p)) part.push(p); else { if (part.length > 1) roads.push([kind, n, part]); part = []; } } if (part.length > 1) roads.push([kind, n, part]);
  } else if (t.building) { if (t.building === 'roof') continue; g.pop(); if (g.length < 3 || !g.every(near)) continue;
    let a = 0; g.forEach((p, i) => { const q = g[(i + 1) % g.length]; a += p[0] * q[1] - q[0] * p[1]; }); a = Math.abs(a / 2 / U / U); if (a < 9) continue;
    const lv = parseInt(t['building:levels']) || 0; houses.push([Math.min(45, lv ? lv * 3 + 1 : a > 900 ? 10 : a > 350 ? 7 : 4), g]);
  } else { const k = t.natural === 'water' || t.landuse === 'reservoir' ? 1 : t.leisure === 'park' || t.leisure === 'garden' ? 2 : t.leisure === 'pitch' || t.leisure === 'stadium' ? 3 : /grass|forest|orchard|meadow|farmland|recreation/.test(t.landuse) ? 4 : t.landuse === 'cemetery' ? 5 : 0; if (k && g.some(near)) areas.push([k, g]); }
}
const c = 80 * U; houses.sort((a, b) => Math.floor(a[1][0][1] / c) - Math.floor(b[1][0][1] / c) || a[1][0][0] - b[1][0][0]);
num(roads.length); for (const [k, n, g] of roads) { num(k); num(n); line(g); } num(areas.length); for (const [k, g] of areas) { num(k); line(g); } num(houses.length); for (const [h, g] of houses) { num(h); line(g); }
const P = [['🕌', 'Jome majmuasi', 40.7882, 72.3451], ['🧺', 'Dehqon bozori', 40.7864, 72.3447], ['🎡', "Navoiy bog'i", 40.7849, 72.3548], ['🚉', 'Vokzal', 40.7634, 72.3506], ['🎭', 'Bobur teatri', 40.7828, 72.3479], ['🏛️', 'Viloyat hokimligi', 40.7817, 72.3493], ['📜', 'Bobur uy-muzeyi', 40.7868, 72.3426], ['🏺', "O'lkashunoslik muzeyi", 40.7889, 72.3466], ['🕌', 'Devonaboy masjidi', 40.7881, 72.3406], ['🎓', 'Davlat universiteti', 40.7895, 72.3734], ['🔧', 'Texnika instituti', 40.7742, 72.3379], ['🚗', 'Avtomobilsozlik fakulteti', 40.7779, 72.33], ['🏥', 'Viloyat kasalxonasi', 40.7669, 72.3614], ['🎠', "Bolalar bog'i", 40.7654, 72.358], ['📚', 'Bobur kutubxonasi', 40.7838, 72.3476], ['📮', 'Bosh pochta', 40.7816, 72.3482], ['🪆', "Qo'g'irchoq teatri", 40.763, 72.3573], ['🕌', "G'ishtli masjidi", 40.7946, 72.3549], ['🕌', "Uyg'ur masjidi", 40.783, 72.3683], ['🏘️', 'Damariq', 40.8, 72.3637], ['❤️', 'Kardiologiya markazi', 40.7891, 72.3349], ['👶', 'Bolalar kasalxonasi', 40.7739, 72.3605]].map(([i, n, a, b]) => [i, n, ...px(a, b).map(v => v / U)]);
const map = JSON.stringify({ U, w: size[0] / U, h: size[1] / U, names, places: P, data: Buffer.from(bytes).toString('base64') });
const html = readFileSync(join(dir, 'oyin.html'), 'utf8').replace('/*XARITA*/null', () => map); writeFileSync(join(dir, 'index.html'), html);
console.log("yo'l", roads.length, 'maydon', areas.length, 'bino', houses.length, (html.length / 1e6).toFixed(2) + ' MB', size.map(v => v / U + ' m').join(' x '));
