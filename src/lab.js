/*
 * lab.js — AUP Lab F1: soba sa visinom i svetlom + panel dokaza.
 * Svi opsezi, tvrdnje i citati dolaze iz data/lab.js (generiše ga napravi_lab.cjs iz police).
 * Prikaz je relativan (pravilo T9): ekran čuva poređenje, ne apsolutne mere.
 */
import * as THREE from 'three';
import { LAB } from '../data/lab.js';

const K = LAB.kontrole;
const TV = Object.fromEntries(LAB.tvrdnje.map((t) => [t.id, t]));
const url = new URLSearchParams(location.search);
const E2E = url.get('e2e') === '1';

const stanje = {
  sedmica: url.get('sedmica') === '5' ? '5' : '2',
  visina: K.visina.start,
  svetlinaPovrsina: K.svetlinaPovrsina.start,
  luminansaZida: K.luminansaZida.start,
  cct: K.cct.start,
  lux: K.lux.start,
  mit: false,
};

/* ---------- scena ---------- */
const SIRINA = 4.5, DUBINA = 6.0, OKO = 1.6; // tlocrt kao u Oberfeld i Hecht 2010 (PSY-P-94)
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: E2E });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
const platno = document.getElementById('platno');
platno.appendChild(renderer.domElement);
const scena = new THREE.Scene();
scena.background = new THREE.Color(0x1a1a1a);
const kamera = new THREE.PerspectiveCamera(68, 1, 0.05, 50);
kamera.rotation.order = 'YXZ';
kamera.position.set(0, OKO, DUBINA / 2 - 0.35);

const matZid = new THREE.MeshLambertMaterial({ color: 0xffffff });
const matPlafon = new THREE.MeshLambertMaterial({ color: 0xffffff });
const matPod = new THREE.MeshLambertMaterial({ color: 0x7d6e5c });
const soba = new THREE.Group();
scena.add(soba);
const pod = new THREE.Mesh(new THREE.PlaneGeometry(SIRINA, DUBINA), matPod);
pod.rotation.x = -Math.PI / 2;
soba.add(pod);
const plafon = new THREE.Mesh(new THREE.PlaneGeometry(SIRINA, DUBINA), matPlafon);
plafon.rotation.x = Math.PI / 2;
soba.add(plafon);
const zidovi = [
  { w: SIRINA, x: 0, z: -DUBINA / 2, ry: 0 }, { w: SIRINA, x: 0, z: DUBINA / 2, ry: Math.PI },
  { w: DUBINA, x: -SIRINA / 2, z: 0, ry: Math.PI / 2 }, { w: DUBINA, x: SIRINA / 2, z: 0, ry: -Math.PI / 2 },
].map((z) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(z.w, 1), matZid);
  m.position.set(z.x, 0.5, z.z); m.rotation.y = z.ry; soba.add(m); return m;
});
// galerijski predmeti (fiksni u svakoj varijanti — menja se samo osobina sobe)
const matRam = new THREE.MeshLambertMaterial({ color: 0x2a2724 });
const slike = [[-SIRINA / 2 + 0.02, -1.2, Math.PI / 2, 0x6d8a96], [-SIRINA / 2 + 0.02, 1.0, Math.PI / 2, 0xb0805a],
  [SIRINA / 2 - 0.02, -0.2, -Math.PI / 2, 0x8c9a6a], [0, -DUBINA / 2 + 0.02, 0, 0x9b6b7a]];
for (const [x, z, ry, boja] of slike) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.75, 0.03), matRam));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.65), new THREE.MeshLambertMaterial({ color: boja }));
  p.position.z = 0.016; g.add(p);
  g.position.set(x, 1.5, z); g.rotation.y = ry; soba.add(g);
}
const klupa = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.45, 0.45), new THREE.MeshLambertMaterial({ color: 0x5a4a3a }));
klupa.position.set(0, 0.225, -0.6); soba.add(klupa);
// figura za razmeru: 1,75 m
const figura = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.35, 4, 12), new THREE.MeshLambertMaterial({ color: 0x8f8f8f }));
figura.position.set(1.3, 0.875, -1.8); soba.add(figura);

const hemi = new THREE.HemisphereLight(0xffffff, 0x3a3128, 1);
const amb = new THREE.AmbientLight(0xffffff, 1);
const stoSvetlo = new THREE.PointLight(0xffffff, 1, 0, 1.6);
scena.add(hemi, amb, stoSvetlo);

/* CCT → RGB (Tanner Helland aproksimacija; samo za prikaz) */
function kelvinURgb(k) {
  const t = k / 100; let r, g, b;
  if (t <= 66) { r = 255; g = 99.4708025861 * Math.log(t) - 161.1195681661; }
  else { r = 329.698727446 * Math.pow(t - 60, -0.1332047592); g = 288.1221695283 * Math.pow(t - 60, -0.0755148492); }
  b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  const c = (v) => Math.max(0, Math.min(255, v)) / 255;
  return new THREE.Color(c(r), c(g), c(b));
}

function primeni() {
  const h = stanje.visina;
  plafon.position.y = h;
  for (const z of zidovi) { z.scale.y = h; z.position.y = h / 2; }
  // svetlo/tamno sivo kao u von Castell i Hecht 2017 (Y≈17,5 vs ≈1 cd/m² na plafonu) — ovde samo relativno
  const refl = stanje.svetlinaPovrsina === 'svetlo' ? 0.82 : 0.28;
  matZid.color.setScalar(refl);
  matPlafon.color.setScalar(stanje.svetlinaPovrsina === 'svetlo' ? 0.9 : 0.3);
  // opažena svetlina prati luminansu zida po Stivensu (b = 0,33; PSY-P-204) → relativan prikaz
  const opazeno = Math.pow(stanje.luminansaZida / 120, 0.33);
  const boja = kelvinURgb(stanje.cct);
  hemi.color.copy(boja); hemi.groundColor.copy(boja).multiplyScalar(0.7); amb.color.copy(boja); stoSvetlo.color.copy(boja);
  hemi.intensity = 2.2 * opazeno;
  amb.intensity = 0.9 * opazeno;
  stoSvetlo.intensity = stanje.lux >= 1000 ? 6 : 1.5;
  stoSvetlo.position.set(0, h - 0.25, -0.6);
}

/* ---------- pogled ---------- */
let yaw = 0, pitch = -0.05, drag = null;
renderer.domElement.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; renderer.domElement.setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener('pointerup', () => { drag = null; });
renderer.domElement.addEventListener('pointermove', (e) => {
  if (!drag) return;
  yaw -= (e.clientX - drag[0]) * 0.004;
  pitch = Math.max(-1.3, Math.min(1.3, pitch - (e.clientY - drag[1]) * 0.004));
  drag = [e.clientX, e.clientY];
});
function velicina() {
  const w = platno.clientWidth || innerWidth, h = platno.clientHeight || innerHeight;
  renderer.setSize(w, h, false); kamera.aspect = w / h; kamera.updateProjectionMatrix();
}
addEventListener('resize', velicina);
function crtaj() {
  kamera.rotation.set(pitch, yaw, 0);
  renderer.render(scena, kamera);
}
renderer.setAnimationLoop(crtaj);

/* ---------- kontrole ---------- */
const fmt = (x, d = 2) => x.toLocaleString('sr-Latn', { minimumFractionDigits: d, maximumFractionDigits: d });
const el = (tag, attrs = {}, ...deca) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === 'text' ? (n.textContent = v) : n.setAttribute(k, v);
  for (const d of deca) if (d) n.append(d);
  return n;
};
function klizac(kljuc, naslov, prikaz) {
  const k = K[kljuc];
  const diskretno = !!k.vrednosti;
  const inp = el('input', { type: 'range', id: 'k-' + kljuc, min: diskretno ? 0 : k.min, max: diskretno ? k.vrednosti.length - 1 : k.max, step: diskretno ? 1 : k.korak });
  inp.value = diskretno ? k.vrednosti.indexOf(stanje[kljuc]) : stanje[kljuc];
  const out = el('output', { text: prikaz(stanje[kljuc]) });
  inp.addEventListener('input', () => {
    stanje[kljuc] = diskretno ? k.vrednosti[+inp.value] : +inp.value;
    out.textContent = prikaz(stanje[kljuc]); osvezi();
  });
  const opseg = diskretno ? `izmereni nivoi: ${k.vrednosti.join(' · ')} ${k.jedinica}` : `izmeren opseg: ${fmt(k.min, k.min % 1 ? 2 : 0)}–${fmt(k.max, k.max % 1 ? 2 : 0)} ${k.jedinica}`;
  return el('div', { class: 'kontrola' }, el('label', { for: inp.id }, el('span', { text: naslov }), out), inp,
    el('div', { class: 'opseg', text: `${opseg} · izvor ${k.izvor[0]}` }));
}
function dugmad(naslov, opcije, uzmi, postavi) {
  const box = el('div', { class: 'dugmad' });
  for (const [v, txt] of opcije) {
    const b = el('button', { type: 'button', 'data-v': String(v), text: txt });
    b.addEventListener('click', () => { postavi(v); osvezi(); });
    box.append(b);
  }
  const osvezDugmad = () => box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === String(uzmi()))));
  osvezDugmad(); box.osvezi = osvezDugmad;
  return el('div', { class: 'kontrola' }, el('label', {}, el('span', { text: naslov })), box);
}

const kontrole = document.getElementById('kontrole');
const dugmeSet = [];
function nacrtajKontrole() {
  kontrole.replaceChildren(); dugmeSet.length = 0;
  if (stanje.sedmica === '2') {
    kontrole.append(klizac('visina', 'Visina plafona', (v) => fmt(v) + ' m'));
    const d = dugmad('Plafon i zidovi', [['tamno', 'tamnosivo'], ['svetlo', 'svetlosivo']], () => stanje.svetlinaPovrsina, (v) => { stanje.svetlinaPovrsina = v; });
    kontrole.append(d); dugmeSet.push(d.querySelector('.dugmad'));
  } else {
    kontrole.append(klizac('luminansaZida', 'Luminansa zida', (v) => v + ' cd/m²'));
    kontrole.append(klizac('cct', 'Temperatura boje svetla (CCT)', (v) => v + ' K'));
    kontrole.append(klizac('lux', 'Osvetljenost (horizontalna)', (v) => v + ' lx'));
    const d = dugmad('Prikaz', [[false, 'nalaz'], [true, 'mit: Kruithofova kriva']], () => stanje.mit, (v) => { stanje.mit = v; });
    kontrole.append(d); dugmeSet.push(d.querySelector('.dugmad'));
  }
}

/* ---------- panel dokaza ---------- */
const klasaSnage = (s) => (/protiv/.test(s) ? 'protiv' : /^jako/.test(s) ? 'jako' : 'umereno');
function blokTvrdnje(id, ...sadrzaj) {
  const t = TV[id];
  const det = el('details', {}, el('summary', { text: `Izvori i doslovni citati (${t.dokazi.length})` }));
  for (const d of t.dokazi) {
    const iz = d.izvor;
    const link = iz.url ? el('a', { href: iz.url, target: '_blank', rel: 'noopener', text: iz.doi ? 'doi:' + iz.doi : 'izvor' }) : null;
    const meta = el('div', { class: 'meta' }, `${iz.oznaka} · ${iz.id} `, link);
    for (const m of iz.medij) meta.append(el('span', { class: 'cip', text: m }));
    det.append(el('div', { class: 'dokaz' }, el('div', { text: d.objasnjenje }), el('q', { lang: 'en', text: d.citat }), meta));
  }
  return el('article', { class: 'tvrdnja', 'data-tvrdnja': id },
    el('h2', {}, el('span', { text: `${id} · ${t.promenljiva}` }), el('span', { class: 'snaga ' + klasaSnage(t.snaga), text: t.snaga })),
    el('p', { text: t.tvrdnja }), ...sadrzaj, det);
}
const status = (txt, mit = false) => el('div', { class: 'status' + (mit ? ' mit' : ''), 'data-status': '1', text: txt });
const dvoje = (soba, ja) => el('div', { class: 'dvoje' }, el('div', {}, el('b', { text: 'Kakva je soba (ocena)' }), soba), el('div', {}, el('b', { text: 'Kako se osećam (stanje)' }), ja));

function mrezaMita() {
  // šematski prikaz: ose lux × CCT, tačke = stvarno ispitane kombinacije (PSY-P-202, PSY-P-205)
  const c = el('canvas', { id: 'mreza', width: 520, height: 260 });
  const g = c.getContext('2d');
  const X = (k) => 50 + (Math.log(k / 2500) / Math.log(10000 / 2500)) * 450;
  const Y = (lx) => 230 - (Math.log(lx / 50) / Math.log(2000 / 50)) * 210;
  g.font = '12px system-ui'; g.fillStyle = '#6b665d';
  g.fillText('CCT (K) →', 440, 255); g.save(); g.translate(14, 150); g.rotate(-Math.PI / 2); g.fillText('osvetljenost (lx) →', 0, 0); g.restore();
  for (const k of [2500, 4000, 6500, 10000]) g.fillText(String(k), X(k) - 14, 248);
  for (const lx of [100, 1000]) g.fillText(String(lx), 18, Y(lx) + 4);
  if (stanje.mit) {
    g.fillStyle = 'rgba(154,59,46,.18)';
    g.beginPath(); g.moveTo(X(2500), Y(60)); g.lineTo(X(2500), Y(300)); g.lineTo(X(10000), Y(2000)); g.lineTo(X(10000), Y(500)); g.closePath(); g.fill();
    g.fillStyle = '#9a3b2e'; g.fillText('„ugodna zona“ po mitu (šematski)', X(3200), Y(700));
  }
  const tacke = [[3000, 100], [3000, 1000], [6500, 100], [6500, 1000], [2700, 100], [2700, 1000]];
  g.fillStyle = '#2f5d62';
  for (const [k, lx] of tacke) { g.beginPath(); g.arc(X(k), Y(lx), 5, 0, 7); g.fill(); }
  g.strokeStyle = '#1f1d1a'; g.lineWidth = 2;
  g.beginPath(); g.arc(X(stanje.cct), Y(stanje.lux), 9, 0, 7); g.stroke();
  return c;
}

const dokazi = document.getElementById('dokazi');
function nacrtajDokaze() {
  const s = stanje, blokovi = [];
  if (s.sedmica === '2') {
    const prag = Math.round(0.03 * s.visina * 100);
    blokovi.push(blokTvrdnje('T1',
      status(`Na ${fmt(s.visina)} m prag razlikovanja je oko ${prag} cm (≈3% visine). Promena svetline plafona i zidova pomera opaženu visinu za svega 1,4–4,5 cm, dakle ispod tog praga.`)));
    const nisko = s.visina <= 2.4 + 1e-9;
    blokovi.push(blokTvrdnje('T2',
      status(nisko ? 'Na ~2,4 m i niže: ocena sobe pada (izvori to beleže na najnižoj visini).' : 'Iznad ~2,4 m izvori ne beleže pad ocene sobe.'),
      dvoje(nisko ? 'pada' : 'bez pada', 'mirno: izvori ne beleže pomeranje raspoloženja u ovom opsegu')));
  } else {
    const L = s.luminansaZida;
    const tl = L < 72 ? `Na ${L} cd/m² sklonost još raste sa svetlinom zida.` : L === 72 ? 'Na 72 cd/m² sklonost je pri vrhu (najpoželjnija scena: 72 cd/m², 4000 K).' : 'Iznad ~72 cd/m² sklonost više ne raste (zasićenje).';
    const tc = s.cct < 4000 ? `${s.cct} K: ispod vrha; sklonost raste od 2500 ka 4000 K.` : s.cct <= 5715 ? `${s.cct} K: u vrhu sklonosti (4000–5700 K).` : `${s.cct} K: iznad izmerenog vrha; izvori ovde ne tvrde dalji rast.`;
    blokovi.push(blokTvrdnje('T4', status(`${tl} ${tc}`),
      dvoje('svetliji zid → viša ocena privlačnosti', 'bez pomaka: PAD emocije i zadaci nepromenjeni')));
    blokovi.push(blokTvrdnje('T5',
      stanje.mit
        ? status(`MIT: „Pri slabom svetlu je ugodno toplo, pri jakom hladno.“ Tvoja tačka: ${s.lux} lx, ${s.cct} K. Kontrolisani ogledi u stvarnoj sobi tu interakciju ne nalaze.`, true)
        : status(`NALAZ: nema interakcije jačine i CCT. Kombinacija ${s.lux} lx × ${s.cct} K nije „ugodnija“ ili „neugodnija“ po tom pravilu.`),
      mrezaMita()));
  }
  blokovi.push(blokTvrdnje('T9', status('Ovaj prikaz čuva redosled (soba A svetlija/viša od sobe B), ali ne stvarne cd/m² ni metre: tvoj ekran nije kalibrisan, a u VR se dubina procenjuje kraće.')));
  dokazi.replaceChildren(...blokovi);
}

/* ---------- sedmice ---------- */
const tabovi = document.querySelectorAll('#sedmice button');
tabovi.forEach((b) => b.addEventListener('click', () => { stanje.sedmica = b.dataset.sedmica; nacrtajKontrole(); osvezi(); }));
function osvezi() {
  tabovi.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.sedmica === stanje.sedmica)));
  dugmeSet.forEach((d) => d.osvezi());
  primeni(); nacrtajDokaze();
}
document.getElementById('verzija').textContent = `podaci ${LAB.verzija} · ${LAB.generisano}`;
nacrtajKontrole(); velicina(); osvezi();

/* ---------- e2e: stvarni događaji na kontrolama, rezultat u DOM ---------- */
if (E2E) {
  const svetlinaPiksela = () => {
    crtaj(); const gl = renderer.getContext(); const px = new Uint8Array(4);
    gl.readPixels(Math.floor(gl.drawingBufferWidth / 2), Math.floor(gl.drawingBufferHeight * 0.7), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return px[0] + px[1] + px[2];
  };
  const postavi = (id, v) => { const i = document.getElementById(id); i.value = v; i.dispatchEvent(new Event('input')); };
  const r = { greske: [] };
  try {
    postavi('k-visina', 2.30);
    r.nisko = document.querySelector('[data-tvrdnja=T2] .status').textContent;
    postavi('k-visina', 3.50);
    r.visoko = document.querySelector('[data-tvrdnja=T2] .status').textContent;
    r.visinaGranica = { min: document.getElementById('k-visina').min, max: document.getElementById('k-visina').max };
    document.querySelector('#sedmice [data-sedmica="5"]').click();
    postavi('k-luminansaZida', 0); r.piksel12 = svetlinaPiksela();
    postavi('k-luminansaZida', 3); r.piksel120 = svetlinaPiksela();
    postavi('k-cct', 4500); r.cctStatus = document.querySelector('[data-tvrdnja=T4] .status').textContent;
    document.querySelector('.dugmad [data-v="true"]').click();
    r.mit = document.querySelector('[data-tvrdnja=T5] .status').textContent;
    r.medij = document.getElementById('medij').textContent;
    r.citataUDom = document.querySelectorAll('.dokaz q').length;
  } catch (e) { r.greske.push(String(e)); }
  const s = document.createElement('script'); s.type = 'application/json'; s.id = 'e2e-json';
  s.textContent = JSON.stringify(r); document.body.append(s);
}
