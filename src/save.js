import { randomPlate, CARS } from './cars.js';
export const BHM = 440000, REAL = 0.25; // o'yindagi mashina narxi haqiqiysidan 4 baravar arzon
export const fmt = n => (n < 0 ? '−' : '') + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const L = (av, o) => ({ av: av, h: 1, ...o });
export const OUTFITS = [
  { id: 'oddiy', n: "Ko'k ko'ylak", price: 0, look: L('Male_Adult_08') },
  { id: 'sport', n: 'Sport kiyimi va kepka', price: 6e5, look: L('Male_Adult_17') },
  { id: 'terma', n: 'Terma jamoa sportivkasi', price: 9e5, look: L('Male_Adult_10', { top: '#2f7fd6' }) },
  { id: 'milliy', n: "Do'ppi va oq ko'ylak", price: 12e5, look: L('Male_Adult_14', { top: '#ffffff', pan: '#23262c', doppi: 1 }) },
  { id: 'kostyum', n: 'Kostyum', price: 35e5, look: L('Business_Male_02') },
  { id: 'choparqa', n: "Qora ko'ylak va jinsi", price: 48e4, look: L('Male_Adult_11') },
  { id: 'chopon', n: "Do'ppi va katak pidjak", price: 25e5, look: L('Male_Adult_02', { doppi: 1 }) },
  { id: 'oltin', n: 'Biznes kostyum', price: 15e6, look: L('Business_Male_06') },
  { id: 'jilet', n: 'Jaket va jinsi', price: 14e5, look: L('Male_Adult_05') },
  { id: 'qiz3', n: 'Jinsi va futbolka', price: 0, look: L('Female_Adult_08') },
  { id: 'qiz1', n: 'Pushti jaket', price: 9e5, look: L('Female_Adult_05') },
  { id: 'qiz2', n: "Ro'mol va uzun ko'ylak", price: 14e5, look: L('Female_Adult_06') },
  { id: 'qiz4', n: 'Ish kostyumi', price: 3e6, look: L('Business_Female_03') }];
export const lookOf = id => (OUTFITS.find(o => o.id === id) || OUTFITS[0]).look;
const KEY = 'damas33'; export const S = { v: 1, id: Math.random().toString(36).slice(2) + Date.now().toString(36), name: '', money: 1e7, cars: [], cur: 0, fit: 'oddiy', fits: ['oddiy', 'qiz3'], plates: [], fines: [], mis: 0, hik: 0, dop: [], trips: 0, km: 0, hour: 8.5, day: 1, set: { q: 'auto', wx: 'real', snd: true, cam: 0, sens: 1 } };
export function load() { try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) { Object.assign(S, o, { set: { ...S.set, ...o.set } }); return !!o.name; } } catch { } return false; }
/** Fayldan tiklash: faqat to'g'ri qiymatlar olinadi */
export function tiklash(o) { if (!o || o.v !== 1 || !Array.isArray(o.cars) || !o.cars.length) return false; const n = {}; for (const k of ['money', 'cur', 'mis', 'hik', 'trips', 'km', 'hour', 'day', 'pm', 'tez', 'drift', 'qil', 'poy', 'osh', 'ishN', 'foyda', 'qochdi']) if (Number.isFinite(o[k])) n[k] = o[k]; const cars = o.cars.filter(c => CARS[c?.type] && /^60 [A-Z] \d{3} [A-Z]{2}$/.test(c.plate) && /^#[0-9a-f]{6}$/i.test(c.color)).slice(0, 40).map(c => ({ type: c.type, plate: c.plate, color: c.color, dmg: Math.min(100, Math.max(0, +c.dmg || 0)), tn: Array.isArray(c.tn) ? [0, 1, 2].map(i => Math.min(3, Math.max(0, c.tn[i] | 0))) : undefined })); if (!cars.length) return false; const son = (l, m) => Array.isArray(l) ? [...new Set(l.filter(v => Number.isInteger(v) && v >= 0 && v < m))] : [], soz = q => Object.fromEntries(Object.entries(q || {}).filter(([k, v]) => /^[a-z]{1,10}$/.test(k) && Number.isFinite(v))); const fits = OUTFITS.map(f => f.id).filter(i => o.fits?.includes?.(i) || i === 'oddiy' || i === 'qiz3');
  Object.assign(S, n, { cars, cur: Math.min(cars.length - 1, Math.max(0, n.cur | 0)), name: String(o.name || 'Haydovchi').slice(0, 18), id: /^[a-z0-9]{10,40}$/.test(o.id) ? o.id : S.id, fits, fit: fits.includes(o.fit) ? o.fit : 'oddiy', dop: son(o.dop, 33), yu: son(o.yu, 60), mis: Math.min(20, Math.max(0, n.mis | 0)), hik: Math.min(10, Math.max(0, n.hik | 0)), biz: soz(o.biz), rek: soz(o.rek), ish: soz(o.ish), kn: soz(o.kn), fines: [], qong: Array.isArray(o.qong) ? o.qong.filter(q => /^[a-z0-9]{1,8}$/.test(q)) : [] }); save(); return true; }
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } }; export const wipe = () => localStorage.removeItem(KEY);
export function platePrice(p) { const d = p.split(' ')[2], l = p[3] + (p.split(' ')[3] || ''), [a, b, c] = d; let v = 1e6; if (a === b && b === c) v = 25e6; else if (d.startsWith('00') || d.endsWith('00')) v = 12e6; else if (a === c) v = 6e6; else if (+b === +a + 1 && +c === +b + 1 || +b === +a - 1 && +c === +b - 1) v = 5e6; else if (a === b || b === c) v = 3e6; if (l[0] === l[1] && l[1] === l[2]) v *= 1.6; else if (l[1] === l[2]) v *= 1.2; return Math.round(v / 1e5) * 1e5; }
export const api = async (q, o) => { const r = await fetch('api.php?' + new URLSearchParams(q), o); return r.json(); };
export const newCar = (type, plate = randomPlate(), color = '#f4f4f2') => ({ type, plate, color, dmg: 0 });
