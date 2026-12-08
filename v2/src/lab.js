// AUP Lab v2 — soba rekonstruisana iz izvora. Sve mere i nivoi dolaze iz data/lab.js (generisano iz police).
// Svetlo je račun (radiozitet.js), crtanje je na zahtev: kad se ništa ne menja, nema nijednog kadra.
import * as THREE from 'three';
import { LAB } from '../data/lab.js';
import * as RAD from './radiozitet.js';

const Q = new URLSearchParams(location.search);
const S = LAB.soba, W = S.sirina, D = S.dubina, PR = S.prikaz;
const rad = (s) => (s * Math.PI) / 180;
const AK = Math.tan(rad(S.vidniUgao.h / 2)) / Math.tan(rad(S.vidniUgao.v / 2)); // odnos stranica kadra ogleda
const OKO = new THREE.Vector3(0, S.oko.visina, D + S.oko.ispredPrednjegZida);
const H5 = 3.0; // sedmica 5: soba je pozajmljena (pretpostavka), visina stoji na 3,00 m
const fmt = (x, d = 2) => Number(x).toFixed(d).replace('.', ',');
const hilj = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function el(tag, attrs = {}, ...deca) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  }
  for (const d of deca.flat()) if (d !== null && d !== undefined && d !== false) e.append(d);
  return e;
}
const greske = [];
window.addEventListener('error', (e) => greske.push(String(e.message)));
window.addEventListener('unhandledrejection', (e) => greske.push(String(e.reason)));

const nivoVisine = (v) => S.visina.nivoi.find((n) => Math.abs(n.v - v) < 1e-6);
const st = {
  sedmica: Q.get('sedmica') === '5' ? 5 : 2,
  pogled: Q.get('pogled') === 'maketa' ? 'maketa' : 'kadar',
  H: nivoVisine(parseFloat(Q.get('h'))) ? parseFloat(Q.get('h')) : S.visina.start,
  plafon: Q.get('plafon') === 'tamno' ? 'tamno' : S.plafon.start,
  L: S.sedmica5.luminansaZida.start, cct: S.sedmica5.cct.start,
  kote: Q.get('oznake') !== '0', stub: false, mit: true,
  izabran: null, jezicak: 'obrasci', filter: null,
};
const Hef = () => (st.sedmica === 2 ? st.H : H5);

// ---------- scena
const platno = $('#platno'), okno = $('#okno');
const renderer = new THREE.WebGLRenderer({ canvas: platno, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping; // ispod ~0,76 ne menja odnose, pa redosled svetlina ostaje tačan
renderer.setClearColor(0x0c0d0f, 1);
renderer.autoClear = false;
const scena = new THREE.Scene();
const kam = new THREE.PerspectiveCamera(S.vidniUgao.v, AK, 0.05, 120);

const VS = 'varying vec2 vUv; varying vec3 vW; varying vec3 vN; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }';
const SUM = `
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float sum3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
function matPovrsine() {
  return new THREE.ShaderMaterial({
    uniforms: { tL: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uBoja: { value: new THREE.Color(1, 1, 1) }, uZrno: { value: 0.07 } },
    vertexShader: VS,
    fragmentShader: `
uniform sampler2D tL; uniform vec2 uRes; uniform vec3 uBoja; uniform float uZrno;
varying vec2 vUv; varying vec3 vW;
${SUM}
float T(vec2 p){ return texture2D(tL, p / uRes).r; }
// glatko (B-splajn) čitanje mape svetla: polja računa su krupna, prelaz na ekranu mora biti neprekidan
float svetlo(vec2 uv){
  vec2 s = uv * uRes - 0.5, i = floor(s), f = fract(s), f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0, w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0, w3 = f3 / 6.0;
  vec2 g0 = w0 + w1, g1 = w2 + w3, p0 = i - 0.5 + w1 / g0, p1 = i + 1.5 + w3 / g1;
  return g0.y * (g0.x * T(vec2(p0.x, p0.y)) + g1.x * T(vec2(p1.x, p0.y))) + g1.y * (g0.x * T(vec2(p0.x, p1.y)) + g1.x * T(vec2(p1.x, p1.y)));
}
void main(){
  float L = svetlo(vUv);
  float fw = length(fwidth(vW));
  float a1 = clamp(1.0 - fw * 190.0 * 0.8, 0.0, 1.0), a2 = clamp(1.0 - fw * 46.0 * 0.8, 0.0, 1.0);
  float zr = 1.0 + uZrno * ((sum3(vW * 190.0) - 0.5) * a1 + (sum3(vW * 46.0 + 7.3) - 0.5) * a2);
  gl_FragColor = vec4(uBoja * L * zr, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += (h3(vec3(gl_FragCoord.xy, 3.7)) - 0.5) / 255.0;
}`,
  });
}
const VID = ['pod', 'plafon', 'zadnji', 'levi', 'desni'];
const P = {};
for (const id of VID) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
  const a = RAD.tacka(id, 0, 0, W, D, 3), b = RAD.tacka(id, 1, 0, W, D, 3), c = RAD.tacka(id, 0, 1, W, D, 3), n = RAD.NORMALE[id];
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const k = (e1[1] * e2[2] - e1[2] * e2[1]) * n[0] + (e1[2] * e2[0] - e1[0] * e2[2]) * n[1] + (e1[0] * e2[1] - e1[1] * e2[0]) * n[2];
  g.setIndex(k > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]); // lice gleda u sobu: spolja se zid ne crta, pa je maketa presečena
  const mat = matPovrsine(), mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false; scena.add(mesh);
  P[id] = { g, mat, mesh, tex: null };
}
function postaviGeometriju() {
  const H = Hef();
  for (const id of VID) {
    const p = P[id].g.attributes.position;
    [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([u, v], i) => { const q = RAD.tacka(id, u, v, W, D, H); p.setXYZ(i, q[0], q[1], q[2]); });
    p.needsUpdate = true;
  }
}

// stub za poređenje (izmerena širina 30 cm); boja i senka su naš dodatak, vidi elemente „stub-boja“ i „stub-visina“
const stubMat = new THREE.ShaderMaterial({
  uniforms: { uL: { value: 0.5 }, uBoja: { value: new THREE.Color(1, 1, 1) } }, vertexShader: VS,
  fragmentShader: `uniform float uL; uniform vec3 uBoja; varying vec3 vN; varying vec3 vW;
${SUM}
void main(){ vec3 n = normalize(vN); float s = 0.58 + 0.42 * max(n.z, 0.0);
  gl_FragColor = vec4(uBoja * uL * s * (1.0 + 0.05 * (sum3(vW * 46.0) - 0.5)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
});
const stub = new THREE.Mesh(new THREE.CylinderGeometry(S.stub.sirina / 2, S.stub.sirina / 2, 1, 72, 1, true), stubMat);
const senka = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, vertexShader: VS,
  fragmentShader: 'varying vec2 vUv; void main(){ float r = length(vUv - 0.5) * 2.0; gl_FragColor = vec4(0.0, 0.0, 0.0, 0.5 * smoothstep(1.0, 0.12, r)); }',
}));
senka.rotation.x = -Math.PI / 2; senka.renderOrder = 2;
scena.add(stub, senka);

// linije: puna = izmereno/izvedeno, isprekidana = pretpostavka, tačkasta = nepoznato
const SVETLA = 0xd9d5cb;
const linMat = {
  puna: new THREE.LineBasicMaterial({ color: SVETLA }), crt: new THREE.LineDashedMaterial({ color: SVETLA, dashSize: 0.14, gapSize: 0.1 }), tac: new THREE.LineDashedMaterial({ color: SVETLA, dashSize: 0.028, gapSize: 0.075 }),
  pPuna: new THREE.LineBasicMaterial({ color: 0x101114 }), mPuna: new THREE.LineBasicMaterial({ color: 0x101114 }), mCrt: new THREE.LineDashedMaterial({ color: 0x101114, dashSize: 0.12, gapSize: 0.09 }),
};
const lin = {}, seg = {};
for (const [k, m] of Object.entries(linMat)) {
  m.depthTest = false; m.depthWrite = false; m.transparent = true; m.opacity = 0.92;
  lin[k] = new THREE.LineSegments(new THREE.BufferGeometry(), m); lin[k].frustumCulled = false; lin[k].renderOrder = 10; scena.add(lin[k]); seg[k] = [];
}
const Ln = (k, a, b) => seg[k].push(a[0], a[1], a[2], b[0], b[1], b[2]);
function kota(k, a, b, t) { // mera sa crticama na krajevima
  Ln(k, a, b);
  for (const p of [a, b]) Ln(k, [p[0] - t[0], p[1] - t[1], p[2] - t[2]], [p[0] + t[0], p[1] + t[1], p[2] + t[2]]);
}
function krug(k, x, y, z, r, n = 40) { for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI; Ln(k, [x + r * Math.cos(a), y, z + r * Math.sin(a)], [x + r * Math.cos(b), y, z + r * Math.sin(b)]); } }

let oznake = [];
function oz(tekst, status, pos, ref, pogledi) {
  const e = el('button', { class: 'oz st-' + status, type: 'button', 'data-ref': ref.id, onclick: () => izaberi(ref) }, status === 'izvedeno' ? '(' + tekst + ')' : tekst);
  oznake.push({ el: e, pos: new THREE.Vector3(...pos), ref, pogledi });
}
function izgradiKote() {
  for (const k in seg) seg[k].length = 0;
  for (const o of oznake) o.el.remove();
  oznake = [];
  const H = Hef(), w = W / 2, s2 = st.sedmica === 2, E = (id) => ({ tip: 'element', id }), O = (id) => ({ tip: 'obrazac', id });
  const iv = s2 ? 'puna' : 'crt'; // u sedmici 5 soba je pozajmljena: konture isprekidane
  const c = [[-w, 0, 0], [w, 0, 0], [w, 0, D], [-w, 0, D]];
  for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; Ln(iv, a, b); Ln(iv, [a[0], H, a[2]], [b[0], H, b[2]]); Ln(iv, a, [a[0], H, a[2]]); }
  // mere tlocrta i visine
  kota(iv, [-w, 0, D + 0.75], [w, 0, D + 0.75], [0, 0, 0.09]);
  kota(iv, [w + 0.6, 0, 0], [w + 0.6, 0, D], [0.09, 0, 0]);
  kota(s2 ? 'pPuna' : 'mCrt', [w - 0.32, 0, 0], [w - 0.32, H, 0], [0.08, 0, 0]);
  oz(fmt(W) + ' m', s2 ? 'izmereno' : 'pretpostavka', [0, 0, D + 1.0], s2 ? E('tlocrt') : O('O-03'), 'm');
  oz(fmt(D) + ' m', s2 ? 'izmereno' : 'pretpostavka', [w + 0.6, 0, D / 2], s2 ? E('tlocrt') : O('O-03'), 'm');
  oz(fmt(H) + ' m', s2 ? 'izmereno' : 'pretpostavka', [w - 0.32, H * 0.42, 0], s2 ? E('visina') : O('O-03'), 'km');
  // posmatrač i kadar
  const o = OKO, dk = 1.5, hw = dk * Math.tan(rad(S.vidniUgao.h / 2)), hh = dk * Math.tan(rad(S.vidniUgao.v / 2));
  Ln('puna', [o.x, 0, o.z], [o.x, o.y, o.z]); Ln('puna', [o.x - 0.12, 0, o.z], [o.x + 0.12, 0, o.z]); Ln('puna', [o.x - 0.1, o.y, o.z], [o.x + 0.1, o.y, o.z]);
  const kr = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => [o.x + x, o.y + y, o.z - dk]);
  for (let i = 0; i < 4; i++) { Ln('puna', [o.x, o.y, o.z], kr[i]); Ln('puna', kr[i], kr[(i + 1) % 4]); }
  oz('oko ' + fmt(o.y) + ' m', 'izmereno', [o.x, o.y + 0.3, o.z + 0.35], E('oko-visina'), 'm');
  oz('66° × 52°', 'izmereno', [hw + 0.55, o.y + hh * 0.6, o.z - dk], E('ugao'), 'm');
  // izvor svetla: nepoznat → samo tačkasta kontura prednje ravni
  const er = [[-w + 0.06, 0.06, D], [w - 0.06, 0.06, D], [w - 0.06, H - 0.06, D], [-w + 0.06, H - 0.06, D]];
  for (let i = 0; i < 4; i++) Ln('tac', er[i], er[(i + 1) % 4]);
  oz('izvor svetla: nepoznat', 'nepoznato', [w * 0.5, 0, D + 0.28], E('svetlo-izvor'), 'm');
  if (s2) {
    // skala visine u prostoru: izmereni nivoi puni, prekidi tačkasti
    const sx = -w - 0.7, niv = S.visina.nivoi.map((n) => n.v);
    for (let i = 0; i < niv.length - 1; i++) {
      const praz = S.visina.praznine.some(([a, b]) => Math.abs(a - niv[i]) < 1e-6 && Math.abs(b - niv[i + 1]) < 1e-6);
      Ln(praz ? 'tac' : 'puna', [sx, niv[i], D], [sx, niv[i + 1], D]);
    }
    for (const v of niv) Ln('puna', [sx - (v === H ? 0.22 : 0.07), v, D], [sx + 0.07, v, D]);
    Ln('puna', [sx + 0.07, H, D], [-w, H, D]);
    S.visina.praznine.forEach(([a, b]) => oz('nije mereno', 'nepoznato', [sx - 0.05, (a + b) / 2, D], E('praznine'), 'm'));
    // prag razlikovanja (izvedeno): linija ispod plafona
    const yp = H * (1 - S.prag);
    Ln('pPuna', [-w, yp, 0], [w, yp, 0]); Ln('pPuna', [-w, yp, 0], [-w, yp, D * 0.5]); Ln('pPuna', [w, yp, 0], [w, yp, D * 0.5]);
    oz('prag ≈ ' + Math.round(H * S.prag * 100) + ' cm', 'izvedeno', [-w * 0.52, yp - 0.13, 0], E('prag'), 'km');
    const pl = S.plafon.nivoi.find((x) => x.id === st.plafon);
    oz('plafon ' + fmt(pl.L) + ' cd/m²', 'izmereno', [0, H, D * 0.42], E('lum-plafon'), 'k');
    oz('plafon ' + fmt(pl.L) + ' cd/m²', 'izmereno', [w * 0.35, H + 0.24, 0], E('lum-plafon'), 'm');
    oz('zadnji zid ' + fmt(S.luminanse.zadnji) + ' cd/m²', 'izmereno', [0, H * 0.56, 0], E('lum-zadnji'), 'km');
    oz('bočni zid ' + fmt(S.luminanse.bocni) + ' cd/m²', 'izmereno', [-w, H * 0.5, D * 0.5], E('lum-bocni'), 'k');
    oz('bočni zid ' + fmt(S.luminanse.bocni) + ' cd/m²', 'izmereno', [-w, H * 0.62, D * 0.36], E('lum-bocni'), 'm');
    oz('pod ' + fmt(S.luminanse.pod) + ' cd/m²', 'izmereno', [0, 0, D * 0.56], E('lum-pod'), 'k');
    oz('pod ' + fmt(S.luminanse.pod) + ' cd/m²', 'izmereno', [w * 0.45, 0, D * 0.42], E('lum-pod'), 'm');
    oz('blagi prelazi senke', 'izmereno', [w - 0.5, H - 0.14, 0], E('senke'), 'k');
    oz('zrno: pretpostavka', 'pretpostavka', [w, H * 0.3, D * 0.45], E('zrno'), 'k');
    oz('soba je prazna', 'nepoznato', [0, 0, D * 0.25], E('prazno'), 'k');
    oz('soba je prazna', 'nepoznato', [-w * 0.45, 0, D * 0.1], E('prazno'), 'm');
    // stub: širina i položaji izmereni (puno), visina u prikazu pretpostavka (isprekidano)
    for (const d of S.stub.udaljenosti) {
      const z = D - d, r = S.stub.sirina / 2;
      krug('mPuna', 0, 0.003, z, r); krug('mCrt', 0, H, z, r, 16);
      Ln('mCrt', [-r, 0, z], [-r, H, z]); Ln('mCrt', [r, 0, z], [r, H, z]);
    }
    oz('stub 30 cm', 'izmereno', [0, H + 0.22, D - S.stub.udaljenosti[0]], E('stub'), 'm');
    oz('3,00 i 4,50 m od prednjeg zida', 'izmereno', [-w * 0.3, 0, D - 3.75], E('stub-polozaj'), 'm');
  } else {
    oz('zid ' + st.L + ' cd/m² · ' + hilj(st.cct) + ' K', 'izmereno', [0, H * 0.56, 0], O('O-03'), 'km');
    oz('soba nije soba ovog ogleda', 'pretpostavka', [0, 0, D * 0.5], O('O-03'), 'km');
    oz('plafon: refleksija ' + fmt(PR.refleksijeSedmica5.plafon), 'pretpostavka', [0, H, D * 0.42], O('O-03'), 'k');
    oz('mere sobe: nismo pročitali', 'nepoznato', [-w, H * 0.5, D * 0.5], O('O-03'), 'km');
  }
  for (const k in seg) {
    lin[k].geometry.dispose(); lin[k].geometry = new THREE.BufferGeometry();
    lin[k].geometry.setAttribute('position', new THREE.Float32BufferAttribute(seg[k], 3));
    if (linMat[k].isLineDashedMaterial) lin[k].computeLineDistances();
  }
  const kutija = $('#oznake'); for (const x of oznake) kutija.append(x.el);
  oznaciIzabrano();
}

// ---------- svetlo: račun po stanju, keširan
const kes = new Map(); let mrezaKes = null;
function svetlo() {
  const H = Hef(), kljuc = st.sedmica === 2 ? `2|${H}|${st.plafon}` : `5|${st.L}`;
  let r = kes.get(kljuc);
  if (r) return r;
  if (!mrezaKes || mrezaKes.H !== H) { const m = RAD.napraviMrezu(W, D, H, PR.poljeMreze); mrezaKes = { H, m, F: RAD.faktoriOblika(m) }; }
  const { m, F } = mrezaKes; let L;
  if (st.sedmica === 2) {
    const pl = S.plafon.nivoi.find((x) => x.id === st.plafon).L;
    L = RAD.uklopiLuminanse(m, F, { plafon: pl, zadnji: S.luminanse.zadnji, bocni: S.luminanse.bocni, pod: S.luminanse.pod }).L;
  } else {
    const q = PR.refleksijeSedmica5;
    L = RAD.zadajLuminansuZida(m, F, { pod: q.pod, plafon: q.plafon, zadnji: q.zid, prednji: q.zid, levi: q.zid, desni: q.zid }, st.L).L;
  }
  L = RAD.ublazi(m, L, PR.jacinaPrelaza);
  r = { m, L, sr: Object.fromEntries(RAD.POVRSINE.map((id) => [id, RAD.srednja(m, L, id)])) };
  kes.set(kljuc, r);
  return r;
}
const bela = () => (st.sedmica === 2 ? PR.belaSedmica2 : PR.belaSedmica5);
function upisiSvetlo() {
  const r = svetlo(), b = bela();
  for (const id of VID) {
    const s = r.m.pov[id], o = P[id];
    if (!o.tex || o.tex.image.width !== s.nu || o.tex.image.height !== s.nv) {
      if (o.tex) o.tex.dispose();
      o.tex = new THREE.DataTexture(new Uint16Array(s.n), s.nu, s.nv, THREE.RedFormat, THREE.HalfFloatType);
      o.tex.minFilter = o.tex.magFilter = THREE.LinearFilter; o.tex.unpackAlignment = 1;
      o.mat.uniforms.tL.value = o.tex; o.mat.uniforms.uRes.value.set(s.nu, s.nv);
    }
    const d = o.tex.image.data;
    for (let i = 0; i < s.n; i++) d[i] = THREE.DataUtils.toHalfFloat(Math.min(60, r.L[s.start + i] / b));
    o.tex.needsUpdate = true;
  }
  let rgb = [1, 1, 1];
  if (st.sedmica === 5) { // boja svetla iz temperature boje, ublažena za naviknutost oka (pretpostavka prikaza)
    const c = RAD.cctULinearniSRGB(st.cct).rgb, a = PR.adaptacija;
    rgb = c.map((v) => v * (1 - a) + a);
    const y = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]; rgb = rgb.map((v) => v / y);
  }
  for (const id of VID) P[id].mat.uniforms.uBoja.value.setRGB(rgb[0], rgb[1], rgb[2]);
  stubMat.uniforms.uBoja.value.setRGB(rgb[0], rgb[1], rgb[2]);
  stubMat.uniforms.uL.value = r.sr.zadnji / b;
  const tamno = r.sr.zadnji / b < 0.22; // linije po površinama moraju ostati čitljive
  for (const k of ['pPuna', 'mPuna', 'mCrt']) linMat[k].color.setHex(tamno ? SVETLA : 0x101114);
  return r;
}

// ---------- kamera, dva pogleda, crtanje na zahtev
const mak = { az: 0.46, el: 0.5, r: 16.5, cilj: new THREE.Vector3(0.1, 1.0, D / 2 + 0.35) };
let tP = st.pogled === 'maketa' ? 1 : 0, anim = null, trazeno = false, okvir = { x: 0, y: 0, w: 1, h: 1 };
const glatko = (t) => t * t * (3 - 2 * t);
const v3 = new THREE.Vector3(), cilj = new THREE.Vector3(), pm = new THREE.Vector3();
window.__crtanja = 0;
function postaviKameru() {
  const w = okno.clientWidth || 1, h = okno.clientHeight || 1, e = glatko(tP);
  const uzano = w < 560, m = uzano ? 6 : 18, vrh = uzano ? 30 : 36, dno = uzano ? 56 : 44;
  let kw = w - 2 * m, kh = kw / AK; const ah = h - vrh - dno;
  if (kh > ah) { kh = ah; kw = ah * AK; }
  const kx = (w - kw) / 2, ky = vrh + (ah - kh) / 2;
  okvir = { x: kx * (1 - e), y: ky * (1 - e), w: kw + (w - kw) * e, h: kh + (h - kh) * e };
  const r = mak.r * Math.max(1, 1.5 / (w / h));
  pm.set(mak.cilj.x + r * Math.sin(mak.az) * Math.cos(mak.el), mak.cilj.y + r * Math.sin(mak.el), mak.cilj.z + r * Math.cos(mak.az) * Math.cos(mak.el));
  kam.position.lerpVectors(OKO, pm, e);
  cilj.set(0, OKO.y, 0).lerp(mak.cilj, e);
  kam.fov = S.vidniUgao.v + (27 - S.vidniUgao.v) * e;
  kam.aspect = okvir.w / okvir.h;
  kam.lookAt(cilj); kam.updateProjectionMatrix(); kam.updateMatrixWorld();
}
function postaviOznake() {
  const tren = tP < 0.5 ? 'k' : 'm';
  for (const o of oznake) {
    v3.copy(o.pos).project(kam);
    const vidi = st.kote && !anim && o.pogledi.includes(tren) && !(st.stub && tren === 'k') && v3.z > -1 && v3.z < 1 && Math.abs(v3.x) < 0.97 && Math.abs(v3.y) < 0.95;
    o.el.hidden = !vidi;
    if (vidi) o.el.style.transform = `translate(-50%, -50%) translate(${(okvir.x + (v3.x * 0.5 + 0.5) * okvir.w).toFixed(1)}px, ${(okvir.y + (1 - (v3.y * 0.5 + 0.5)) * okvir.h).toFixed(1)}px)`;
  }
}
function crtaj() {
  window.__crtanja++;
  const w = okno.clientWidth, h = okno.clientHeight, H = Hef();
  postaviKameru();
  const samoPod = st.stub && st.sedmica === 2; // kao u ogledu: uz stub se od sobe vidi samo pod
  for (const id of VID) P[id].mesh.visible = !samoPod || id === 'pod';
  stub.visible = senka.visible = samoPod;
  stub.scale.set(1, H, 1); stub.position.set(0, H / 2, D - S.stub.udaljenosti[0]); senka.position.set(0, 0.004, D - S.stub.udaljenosti[0]);
  for (const k in lin) lin[k].visible = st.kote && !samoPod && (k === 'pPuna' || tP > 0.5);
  renderer.setScissorTest(false); renderer.setViewport(0, 0, w, h); renderer.clear();
  const y = h - okvir.y - okvir.h;
  renderer.setViewport(okvir.x, y, okvir.w, okvir.h); renderer.setScissor(okvir.x, y, okvir.w, okvir.h); renderer.setScissorTest(true);
  renderer.render(scena, kam);
  postaviOznake();
}
function kadar(sad) {
  trazeno = false;
  if (anim) {
    const t = Math.min(1, (sad - anim.t0) / anim.traje);
    tP = anim.od + (anim.do - anim.od) * t;
    if (t >= 1) anim = null; else zatrazi();
  }
  crtaj();
}
function zatrazi() { if (!trazeno) { trazeno = true; requestAnimationFrame(kadar); } }
function promeniPogled(p) {
  st.pogled = p;
  const cilj1 = p === 'maketa' ? 1 : 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Q.get('e2e')) { tP = cilj1; anim = null; }
  else anim = { od: tP, do: cilj1, t0: performance.now(), traje: 850 };
  osveziTraku(); zatrazi();
}
function velicina() { renderer.setSize(okno.clientWidth, okno.clientHeight, false); zatrazi(); }
new ResizeObserver(velicina).observe(okno);

// okretanje makete; kadar ogleda je nepomičan kao u izvoru
let vuce = null;
platno.addEventListener('pointerdown', (e) => { if (st.pogled !== 'maketa') return; vuce = { x: e.clientX, y: e.clientY }; platno.setPointerCapture(e.pointerId); });
platno.addEventListener('pointermove', (e) => {
  if (!vuce) return;
  mak.az = Math.max(-1.35, Math.min(1.35, mak.az - (e.clientX - vuce.x) * 0.006));
  mak.el = Math.max(0.12, Math.min(1.25, mak.el + (e.clientY - vuce.y) * 0.005));
  vuce = { x: e.clientX, y: e.clientY }; zatrazi();
});
for (const t of ['pointerup', 'pointercancel']) platno.addEventListener(t, () => { vuce = null; });
platno.addEventListener('wheel', (e) => { if (st.pogled !== 'maketa') return; e.preventDefault(); mak.r = Math.max(9, Math.min(26, mak.r * (e.deltaY > 0 ? 1.08 : 0.93))); zatrazi(); }, { passive: false });

// ---------- interfejs
function osveziTraku() {
  for (const b of $$('#sedmice button')) b.setAttribute('aria-selected', String(+b.dataset.sedmica === st.sedmica));
  for (const b of $$('#pogledi [data-pogled]')) b.setAttribute('aria-pressed', String(b.dataset.pogled === st.pogled));
  $('#kote').setAttribute('aria-pressed', String(st.kote));
  $('#napomena-pogleda').textContent = st.pogled === 'kadar'
    ? `kadar ogleda · ${S.vidniUgao.h}° × ${S.vidniUgao.v}° · oko ${fmt(S.oko.visina)} m · pogled miruje, kao u ogledu`
    : 'presečena maketa · prevuci za okretanje, točkić za udaljenost';
  $('#medij').textContent = `${LAB.medij} · bela na ekranu = ${bela()} cd/m²`;
}
function izgradiUpravljanje() {
  const u = $('#upravljanje'); u.replaceChildren();
  if (st.sedmica === 2) {
    const sk = el('div', { class: 'skala', role: 'group', 'aria-label': 'Visina plafona, samo izmereni nivoi' });
    S.visina.nivoi.forEach((n, i) => {
      sk.append(el('button', { type: 'button', 'data-v': String(n.v), 'aria-pressed': String(n.v === st.H), title: 'izmereno: ' + n.ogled, onclick: () => { st.H = n.v; promena(); } }, fmt(n.v) + ' m'));
      const sl = S.visina.nivoi[i + 1];
      if (sl && S.visina.praznine.some(([a, b]) => Math.abs(a - n.v) < 1e-6 && Math.abs(b - sl.v) < 1e-6)) sk.append(el('div', { class: 'praznina', title: 'Nijedan od dva izvora nije merio ove visine' }, 'nije mereno'));
    });
    u.append(el('div', { class: 'grupa' }, el('h2', {}, 'Visina plafona'), sk, el('p', {}, 'Devet nivoa koje su ogledi izmerili. Prekidi skale su visine koje niko nije merio.')));
    u.append(el('div', { class: 'grupa' }, el('h2', {}, 'Plafon'), el('div', { class: 'par' }, S.plafon.nivoi.map((n) => el('button', { type: 'button', 'data-plafon': n.id, 'aria-pressed': String(st.plafon === n.id), onclick: () => { st.plafon = n.id; promena(); } }, n.naziv, el('small', {}, fmt(n.L) + ' cd/m²'))))));
    u.append(el('div', { class: 'grupa' }, el('h2', {}, 'Ogled'), el('div', { class: 'par' }, el('button', { type: 'button', id: 'stub', 'aria-pressed': String(st.stub), onclick: () => { st.stub = !st.stub; if (st.stub && st.pogled !== 'kadar') promeniPogled('kadar'); promena(); } }, 'Stub umesto sobe', el('small', {}, 'vidi se samo pod'))), el('p', {}, 'U ogledu se soba i stub prikazuju jedno za drugim; posmatrač kaže šta je više.')));
  } else {
    const m = el('div', { class: 'mreza', role: 'group', 'aria-label': 'Dvadeset ispitanih scena' }, el('span'), S.sedmica5.luminansaZida.nivoi.map((l) => el('span', { class: 'zg' }, String(l))));
    for (const t of [...S.sedmica5.cct.nivoi].reverse()) {
      m.append(el('span', { class: 'z' }, hilj(t)));
      for (const l of S.sedmica5.luminansaZida.nivoi) m.append(el('button', { type: 'button', 'data-l': String(l), 'data-cct': String(t), 'aria-pressed': String(st.L === l && st.cct === t), 'aria-label': `${l} cd/m², ${t} K`, title: `${l} cd/m² · ${hilj(t)} K`, onclick: () => { st.L = l; st.cct = t; promena(); } }));
    }
    u.append(el('div', { class: 'grupa' }, el('h2', {}, 'K × cd/m²'), m, el('p', {}, 'Dvadeset scena koje je ogled ispitao: 5 temperatura boje × 4 luminanse zida. Druge vrednosti lab ne nudi.')));
  }
}
function osveziCitac() {
  const c = $('#citac'); c.replaceChildren();
  if (st.sedmica === 2) {
    const H = st.H, prag = H * S.prag * 100, niv = S.visina.nivoi.map((n) => n.v).filter((v) => v !== H);
    const sused = niv.reduce((a, b) => (Math.abs(b - H) < Math.abs(a - H) ? b : a)), raz = Math.abs(sused - H) * 100;
    c.append(el('b', {}, fmt(H) + ' m'), el('span', { class: 'izv' }, `(prag ≈ ${fmt(prag, 1)} cm)`));
    c.append(el('span', {}, `Najbliži izmereni nivo je ${fmt(sused)} m. Razlika od ${Math.round(raz)} cm je ${raz > prag ? 'tik iznad praga: razlikuje se, ali jedva' : 'ispod praga: te dve sobe se pouzdano ne razlikuju'}.`));
    if (st.plafon === 'tamno') {
      c.append(el('span', {}, `Tamnosiv plafon: soba procenjena niže za oko ${fmt(S.plafon.efekatCm, 1)} cm, daleko ispod praga.`));
      if (!S.plafon.merenoNaVisinama.includes(H)) c.append(el('span', { class: 'nm' }, 'svetlina plafona nije merena na ovoj visini'));
    }
    if (st.stub) c.append(el('span', {}, 'Stub: širina 30 cm, 3,00 m od prednjeg zida.'));
  } else {
    const iL = S.sedmica5.luminansaZida.nivoi.indexOf(st.L), iT = S.sedmica5.cct.nivoi.indexOf(st.cct);
    const tL = ['sklonost još raste sa svetlijim zidom', 'sklonost još raste sa svetlijim zidom', 'vrh sklonosti po luminansi', 'svetlije od vrha, bez daljeg poboljšanja'][iL];
    const tT = ['toplije od vrha', 'toplije od vrha', 'vrh sklonosti po boji svetla', 'hladnije od vrha, pad počinje', 'znatan pad sklonosti'][iT];
    c.append(el('b', {}, st.L + ' cd/m²'), el('span', {}, tL + '.'), el('b', {}, hilj(st.cct) + ' K'), el('span', {}, tT + '.'), el('span', { class: 'nm' }, 'soba na ekranu nije soba ovog ogleda'));
  }
}
function citatEl(d) {
  const iz = LAB.izvori[d.izvor];
  return el('blockquote', {}, d.objasnjenje ? el('span', { class: 'obj' }, d.objasnjenje) : null, el('q', {}, d.citat),
    el('cite', {}, iz.oznaka + (iz.medij ? ' · ' + iz.medij : '') + ' · ', iz.url ? el('a', { href: iz.url, target: '_blank', rel: 'noopener' }, iz.doi ? 'doi:' + iz.doi : 'izvor') : 'bez DOI'));
}
function podrazumevano() { return { tip: 'obrazac', id: LAB.obrasci.find((o) => o.sedmica === st.sedmica).id }; }
const dodaj = (k, ...deca) => { for (const d of deca.flat()) if (d !== null && d !== undefined && d !== false) k.append(d); };
function osveziIzbor() {
  const k = $('#izbor'); k.replaceChildren();
  const r = st.izabran || podrazumevano();
  if (r.tip === 'element') {
    const e = LAB.elementi.find((x) => x.id === r.id);
    dodaj(k, el('div', { class: 'gore' }, el('span', { class: 'cip st-' + e.status }, e.status), e.razlog ? el('span', { class: 'cip tih' }, LAB.razlozi[e.razlog]) : null, el('span', { class: 'cip tih' }, 'element sobe')),
      el('h2', {}, e.naziv), e.napomena ? el('p', {}, e.napomena) : null, (e.citati || []).map(citatEl),
      !(e.citati || []).length && e.status !== 'izmereno' ? el('p', { class: 'red' }, LAB.statusi[e.status] + '.') : null);
  } else if (r.tip === 'medij') {
    const m = LAB.pravilaMedija;
    dodaj(k, el('div', { class: 'gore' }, el('span', { class: 'cip' }, 'pravilo medija'), el('span', { class: 'cip tih' }, m.snaga || '')), el('h2', {}, m.naziv), el('p', {}, m.tvrdnja), m.dokazi.map(citatEl));
  } else {
    const o = LAB.obrasci.find((x) => x.id === r.id);
    dodaj(k, el('div', { class: 'gore' }, el('span', { class: 'cip' }, o.id), el('span', { class: 'cip tih' }, o.kanal), el('span', { class: 'cip tih' }, 'dokaz: ' + o.snaga)),
      el('h2', {}, o.naziv), el('p', {}, o.nalaz), el('p', { class: 'red' }, 'Uslov: ' + o.uslov + '. Mereno u: ' + o.medij + '.'));
    if (o.prenos) dodaj(k, el('div', { class: 'prenos' }, o.prenos));
    if (o.opovrgava) {
      const m = o.opovrgava;
      dodaj(k, el('div', { class: 'mit' }, el('div', { class: 't' },
        el('button', { type: 'button', 'data-mit': 'mit', 'aria-pressed': String(st.mit), onclick: () => { st.mit = true; osveziIzbor(); } }, 'mit'),
        el('button', { type: 'button', 'data-mit': 'nalaz', 'aria-pressed': String(!st.mit), onclick: () => { st.mit = false; osveziIzbor(); } }, 'nalaz')),
      el('p', { class: st.mit ? 'precrtano' : '' }, st.mit ? m.mit : m.nalaz)));
    }
    dodaj(k, o.dokazi.map(citatEl));
    if (o.nepoznato && o.nepoznato.length) dodaj(k, el('div', { class: 'nezna' }, el('b', {}, 'Ne znamo: '), o.nepoznato.join(' · ')));
  }
}
function oznaciIzabrano() {
  const id = st.izabran && st.izabran.id;
  for (const o of oznake) o.el.classList.toggle('izabran', !!id && o.ref.id === id);
  for (const b of $$('#lista .st')) b.setAttribute('aria-pressed', String(!!id && b.dataset.id === id));
}
function izaberi(ref) { st.izabran = ref; osveziIzbor(); oznaciIzabrano(); if (window.innerWidth <= 900 && !Q.get('e2e')) $('#izbor').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
function osveziFioku() {
  const lg = $('#legenda'); lg.replaceChildren();
  for (const [s, opis] of Object.entries(LAB.statusi)) lg.append(el('button', { type: 'button', class: 'st-' + s, title: opis, 'aria-pressed': String(st.filter === s), onclick: () => { st.filter = st.filter === s ? null : s; st.jezicak = 'soba'; osveziFioku(); } }, el('i'), s, el('b', {}, String(LAB.zbir[s] || 0))));
  const jz = [['obrasci', 'Obrasci'], ['soba', 'Soba · ' + LAB.elementi.length], ...(st.sedmica === 2 ? [['poluge', 'Deluje više?']] : []), ['medij', 'Medij']];
  if (!jz.some(([id]) => id === st.jezicak)) st.jezicak = 'obrasci';
  const j = $('#jezicci'); j.replaceChildren();
  for (const [id, ime] of jz) j.append(el('button', { type: 'button', role: 'tab', 'data-j': id, 'aria-selected': String(st.jezicak === id), onclick: () => { st.jezicak = id; if (id === 'medij') izaberi({ tip: 'medij', id: 'T9' }); osveziFioku(); } }, ime));
  const l = $('#lista'); l.replaceChildren();
  if (st.jezicak === 'obrasci') {
    l.append(el('p', { class: 'uvod' }, 'Obrazac veže prostorni uslov za ishod, uz dokaz, medij u kome je meren i ono što se ne zna.'));
    for (const o of LAB.obrasci.filter((x) => x.sedmica === st.sedmica)) l.append(el('button', { type: 'button', class: 'st' + (o.opovrgava ? ' st-mit' : ''), 'data-id': o.id, onclick: () => izaberi({ tip: 'obrazac', id: o.id }) }, el('span', { class: 'id' }, o.id), el('span', {}, o.naziv, el('small', {}, o.kanal + ' · ' + o.medij + (o.opovrgava ? ' · opovrgava mit' : '')))));
  } else if (st.jezicak === 'soba') {
    l.append(el('p', { class: 'uvod' }, st.filter ? `Elementi sa poreklom „${st.filter}“. Klik na legendu skida filter.` : 'Sve od čega je soba sastavljena, sa poreklom. Linija ispred naziva je ista kao u prostoru.'));
    for (const e of LAB.elementi.filter((x) => !st.filter || x.status === st.filter)) l.append(el('button', { type: 'button', class: 'st st-' + e.status, 'data-id': e.id, onclick: () => izaberi({ tip: 'element', id: e.id }) }, el('i'), el('span', {}, e.naziv, el('small', {}, e.status + (e.razlog ? ' · ' + LAB.razlozi[e.razlog] : '')))));
  } else if (st.jezicak === 'poluge') {
    l.append(el('p', { class: 'uvod' }, 'Obrnut smer: od doživljaja ka prostoru. Sve poluge za „' + LAB.poluge.dozivljaj + '“, i one koje ne rade i one koje niko nije merio.'));
    l.append(el('table', {}, el('thead', {}, el('tr', {}, el('th', {}, 'Poluga'), el('th', {}, 'Dejstvo'), el('th', {}, 'Poreklo'))),
      el('tbody', {}, LAB.poluge.redovi.map((r) => el('tr', {}, el('td', {}, r.obrazac ? el('a', { href: '#', onclick: (ev) => { ev.preventDefault(); izaberi({ tip: 'obrazac', id: r.obrazac }); } }, r.poluga) : r.poluga), el('td', {}, r.dejstvo), el('td', {}, el('span', { class: 'cip st-' + r.status }, r.status)))))));
  } else {
    l.append(el('p', { class: 'uvod' }, 'Lab je ekran. Šta se sa ekrana sme zaključiti, a šta ne, stoji u izvorima iznad.'));
  }
  oznaciIzabrano();
}
function promena() {
  postaviGeometriju(); upisiSvetlo(); izgradiKote(); izgradiUpravljanje(); osveziCitac(); osveziTraku(); zatrazi();
}
for (const b of $$('#sedmice button')) b.addEventListener('click', () => { st.sedmica = +b.dataset.sedmica; st.izabran = null; st.stub = false; st.mit = true; osveziIzbor(); osveziFioku(); promena(); });
for (const b of $$('#pogledi [data-pogled]')) b.addEventListener('click', () => promeniPogled(b.dataset.pogled));
$('#kote').addEventListener('click', () => { st.kote = !st.kote; osveziTraku(); zatrazi(); });
$('#verzija').textContent = LAB.verzija + ' · ' + LAB.generisano;

renderer.setSize(okno.clientWidth, okno.clientHeight, false);
osveziIzbor(); osveziFioku(); promena();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(zatrazi);

// ---------- e2e: stvarni klikovi, merenje piksela, brojanje kadrova u mirovanju
if (Q.get('e2e')) (async () => {
  const cekaj = (ms) => new Promise((r) => setTimeout(r, ms));
  const klik = (s) => { const b = $(s); if (!b) throw new Error('nema ' + s); b.click(); };
  const gl = renderer.getContext();
  const piksel = (p) => { // srednja svetlina 9×9 piksela oko tačke prostora, odmah posle crtanja
    crtaj(); v3.set(...p).project(kam);
    const dpr = renderer.getPixelRatio(), h = okno.clientHeight;
    const x = Math.round((okvir.x + (v3.x * 0.5 + 0.5) * okvir.w) * dpr), y = Math.round((h - okvir.y - okvir.h + (v3.y * 0.5 + 0.5) * okvir.h) * dpr);
    const b = new Uint8Array(9 * 9 * 4); gl.readPixels(x - 4, y - 4, 9, 9, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let z = 0; for (let i = 0; i < b.length; i += 4) z += 0.2126 * b[i] + 0.7152 * b[i + 1] + 0.0722 * b[i + 2];
    return +(z / 81).toFixed(1);
  };
  const R = { greske, sirina: window.innerWidth };
  try {
    await cekaj(400);
    R.nivoa = $$('.skala button').length; R.praznina = $$('.skala .praznina').length; R.ima270 = !!$('.skala button[data-v="2.7"]');
    R.kadar = { fov: kam.fov, odnos: +kam.aspect.toFixed(4), oko: kam.position.toArray().map((x) => +x.toFixed(2)) };
    R.oznakaKadar = $$('.oz:not([hidden])').length;
    klik('.skala button[data-v="2.3"]'); R.citac230 = $('#citac').textContent;
    klik('.skala button[data-v="3.4"]'); R.citac340 = $('#citac').textContent;
    klik('.skala button[data-v="3"]');
    R.px = { plafonSvetlo: piksel([0, 3, 2.5]), zadnji: piksel([0.9, 1.2, 0]), bocni: piksel([-W / 2, 1.5, 2.5]), pod: piksel([0.9, 0, 2.5]), ugaoZadnjeg: piksel([W / 2 - 0.06, 2.94, 0]) };
    klik('[data-plafon="tamno"]'); R.px.plafonTamno = piksel([0, 3, 2.5]);
    klik('.skala button[data-v="2.3"]'); R.tamno230 = $('#citac').textContent;
    klik('[data-plafon="svetlo"]'); klik('.skala button[data-v="3"]');
    klik('#stub'); crtaj(); R.stub = { zidVidljiv: P.zadnji.mesh.visible, podVidljiv: P.pod.mesh.visible, stubVidljiv: stub.visible }; klik('#stub');
    klik('.oz[data-ref="prag"]'); R.izborPrag = $('#izbor').textContent.slice(0, 120);
    klik('[data-pogled="maketa"]'); crtaj();
    R.maketa = { oznaka: $$('.oz:not([hidden])').length, nepoznatih: $$('.oz.st-nepoznato:not([hidden])').length, desniZidSpolja: piksel([W / 2 + 0.3, 1.5, 3]) };
    klik('[data-j="soba"]'); R.elemenataUListi = $$('#lista .st').length;
    klik('#legenda .st-nepoznato'); R.nepoznatihUListi = $$('#lista .st').length;
    klik('[data-j="poluge"]'); R.poluga = $$('#lista tbody tr').length;
    klik('[data-sedmica="5"]'); klik('[data-pogled="kadar"]');
    R.scena5 = $$('.mreza button').length;
    klik('.mreza button[data-l="12"][data-cct="4000"]'); R.px12 = piksel([0.9, 1.2, 0]);
    klik('.mreza button[data-l="120"][data-cct="4000"]'); R.px120 = piksel([0.9, 1.2, 0]);
    klik('.mreza button[data-l="72"][data-cct="2500"]'); crtaj();
    { const b = new Uint8Array(4); v3.set(0.9, 1.2, 0).project(kam); const dpr = renderer.getPixelRatio(); gl.readPixels(Math.round((okvir.x + (v3.x * 0.5 + 0.5) * okvir.w) * dpr), Math.round((okno.clientHeight - okvir.y - okvir.h + (v3.y * 0.5 + 0.5) * okvir.h) * dpr), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); R.toplo2500 = [b[0], b[1], b[2]]; }
    R.citac5 = $('#citac').textContent;
    klik('#lista .st[data-id="O-05"]'); R.mit = $('.mit p').textContent; klik('.mit [data-mit="nalaz"]'); R.nalaz = $('.mit p').textContent;
    R.medij = $('#medij').textContent;
    R.citataUDom = $$('blockquote q').length;
    await cekaj(500); const c0 = window.__crtanja; await cekaj(1500); R.crtanjaUMirovanju = window.__crtanja - c0;
    R.zbir = LAB.zbir;
  } catch (e) { greske.push(String(e && e.stack ? e.stack : e)); }
  document.body.append(el('script', { type: 'application/json', id: 'e2e-json' }, JSON.stringify(R)));
})();
