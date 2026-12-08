# AUP Lab v2 — osnova

**Soba pokazuje koliko o njoj stvarno znamo.**

Soba je rekonstruisana iz opisa metode dva ogleda o opaženoj visini (Oberfeld, Hecht i Gamer 2010; von Castell, Hecht i Oberfeld 2017). Svaki element nosi poreklo, i ono se vidi u samom prostoru, linijom a ne bojom:

| Poreklo | Značenje | U prostoru |
|---|---|---|
| izmereno | vrednost stoji u izvoru | puna linija, broj |
| izvedeno | izračunato iz izmerenog | dvostruka linija, broj u zagradi |
| pretpostavka | odluka onoga ko rekonstruiše | isprekidana linija |
| nepoznato | izvor ćuti, nije mereno ili nismo pročitali | tačkasta linija, bez površine |

## Šta ova verzija ima

- **Kadar ogleda:** oko na 1,70 m, 20 cm ispred nevidljivog prednjeg zida, vidni ugao 66° × 52°, pogled miruje. Soba je prazna, kao u izvoru.
- **Maketa:** presečena soba sa merama, položajem posmatrača, stubom za poređenje i prekidima u znanju.
- **Visina:** samo devet izmerenih nivoa. Između 2,50 i 2,90 m i između 3,10 i 3,30 m skala ima prekid, jer te visine niko nije merio.
- **Svetlo kao račun:** izmerene luminanse površina (cd/m²) su ulaz; odbijeno svetlo i prelazi u uglovima dolaze iz računa radioziteta (`src/radiozitet.js`), ne iz efekta.
- **Jezik obrazaca:** obrazac veže prostorni uslov za ishod, uz doslovne citate, medij ogleda, ono što se ne zna i mit koji opovrgava.
- **Sedmica 5:** dvadeset ispitanih scena (5 temperatura boje × 4 luminanse zida) iz Van de Perre i sar. 2023, prikazanih u pozajmljenoj sobi. Zato su joj konture isprekidane.
- **Crtanje na zahtev:** kad se ništa ne menja, nema nijednog kadra.

## Šta je pretpostavka prikaza

Model svetla (prednja ravan kao ravnomeran izvor), jačina prelaza senke, zrno teksture, boja stuba, hromatska adaptacija u sedmici 5 i refleksije u sedmici 5 naš su izbor. Svaka od tih odluka stoji u spisku elemenata ili u obrascu, sa oznakom.

## Granice

- Ovo je osnova, ne završena verzija. Nedostaju ogled „soba ili stub“ kao zadatak, režim „pretpostavka → ogled“ i poređenje render puteva.
- Slike iz radova nisu pregledane; „izvor ćuti“ važi za tekst.
- Brzina nije merena na telefonu ni na slabom laptopu.
- Ekran čuva poređenje, ne i stvarne cd/m² ni metre.

## Provera

`node tests/test.cjs` — podaci, poreklo elemenata, opsezi, očuvanje energije u računu svetla. Doslovnost citata nad punim tekstom izvora proverava generator pre objave; puni tekstovi nisu deo repoa.

Three.js je u `../vendor/three/` (MIT). Slova: Space Grotesk i JetBrains Mono (OFL, licence u `fonts/`).
