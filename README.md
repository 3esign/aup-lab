# AUP Lab — soba iz izvora

Interaktivna 3D soba za predmet **AUP**. Student menja jednu osobinu sobe i odmah vidi šta recenzirani izvori o tome tvrde, koliko je dokaz jak i u kom mediju je meren.

**F1 (sedmice 2 i 5):** visina plafona, svetlina plafona i zidova, luminansa zida, temperatura boje (CCT), osvetljenost i prekidač „mit ↔ nalaz“ za Kruithofovu krivu.

**Početna adresa vodi na [`v2/`](./v2/); prva verzija (F1, opisana ovde) je na [`v1/`](./v1/).** U v2 je soba rekonstruisana iz izvora, sa poreklom svakog elementa (izmereno, izvedeno, pretpostavka, nepoznato). Ova prva verzija ima poznata odstupanja od izvora (nameštaj i figura kojih u ogledu nema, vidni ugao, visina oka, neizmerene visine na klizaču); v2 ih ispravlja.

## Pravila laba
- **Opsezi iz izvora.** Svaki klizač ide samo kroz opseg ili nivoe koje je izvor izmerio. Izvor stoji ispod klizača.
- **Doslovni citati.** Panel dokaza nosi kratke doslovne citate (≤260 znakova) sa DOI. Svaki citat je pri generisanju proveren nad punim tekstom izvora. Puni tekstovi nisu deo repoa.
- **Poštenje medija.** Ekran čuva poređenje (soba A svetlija ili viša od sobe B), ali ne stvarne cd/m² ni metre.
- **Ocena nije stanje.** Panel odvaja „kakva je soba“ od „kako se osećam“.
- Ovo je nastavno pomagalo, a ne ogled. Lab ne beleži nikakve podatke o korisniku.

## Pokretanje
Statičan sajt bez build koraka. Three.js je vendorovan u `vendor/three/` (MIT).
Lokalno: `npx serve .` ili bilo koji statički server. Test podataka: `node v1/tests/test.cjs` i `node v2/tests/test.cjs`.

## Licenca
Kod: MIT. Tekst laba: CC BY 4.0. Citati pripadaju svojim autorima i navode se pod pravom citiranja, uz punu atribuciju i DOI.
