// Missiyalar: osondan qiyinga
import { city, hyp, nearRoad, pick } from './data.js';
export const place = {}; const board = (k, d) => city.bt?.[k] || d;
const TUMAN = { asaka: 'Asaka', shahrixon: 'Shahrixon', xonobod: 'Xonobod', paxtaobod: 'Paxtaobod', marhamat: 'Marhamat', qorgon: "Qo'rg'ontepa", baliqchi: 'Baliqchi', izboskan: 'Izboskan', xojaobod: "Xo'jaobod", jalaquduq: 'Jalaquduq', buloqboshi: 'Buloqboshi', oltinkol: "Oltinko'l", boston: "Bo'ston (Bo'z)" };
const joyla = (n, x, z) => { const r = nearRoad(x, z, s => s.a >= 0 && city.nodes[s.a].ok && s.r.k < 4 && s.l > 12, 40); if (!r) return null; const s = r.s, t = Math.max(5, Math.min(s.l - 5, r.t)), sd = s.r.one ? 1 : Math.sign((x - s.x) * -s.uz + (z - s.z) * s.ux) || 1, o = s.r.w / 2 - 1.6; return { n, x: s.x + s.ux * t - s.uz * o * sd, z: s.z + s.uz * t + s.ux * o * sd, px: s.x + s.ux * t - s.uz * (s.r.w / 2 + 1.6) * sd, pz: s.z + s.uz * t + s.ux * (s.r.w / 2 + 1.6) * sd, yaw: Math.atan2(s.ux * sd, s.uz * sd) }; };
export const joyga = joyla;
export function places() { const m = id => { const q = city.marks.find(q => q.id === id); return q ? [q.x + Math.cos(q.f) * (Math.max(q.w, q.d) / 2 + 8), q.z + Math.sin(q.f) * (Math.max(q.w, q.d) / 2 + 8)] : [0, 0]; }; const L = { ozbegim: ["O'zbegim", m('ozbegim')], bozor: ['Yangi bozor', [430, 2300]], vokzal: ['Vokzal', m('vokzal')], jome: ['Eski shahar, Jome', m('jome')], devona: ["Devonaboy masjidi", m('devonaboy')], hokim: ['Viloyat hokimligi', m('hokimiyat')], teatr: ['Drama teatri', m('teatr')], adu: ['Davlat universiteti', m('adu')], hamkor: ['Hamkorbank', m('hamkor')], shahar: ['Shahar hokimligi', m('shahar')], bog: ["Navoiy bog'i", [330, -760]], shifo: ['Tez tibbiy yordam', board('shifo', [600, 200])], toy: ["To'yxona", board('toy', [900, 900])], hotel: ['Mehmonxona', board('hotel', [-300, 300])] };
  for (const k in L) place[k] = joyla(L[k][0], ...L[k][1]); for (const k in TUMAN) { const j = city.joy.find(j => j[0] === TUMAN[k] && j[3] < 2); const p = j && joyla(j[0].replace(/ \(.*/, ''), j[1], j[2]); if (p) place[k] = p; } place.uy = joyla('Uyingiz', place.ozbegim.x - 260, place.ozbegim.z + 190); }
const N = ['Dilshod aka', 'Zuhra opa', 'Bekzod', 'Malika', 'Anvar amaki', 'Shoira xola', 'Jasur', 'Nodira']; export const nm = () => pick(N);
// step: a joy; do: 'walk' piyoda bor, 'go' haydab bor, 'pick' odam ol, 'drop' tushir; t soniya
import { HIK } from './hikoya.js';
export const MIS = [
  { n: 'Birinchi qadam', d: "Damasga borib o'tiring va O'zbegim atrofida yurib ko'ring.", pay: 5e5, st: [{ do: 'car', x: "Damasga yaqin boring va kirish tugmasini bosing" }, { do: 'go', a: 'hokim', x: 'Viloyat hokimligi oldiga boring' }] },
  { n: 'Birinchi mijoz', d: "O'zbegim oldidan odam olib, Yangi bozorga eltib qo'ying.", pay: 8e5, st: [{ do: 'pick', a: 'ozbegim', q: 1 }, { do: 'drop', a: 'bozor' }] },
  { n: 'Qoida imtihoni', d: "Bitta ham jarima olmasdan vokzalga boring. Qizil chiroqda to'xtang, belgiga qarang.", pay: 12e5, noFine: 1, st: [{ do: 'go', a: 'vokzal', x: 'Qoidani buzmasdan vokzalga boring' }] },
  { n: 'Talabalar', d: 'Vokzaldan 3 talabani universitetga olib boring.', pay: 15e5, st: [{ do: 'pick', a: 'vokzal', q: 3 }, { do: 'drop', a: 'adu' }] },
  { n: 'Bozordan yuk', d: "Bozordan 2 kishini olib, ikki joyga tushiring.", pay: 18e5, st: [{ do: 'pick', a: 'bozor', q: 2 }, { do: 'drop', a: 'hamkor', left: 1 }, { do: 'drop', a: 'jome' }] },
  { n: 'Shoshilinch', d: 'Bemorni shifokorga yetkazing. Vaqt kam, ammo qoida bor!', pay: 22e5, st: [{ do: 'pick', a: 'hamkor', q: 1 }, { do: 'drop', a: 'shifo', t: 1.15 }] },
  { n: "Yomg'irli kun", d: "Yo'l sirpanchiq. Oilani teatrga olib boring.", pay: 24e5, wx: 'rain', st: [{ do: 'pick', a: 'jome', q: 4 }, { do: 'drop', a: 'teatr', t: 1.5 }] },
  { n: 'Issiq non', d: "Nonlarni urmasdan, silkitmasdan yetkazing. Zarba bo'lsa non to'kiladi.", pay: 28e5, noHit: 1, st: [{ do: 'pick', a: 'devona', q: 0, x: 'Novvoyxonadan non oling' }, { do: 'drop', a: 'ozbegim', x: "Nonni O'zbegimga eltib bering" }] },
  { n: 'Mehmonlar poyezdi', d: 'Poyezd ketib qolmasin: 4 kishi vokzalga shoshyapti.', pay: 32e5, st: [{ do: 'pick', a: 'hotel', q: 4 }, { do: 'drop', a: 'vokzal', t: 1.05 }] },
  { n: 'Tungi smena', d: "Kechasi uchta manzil. Chiroqlarni kuzating.", pay: 38e5, hour: 22, st: [{ do: 'pick', a: 'teatr', q: 3 }, { do: 'drop', a: 'bozor', left: 2 }, { do: 'drop', a: 'hamkor', left: 1 }, { do: 'drop', a: 'shahar' }] },
  { n: "To'y karvoni", d: "Kelin-kuyovni to'yxonaga olib boring. Mashina urilmasin!", pay: 45e5, noHit: 1, st: [{ do: 'pick', a: 'devona', q: 2 }, { do: 'go', a: 'bog', x: "Suratga tushish uchun Navoiy bog'iga boring" }, { do: 'drop', a: 'toy' }] },
  { n: 'Qorli yo‘l', d: "Qor yog'yapti, tormoz yo'li uzun. Odamlarni uyiga yetkazing.", pay: 5e6, wx: 'snow', st: [{ do: 'pick', a: 'bozor', q: 4 }, { do: 'drop', a: 'devona', left: 2 }, { do: 'drop', a: 'adu', t: 1.6 }] },
  { n: 'Hokimlik mehmoni', d: 'Muhim mehmon: jarimasiz, zarbasiz va vaqtida.', pay: 7e6, noFine: 1, noHit: 1, st: [{ do: 'pick', a: 'hotel', q: 1 }, { do: 'drop', a: 'hokim', t: 1.4 }] },
  { n: 'Shahar poygasi', d: "Beshta nuqtadan eng tez o'ting.", pay: 9e6, st: [{ do: 'pass', a: 'teatr', t: 1.6 }, { do: 'pass', a: 'devona', t: 1.6 }, { do: 'pass', a: 'jome', t: 1.6 }, { do: 'pass', a: 'vokzal', t: 1.6 }, { do: 'pass', a: 'bozor', t: 1.6 }] },
  { n: 'Damas 33 ustasi', d: "Butun shahar bo'ylab katta reys: jarimasiz va urilmasdan.", pay: 2e7, noFine: 1, noHit: 1, st: [{ do: 'pick', a: 'shahar', q: 4 }, { do: 'drop', a: 'bozor', left: 3 }, { do: 'drop', a: 'hamkor', left: 2 }, { do: 'drop', a: 'ozbegim', left: 1 }, { do: 'drop', a: 'adu' }] },
  { n: 'Asaka reysi', d: "Birinchi tumanlararo reys: 4 yo'lovchini Asakaga eltib qo'ying.", pay: 12e6, st: [{ do: 'pick', a: 'ozbegim', q: 4 }, { do: 'drop', a: 'asaka' }] },
  { n: 'Shahrixon bozori', d: "Asakadan odamlarni olib, Shahrixon bozoriga yetkazing.", pay: 14e6, st: [{ do: 'pick', a: 'asaka', q: 4 }, { do: 'drop', a: 'shahrixon' }] },
  { n: 'Paxtaobodga mehmon', d: "To'yga kechikmoqchi emas: vokzaldan Paxtaobodga olib boring.", pay: 16e6, st: [{ do: 'pick', a: 'vokzal', q: 4 }, { do: 'drop', a: 'paxtaobod', t: 1.3 }] },
  { n: 'Marhamat yo‘li', d: "Bemor qariyani Marhamatdagi uyiga ehtiyot qilib yetkazing.", pay: 18e6, noHit: 1, st: [{ do: 'pick', a: 'shifo', q: 2 }, { do: 'drop', a: 'marhamat' }] },
  { n: 'Xonobodga dam olishga', d: "Eng uzoq reys: oilani Xonobodga olib boring.", pay: 3e7, st: [{ do: 'pick', a: 'hotel', q: 4 }, { do: 'drop', a: 'xonobod' }] },
  ...HIK,
]; export const HB = 20;
