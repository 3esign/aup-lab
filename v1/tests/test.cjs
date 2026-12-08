'use strict';
// Javni test laba (bez privatnih tekstova): podaci, opsezi i doslednost lab.js ↔ lab.json.
// Doslovnost citata nad izvornim tekstom proverava generator u Svemiru (napravi_lab.cjs).
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const D = path.join(__dirname, '..', 'data');
let ok = 0, ne = 0;
const t = (ime, f) => { try { f(); ok++; console.log('ok - ' + ime); } catch (e) { ne++; console.log('NE - ' + ime + ' :: ' + e.message); } };
const a = (u, m) => { if (!u) throw new Error(m); };
const J = fs.readFileSync(path.join(D, 'lab.json'), 'utf8');
const lab = JSON.parse(J);
t('SHA-256 lab.json odgovara zapisu', () => a(fs.readFileSync(path.join(D, 'lab.json.sha256'), 'utf8').startsWith(crypto.createHash('sha256').update(J).digest('hex'))));
t('lab.js nosi iste podatke kao lab.json', () => a(fs.readFileSync(path.join(D, 'lab.js'), 'utf8').includes('export const LAB = ' + J + ';'), 'lab.js nije regenerisan'));
const dokazi = lab.tvrdnje.flatMap((x) => x.dokazi);
t('svaki dokaz: doslovan, ≤260 znakova, ima izvor i DOI/URL', () => {
  for (const d of dokazi) { a(d.doslovno === true, d.izvor.id + ' nije doslovan'); a(d.citat.length <= 260, d.izvor.id + ' predug'); a(d.izvor.url, d.izvor.id + ' bez linka'); }
});
t('svaka kontrola ima izvor i citat iz kojeg je opseg', () => { for (const [k, v] of Object.entries(lab.kontrole)) a(v.izvor && v.izvorCitat, k); });
t('start vrednosti su unutar izmerenog opsega', () => {
  for (const [k, v] of Object.entries(lab.kontrole)) a(v.vrednosti ? v.vrednosti.includes(v.start) : v.start >= v.min && v.start <= v.max, k);
});
t('F1 pokriva T1, T2, T4, T5, T9', () => a(['T1', 'T2', 'T4', 'T5', 'T9'].every((id) => lab.tvrdnje.some((x) => x.id === id))));
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'lab.js'), 'utf8');
t('UI ne zakucava opsege mimo podataka (min/max dolaze iz LAB)', () => a(!/type: 'range'[^)]*min: [0-9]/.test(src) && /k\.min/.test(src) && /k\.max/.test(src)));
t('nema privatnih tragova (txt putanje, imena sesija, svemir.chat)', () => {
  const svi = J + src + fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  a(!/txtRelPath|data\/sessions|svemir\.chat|C:\//i.test(svi), 'nađen privatni trag');
});
console.log(`\n${ok}/${ok + ne} prolazi`); process.exitCode = ne ? 1 : 0;
