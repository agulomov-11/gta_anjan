import { randomPlate } from './cars.js';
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
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } }; export const wipe = () => localStorage.removeItem(KEY);
export function platePrice(p) { const d = p.split(' ')[2], l = p[3] + (p.split(' ')[3] || ''), [a, b, c] = d; let v = 1e6; if (a === b && b === c) v = 25e6; else if (d.startsWith('00') || d.endsWith('00')) v = 12e6; else if (a === c) v = 6e6; else if (+b === +a + 1 && +c === +b + 1 || +b === +a - 1 && +c === +b - 1) v = 5e6; else if (a === b || b === c) v = 3e6; if (l[0] === l[1] && l[1] === l[2]) v *= 1.6; else if (l[1] === l[2]) v *= 1.2; return Math.round(v / 1e5) * 1e5; }
export const api = async (q, o) => { const r = await fetch('api.php?' + new URLSearchParams(q), o); return r.json(); };
export const newCar = (type, plate = randomPlate(), color = '#f4f4f2') => ({ type, plate, color, dmg: 0 });
