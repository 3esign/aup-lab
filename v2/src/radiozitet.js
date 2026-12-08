// radiozitet.js — odbijeno svetlo u praznoj pravougaonoj sobi (difuzne površine), bez zavisnosti.
// Koordinate: x ∈ [-W/2, W/2], y ∈ [0, H], z ∈ [0, D]; z = 0 je zadnji zid, z = D prednja (nevidljiva) ravan.
// Model je pretpostavka laba (prednja ravan kao ravnomeran difuzni izvor); vidi element „svetlo-model“.

export const POVRSINE = ['pod', 'plafon', 'zadnji', 'prednji', 'levi', 'desni'];
export const NORMALE = { pod: [0, 1, 0], plafon: [0, -1, 0], zadnji: [0, 0, 1], prednji: [0, 0, -1], levi: [1, 0, 0], desni: [-1, 0, 0] };
// tačka površine za (u, v) ∈ [0,1]²; isti raspored koristi mreža polja i geometrija scene
export function tacka(id, u, v, W, D, H) {
  if (id === 'pod') return [-W / 2 + u * W, 0, v * D];
  if (id === 'plafon') return [-W / 2 + u * W, H, v * D];
  if (id === 'zadnji') return [-W / 2 + u * W, v * H, 0];
  if (id === 'prednji') return [-W / 2 + u * W, v * H, D];
  if (id === 'levi') return [-W / 2, v * H, u * D];
  return [W / 2, v * H, u * D];
}
// Izvor kaže da su prelazi senke „blagi“, ne koliko. Oblik iz računa se zato slabi stepenom a (pretpostavka),
// a srednja vrednost svake površine ostaje tačno ona zadata.
export function ublazi(m, L, a) {
  const out = new Float32Array(m.N);
  for (const id of POVRSINE) {
    const s = m.pov[id]; let sr = 0; for (let i = s.start; i < s.start + s.n; i++) sr += L[i]; sr /= s.n;
    let sr2 = 0; for (let i = s.start; i < s.start + s.n; i++) { out[i] = sr * Math.pow(L[i] / sr, a); sr2 += out[i]; } sr2 /= s.n;
    for (let i = s.start; i < s.start + s.n; i++) out[i] *= sr / sr2;
  }
  return out;
}

export function napraviMrezu(W, D, H, d = 0.3) {
  const nx = Math.max(2, Math.round(W / d)), nz = Math.max(2, Math.round(D / d)), ny = Math.max(2, Math.round(H / d));
  const def = {
    pod: { nu: nx, nv: nz, p: (u, v) => [-W / 2 + u * W, 0, v * D], n: [0, 1, 0], A: (W / nx) * (D / nz) },
    plafon: { nu: nx, nv: nz, p: (u, v) => [-W / 2 + u * W, H, v * D], n: [0, -1, 0], A: (W / nx) * (D / nz) },
    zadnji: { nu: nx, nv: ny, p: (u, v) => [-W / 2 + u * W, v * H, 0], n: [0, 0, 1], A: (W / nx) * (H / ny) },
    prednji: { nu: nx, nv: ny, p: (u, v) => [-W / 2 + u * W, v * H, D], n: [0, 0, -1], A: (W / nx) * (H / ny) },
    levi: { nu: nz, nv: ny, p: (u, v) => [-W / 2, v * H, u * D], n: [1, 0, 0], A: (D / nz) * (H / ny) },
    desni: { nu: nz, nv: ny, p: (u, v) => [W / 2, v * H, u * D], n: [-1, 0, 0], A: (D / nz) * (H / ny) },
  };
  let N = 0; const pov = {};
  for (const id of POVRSINE) { const s = def[id]; pov[id] = { nu: s.nu, nv: s.nv, start: N, n: s.nv * s.nu, A: s.A }; N += s.nu * s.nv; }
  const P = new Float32Array(N * 3), Nn = new Float32Array(N * 3), A = new Float32Array(N), S = new Uint8Array(N);
  POVRSINE.forEach((id, si) => {
    const s = def[id]; let k = pov[id].start;
    for (let j = 0; j < s.nv; j++) for (let i = 0; i < s.nu; i++, k++) {
      const q = s.p((i + 0.5) / s.nu, (j + 0.5) / s.nv);
      P[k * 3] = q[0]; P[k * 3 + 1] = q[1]; P[k * 3 + 2] = q[2];
      Nn[k * 3] = s.n[0]; Nn[k * 3 + 1] = s.n[1]; Nn[k * 3 + 2] = s.n[2];
      A[k] = s.A; S[k] = si;
    }
  });
  return { W, D, H, N, P, Nn, A, S, pov };
}

// Faktori oblika tačka–polje; red se normalizuje na 1 (soba je zatvorena, sva energija negde stiže).
export function faktoriOblika(m) {
  const { N, P, Nn, A, S } = m, F = new Float32Array(N * N);
  for (let i = 0; i < N; i++) {
    const ix = P[i * 3], iy = P[i * 3 + 1], iz = P[i * 3 + 2], nx = Nn[i * 3], ny = Nn[i * 3 + 1], nz = Nn[i * 3 + 2];
    let zbir = 0; const r0 = i * N;
    for (let j = 0; j < N; j++) {
      if (S[j] === S[i]) continue; // ista ravan: ne vide se
      const dx = P[j * 3] - ix, dy = P[j * 3 + 1] - iy, dz = P[j * 3 + 2] - iz;
      const r2 = dx * dx + dy * dy + dz * dz;
      const ci = dx * nx + dy * ny + dz * nz, cj = -(dx * Nn[j * 3] + dy * Nn[j * 3 + 1] + dz * Nn[j * 3 + 2]);
      if (ci <= 0 || cj <= 0) continue;
      // disk-aproksimacija (π r² + A) ublažava singularnost uz ivice
      const f = (ci * cj * A[j]) / (r2 * (Math.PI * r2 + A[j]));
      F[r0 + j] = f; zbir += f;
    }
    if (zbir > 0) { const k = 1 / zbir; for (let j = 0; j < N; j++) F[r0 + j] *= k; }
  }
  return F;
}

// B = E + ρ·(F·B). Vraća radiozitet B i ozračenost Hh (= F·B) po polju. rho i emisija su po površini.
export function resi(m, F, rho, emisija, koraka = 24, B0 = null) {
  const { N, S } = m, B = new Float32Array(N), Hh = new Float32Array(N);
  const r = POVRSINE.map((id) => rho[id] ?? 0), e = POVRSINE.map((id) => emisija[id] ?? 0);
  for (let i = 0; i < N; i++) B[i] = B0 ? B0[i] : e[S[i]];
  for (let k = 0; k < koraka; k++) {
    for (let i = 0; i < N; i++) { let s = 0; const r0 = i * N; for (let j = 0; j < N; j++) s += F[r0 + j] * B[j]; Hh[i] = s; }
    for (let i = 0; i < N; i++) B[i] = e[S[i]] + r[S[i]] * Hh[i];
  }
  return { B, Hh };
}

export function srednja(m, polje, id) {
  const s = m.pov[id]; let z = 0; for (let k = s.start; k < s.start + s.n; k++) z += polje[k]; return z / s.n;
}

// Sedmica 2: izmerene luminanse su ulaz. Traže se refleksije pri kojima srednje luminanse površina
// stoje u izmerenom odnosu; najsvetlija je vezana na rhoMax. Vraća luminansu svakog polja u cd/m².
export function uklopiLuminanse(m, F, cilj, rhoMax = 0.8) {
  const grupe = { pod: 'pod', plafon: 'plafon', zadnji: 'zadnji', prednji: 'zadnji', levi: 'bocni', desni: 'bocni' };
  let rho = Object.fromEntries(POVRSINE.map((id) => [id, 0.5])), res = null;
  const em = { prednji: 1 };
  for (let it = 0; it < 7; it++) {
    res = resi(m, F, rho, em, it ? 12 : 24, res && res.B);
    const h = Object.fromEntries(POVRSINE.map((id) => [id, srednja(m, res.Hh, id)]));
    const sirovo = Object.fromEntries(POVRSINE.map((id) => [id, cilj[grupe[id]] / h[id]]));
    const najvece = Math.max(...POVRSINE.filter((id) => id !== 'prednji').map((id) => sirovo[id]));
    rho = Object.fromEntries(POVRSINE.map((id) => [id, Math.min(rhoMax, (sirovo[id] / najvece) * rhoMax)]));
  }
  res = resi(m, F, rho, em, 16, res.B);
  // odbijena luminansa polja ∝ ρ·Hh; svaka površina se na kraju svodi tačno na izmerenu srednju vrednost
  const L = new Float32Array(m.N), odstupanje = {};
  let k0 = null;
  for (const id of POVRSINE) {
    const sr = rho[id] * srednja(m, res.Hh, id), k = cilj[grupe[id]] / sr;
    if (id === 'zadnji') k0 = k;
  }
  for (const id of POVRSINE) {
    const s = m.pov[id], sr = rho[id] * srednja(m, res.Hh, id), k = cilj[grupe[id]] / sr;
    odstupanje[id] = k / k0 - 1; // koliko se oblik računa razlikuje od izmerenog odnosa pre svođenja
    for (let i = s.start; i < s.start + s.n; i++) L[i] = rho[id] * res.Hh[i] * k;
  }
  return { L, rho, odstupanje };
}

// Sedmica 5: zadate refleksije (pretpostavka), jačina izvora se bira tako da srednja luminansa zidova bude ciljna.
export function zadajLuminansuZida(m, F, rho, ciljZid) {
  const res = resi(m, F, rho, { prednji: 1 }, 28);
  const zid = ['zadnji', 'levi', 'desni'];
  let z = 0, a = 0;
  for (const id of zid) { const s = m.pov[id]; z += rho[id] * srednja(m, res.Hh, id) * s.n * s.A; a += s.n * s.A; }
  const k = ciljZid / (z / a);
  const L = new Float32Array(m.N);
  for (let i = 0; i < m.N; i++) L[i] = rho[POVRSINE[m.S[i]]] * res.Hh[i] * k;
  return { L, jacinaIzvora: k };
}

// Provera očuvanja energije: snaga izvora = ukupno upijena snaga (do greške diskretizacije).
export function bilansEnergije(m, F, rho) {
  const { B, Hh } = resi(m, F, rho, { prednji: 1 }, 60);
  let izvor = 0, upijeno = 0;
  for (let i = 0; i < m.N; i++) { const id = POVRSINE[m.S[i]]; if (id === 'prednji') izvor += m.A[i]; upijeno += m.A[i] * (1 - (rho[id] ?? 0)) * Hh[i]; }
  return { izvor, upijeno, greska: upijeno / izvor - 1, B };
}

// Temperatura boje → linearni sRGB jedinične luminanse (Kim i sar. 2002 aproksimacija Plankove krive, 1667–25000 K).
export function cctULinearniSRGB(T) {
  const t = 1 / T; let x;
  if (T <= 4000) x = -0.2661239e9 * t * t * t - 0.2343589e6 * t * t + 0.8776956e3 * t + 0.17991;
  else x = -3.0258469e9 * t * t * t + 2.1070379e6 * t * t + 0.2226347e3 * t + 0.24039;
  let y;
  if (T <= 2222) y = -1.1063814 * x ** 3 - 1.3481102 * x ** 2 + 2.18555832 * x - 0.20219683;
  else if (T <= 4000) y = -0.9549476 * x ** 3 - 1.37418593 * x ** 2 + 2.09137015 * x - 0.16748867;
  else y = 3.081758 * x ** 3 - 5.8733867 * x ** 2 + 3.75112997 * x - 0.37001483;
  const X = x / y, Z = (1 - x - y) / y;
  return { xy: [x, y], rgb: [3.2406 * X - 1.5372 - 0.4986 * Z, -0.9689 * X + 1.8758 + 0.0415 * Z, 0.0557 * X - 0.204 + 1.057 * Z].map((v) => Math.max(0, v)) };
}
