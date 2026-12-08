'use strict';
// Javni test v2 (bez privatnih tekstova): podaci, poreklo elemenata, opsezi i račun svetla.
// Doslovnost citata nad izvornim tekstom proverava generator u Svemiru (napravi_v2.cjs) i upisuje `doslovno`.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { pathToFileURL } = require('url');
const K = path.join(__dirname, '..');
let ok = 0, ne = 0;
const a = (u, m) => { if (!u) throw new Error(m || 'nije tačno'); };
(async () => {
  const t = async (ime, f) => { try { await f(); ok++; console.log('ok - ' + ime); } catch (e) { ne++; console.log('NE - ' + ime + ' :: ' + e.message); } };
  const J = fs.readFileSync(path.join(K, 'data', 'lab.json'), 'utf8'), lab = JSON.parse(J), S = lab.soba;
  const src = fs.readFileSync(path.join(K, 'src', 'lab.js'), 'utf8');
  await t('SHA-256 lab.json odgovara zapisu', () => a(fs.readFileSync(path.join(K, 'data', 'lab.json.sha256'), 'utf8').startsWith(crypto.createHash('sha256').update(J).digest('hex'))));
  await t('lab.js nosi iste podatke kao lab.json', () => a(fs.readFileSync(path.join(K, 'data', 'lab.js'), 'utf8').includes('export const LAB = ' + J + ';')));
  const citati = [...lab.elementi.flatMap((e) => e.citati || []), ...lab.obrasci.flatMap((o) => o.dokazi), ...lab.pravilaMedija.dokazi];
  await t(`svaki citat (${citati.length}): doslovan, do 260 znakova, izvor sa linkom, SHA teksta`, () => {
    for (const c of citati) { a(c.doslovno === true, 'nije doslovan: ' + c.citat); a(c.citat.length <= 260, 'predug'); a(lab.izvori[c.izvor] && lab.izvori[c.izvor].url, 'bez linka: ' + c.izvor); a(/^[0-9a-f]{64}$/.test(c.txtSha256), 'bez SHA'); }
  });
  await t('svaki element ima jedan od četiri statusa; izmereno ima citat; nepoznato ima razlog', () => {
    for (const e of lab.elementi) {
      a(lab.statusi[e.status], e.id + ': status ' + e.status);
      if (e.status === 'izmereno') a((e.citati || []).length > 0, e.id + ' bez citata');
      if (e.status === 'nepoznato') a(lab.razlozi[e.razlog], e.id + ' bez razloga');
      if (e.status === 'pretpostavka' || e.status === 'izvedeno') a(e.napomena, e.id + ' bez objašnjenja');
    }
  });
  await t('zbir statusa odgovara elementima', () => { const z = {}; for (const e of lab.elementi) z[e.status] = (z[e.status] || 0) + 1; for (const k of Object.keys(lab.statusi)) a((z[k] || 0) === (lab.zbir[k] || 0), k); });
  await t('nijedan nivo visine ne leži u prekidu skale; start je izmeren nivo', () => {
    const niv = S.visina.nivoi.map((n) => n.v);
    for (const v of niv) for (const [x, y] of S.visina.praznine) a(!(v > x + 1e-9 && v < y - 1e-9), 'nivo u praznini: ' + v);
    a(niv.includes(S.visina.start)); a(S.plafon.merenoNaVisinama.every((v) => niv.includes(v)));
  });
  await t('svaki nivo visine stoji kao broj u citatima elementa visina', () => {
    const s = lab.elementi.find((e) => e.id === 'visina').citati.map((c) => c.citat).join(' ');
    const brojevi = (s.match(/\d+\.\d+/g) || []).map(Number);
    for (const n of S.visina.nivoi) a(brojevi.some((b) => Math.abs(b - n.v) < 1e-9), 'nema ' + n.v);
  });
  await t('luminanse, oko, ugao, stub i tlocrt stoje u citatima svojih elemenata', () => {
    const cit = (id) => lab.elementi.find((e) => e.id === id).citati.map((c) => c.citat).join(' ');
    a(cit('lum-zadnji').includes('13.02') && cit('lum-bocni').includes('9.48') && cit('lum-pod').includes('2.88'));
    a(cit('lum-plafon').includes('17.51') && cit('lum-plafon').includes('1.05'));
    a(cit('oko-visina').includes('1.70') && cit('oko-polozaj').includes('20 cm') && cit('ugao').includes('66°') && cit('ugao').includes('52°') && cit('stub').includes('30 cm') && cit('tlocrt').includes('4.50') && cit('tlocrt').includes('6.00'));
    a(Math.abs(S.luminanse.zadnji - 13.02) < 1e-9 && Math.abs(S.luminanse.bocni - 9.48) < 1e-9 && Math.abs(S.luminanse.pod - 2.88) < 1e-9 && S.oko.visina === 1.7 && S.vidniUgao.h === 66 && S.vidniUgao.v === 52 && S.stub.sirina === 0.3);
  });
  await t('sedmica 5: 4 luminanse × 5 temperatura boje, kao u izvoru', () => a(S.sedmica5.luminansaZida.nivoi.join() === '12,36,72,120' && S.sedmica5.cct.nivoi.join() === '2500,3075,4000,5715,10000'));
  await t('svaki obrazac: nalaz, medij, dokazi i spisak nepoznatog', () => { for (const o of lab.obrasci) a(o.nalaz && o.medij && o.dokazi.length && o.nepoznato.length, o.id); });
  await t('interfejs ne zakucava nivoe mimo podataka', () => a(!/\[2\.3|2\.9, ?3|\[12, ?36|\[2500/.test(src) && /S\.visina\.nivoi/.test(src) && /S\.sedmica5\.cct\.nivoi/.test(src)));
  await t('nema privatnih tragova (putanje tekstova, sesije, lokalni disk)', () => {
    const svi = J + src + fs.readFileSync(path.join(K, 'index.html'), 'utf8') + fs.readFileSync(path.join(K, 'src', 'radiozitet.js'), 'utf8');
    a(!/txtRelPath|data\/sessions|talas\d|svemir\.chat|C:\/|\.txt"/i.test(svi), 'nađen privatni trag');
  });
  const R = await import(pathToFileURL(path.join(K, 'src', 'radiozitet.js')).href);
  const jednako = { pod: 0.5, plafon: 0.5, zadnji: 0.5, prednji: 0.5, levi: 0.5, desni: 0.5 };
  await t('račun svetla čuva energiju (|greška| < 1 %) na tri visine', () => {
    for (const H of [2.3, 3.0, 3.5]) { const m = R.napraviMrezu(S.sirina, S.dubina, H, S.prikaz.poljeMreze), F = R.faktoriOblika(m); const b = R.bilansEnergije(m, F, jednako); a(Math.abs(b.greska) < 0.01, `H=${H}: ${(b.greska * 100).toFixed(2)} %`); }
  });
  await t('srednje luminanse površina u prikazu = izmerene (±0,5 %); prelaz na zadnjem zidu blag', () => {
    const m = R.napraviMrezu(S.sirina, S.dubina, 3.0, S.prikaz.poljeMreze), F = R.faktoriOblika(m);
    const cilj = { plafon: 17.51, zadnji: S.luminanse.zadnji, bocni: S.luminanse.bocni, pod: S.luminanse.pod };
    const L = R.ublazi(m, R.uklopiLuminanse(m, F, cilj).L, S.prikaz.jacinaPrelaza);
    for (const [id, g] of [['plafon', 'plafon'], ['zadnji', 'zadnji'], ['levi', 'bocni'], ['desni', 'bocni'], ['pod', 'pod']]) a(Math.abs(R.srednja(m, L, id) / cilj[g] - 1) < 0.005, id + ' ' + R.srednja(m, L, id));
    const z = m.pov.zadnji; let mn = 1e9, mx = 0; for (let i = z.start; i < z.start + z.n; i++) { mn = Math.min(mn, L[i]); mx = Math.max(mx, L[i]); }
    a(mx / mn > 1.02 && mx / mn < 1.35, 'odnos najsvetlije i najtamnije tačke zadnjeg zida: ' + (mx / mn).toFixed(2));
  });
  await t('sedmica 5: srednja luminansa zidova = zadata na sva četiri nivoa (±0,5 %)', () => {
    const m = R.napraviMrezu(S.sirina, S.dubina, 3.0, S.prikaz.poljeMreze), F = R.faktoriOblika(m), q = S.prikaz.refleksijeSedmica5;
    for (const c of S.sedmica5.luminansaZida.nivoi) {
      const L = R.ublazi(m, R.zadajLuminansuZida(m, F, { pod: q.pod, plafon: q.plafon, zadnji: q.zid, prednji: q.zid, levi: q.zid, desni: q.zid }, c).L, S.prikaz.jacinaPrelaza);
      let z = 0, n = 0; for (const id of ['zadnji', 'levi', 'desni']) { const s = m.pov[id]; z += R.srednja(m, L, id) * s.n * s.A; n += s.n * s.A; }
      a(Math.abs(z / n / c - 1) < 0.005, c + ' → ' + (z / n).toFixed(2));
    }
  });
  await t('temperatura boje: 2500 K crvenija od 10 000 K, luminansa jedinična', () => {
    const t1 = R.cctULinearniSRGB(2500).rgb, t2 = R.cctULinearniSRGB(10000).rgb; a(t1[0] / t1[2] > 5 && t2[2] > t2[0]);
    for (const c of [t1, t2]) a(Math.abs(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] - 1) < 0.02);
  });
  console.log(`\n${ok}/${ok + ne} prolazi`); process.exitCode = ne ? 1 : 0;
})();
