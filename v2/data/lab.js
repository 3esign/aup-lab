// generisano iz lab.json (napravi_v2.cjs) — ne menjati ručno
export const LAB = {
 "verzija": "v2-osnova",
 "generisano": "2026-12-08",
 "medij": "ekran: poređenje važi, apsolutne mere ne",
 "statusi": {
  "izmereno": "vrednost stoji u izvoru",
  "izvedeno": "izračunato iz izmerenog",
  "pretpostavka": "odluka onoga ko rekonstruiše",
  "nepoznato": "izvor ćuti, nije mereno ili nije pročitano"
 },
 "razlozi": {
  "izvor_cuti": "izvor ćuti",
  "nije_mereno": "nije mereno",
  "nije_procitano": "nismo pročitali"
 },
 "izvori": {
  "PSY-P-94": {
   "oznaka": "Oberfeld, Hecht i Gamer 2010",
   "doi": "10.1080/17470211003646161",
   "url": "https://doi.org/10.1080/17470211003646161",
   "medij": "stereoskopska projekcija"
  },
  "PSY-P-159": {
   "oznaka": "von Castell, Hecht i Oberfeld 2017",
   "doi": "10.1080/17470218.2015.1136658",
   "url": "https://doi.org/10.1080/17470218.2015.1136658",
   "medij": "stereoskopska projekcija"
  },
  "PSY-P-204": {
   "oznaka": "Van de Perre i sar. 2023",
   "doi": "10.1177/14771535231154479",
   "url": "https://doi.org/10.1177/14771535231154479",
   "medij": "stvarna soba"
  },
  "PSY-P-160": {
   "oznaka": "Castell i sar. 2018",
   "doi": "10.1177/0018720818789524",
   "url": "https://doi.org/10.1177/0018720818789524",
   "medij": "hmd"
  },
  "PSY-P-173": {
   "oznaka": "Munakata i sar. 2006",
   "doi": "10.3130/aije.71.127_2",
   "url": "https://doi.org/10.3130/aije.71.127_2",
   "medij": "stvarno"
  },
  "PSY-P-20": {
   "oznaka": "Zhang i sar. 2023",
   "doi": "10.3389/fpsyg.2023.1284556",
   "url": "https://doi.org/10.3389/fpsyg.2023.1284556",
   "medij": "slika"
  },
  "PSY-P-37": {
   "oznaka": "Vries i sar. 2018",
   "doi": "10.1016/j.buildenv.2018.06.046",
   "url": "https://doi.org/10.1016/j.buildenv.2018.06.046",
   "medij": "stvarno"
  },
  "PSY-P-275": {
   "oznaka": "Vries i sar. 2021",
   "doi": "10.1016/j.buildenv.2021.107989",
   "url": "https://doi.org/10.1016/j.buildenv.2021.107989",
   "medij": "stvarno"
  },
  "PSY-P-202": {
   "oznaka": "Ru i sar. 2019",
   "doi": "10.1016/j.buildenv.2018.12.002",
   "url": "https://doi.org/10.1016/j.buildenv.2018.12.002",
   "medij": "stvarno"
  },
  "PSY-P-205": {
   "oznaka": "Li i sar. 2021",
   "doi": "10.1038/s41598-021-93523-y",
   "url": "https://doi.org/10.1038/s41598-021-93523-y",
   "medij": "stvarno"
  },
  "PSY-P-163": {
   "oznaka": "Castell i sar. 2021",
   "doi": "10.1037/xhp0000933",
   "url": "https://doi.org/10.1037/xhp0000933",
   "medij": "poredjenje"
  },
  "PSY-P-32": {
   "oznaka": "Chamilothori i sar. 2018",
   "doi": "10.1080/15502724.2017.1404918",
   "url": "https://doi.org/10.1080/15502724.2017.1404918",
   "medij": "poredjenje, stvarno, hmd"
  }
 },
 "soba": {
  "sirina": 4.5,
  "dubina": 6,
  "oko": {
   "visina": 1.7,
   "ispredPrednjegZida": 0.2
  },
  "vidniUgao": {
   "h": 66,
   "v": 52
  },
  "stub": {
   "sirina": 0.3,
   "udaljenosti": [
    3,
    4.5
   ]
  },
  "prag": 0.03,
  "visina": {
   "start": 3,
   "nivoi": [
    {
     "v": 2.3,
     "ogled": "2017 · ogled 2"
    },
    {
     "v": 2.4,
     "ogled": "2017 · ogled 2"
    },
    {
     "v": 2.5,
     "ogled": "2017 · ogled 2"
    },
    {
     "v": 2.9,
     "ogled": "2010 · 2017 ogledi 1 i 3"
    },
    {
     "v": 3,
     "ogled": "2010 · 2017 ogledi 1 i 3"
    },
    {
     "v": 3.1,
     "ogled": "2010 · 2017 ogled 3"
    },
    {
     "v": 3.3,
     "ogled": "2017 · ogled 2"
    },
    {
     "v": 3.4,
     "ogled": "2017 · ogled 2"
    },
    {
     "v": 3.5,
     "ogled": "2017 · ogled 2"
    }
   ],
   "praznine": [
    [
     2.5,
     2.9
    ],
    [
     3.1,
     3.3
    ]
   ]
  },
  "luminanse": {
   "zadnji": 13.02,
   "bocni": 9.48,
   "pod": 2.88,
   "plafonOgled1": 15.3
  },
  "plafon": {
   "start": "svetlo",
   "nivoi": [
    {
     "id": "svetlo",
     "naziv": "svetlosiv",
     "L": 17.51
    },
    {
     "id": "tamno",
     "naziv": "tamnosiv",
     "L": 1.05
    }
   ],
   "merenoNaVisinama": [
    2.9,
    3,
    3.1
   ],
   "efekatCm": 1.93
  },
  "sedmica5": {
   "luminansaZida": {
    "nivoi": [
     12,
     36,
     72,
     120
    ],
    "start": 36
   },
   "cct": {
    "nivoi": [
     2500,
     3075,
     4000,
     5715,
     10000
    ],
    "start": 4000
   }
  },
  "prikaz": {
   "belaSedmica2": 22,
   "belaSedmica5": 150,
   "adaptacija": 0.5,
   "jacinaPrelaza": 0.4,
   "poljeMreze": 0.375,
   "refleksijeSedmica5": {
    "zid": 0.5,
    "plafon": 0.7,
    "pod": 0.2
   }
  }
 },
 "zbir": {
  "izmereno": 15,
  "nepoznato": 6,
  "izvedeno": 3,
  "pretpostavka": 5
 },
 "elementi": [
  {
   "id": "tlocrt",
   "naziv": "Tlocrt 4,50 × 6,00 m",
   "status": "izmereno",
   "sidro": "tlocrt",
   "kratko": "4,50 × 6,00 m",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "(4.50 m width, 6.00 m depth) and a varying ceiling",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    },
    {
     "izvor": "PSY-P-94",
     "citat": "of 6.0 m and a constant width of 4.5 m",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    }
   ]
  },
  {
   "id": "visina",
   "naziv": "Visina plafona: devet izmerenih nivoa",
   "status": "izmereno",
   "sidro": "visina",
   "citati": [
    {
     "izvor": "PSY-P-94",
     "citat": "varied on three levels (2.9, 3.0, or 3.1 m)",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    },
    {
     "izvor": "PSY-P-159",
     "citat": "three steps (ceiling height alteration; 2.30, 2.40, 2.50",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    },
    {
     "izvor": "PSY-P-159",
     "citat": "m for the 2.40-m category and 3.30, 3.40, 3.50 m for",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    },
    {
     "izvor": "PSY-P-159",
     "citat": "varied in three steps (2.90, 3.00, 3.10 m); pillar height",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "praznine",
   "naziv": "Visine 2,50–2,90 m i 3,10–3,30 m",
   "status": "nepoznato",
   "razlog": "nije_mereno",
   "sidro": "praznina",
   "kratko": "nije mereno",
   "napomena": "Nijedan od dva izvora nije ispitao sobu na ovim visinama. Zato ih lab ne nudi: skala visine tu ima prekid."
  },
  {
   "id": "prag",
   "naziv": "Prag razlikovanja visine: oko 3 %",
   "status": "izvedeno",
   "sidro": "prag",
   "napomena": "Izvor daje prag kao udeo visine. Lab ga preračunava u centimetre za izabranu visinu (visina × 0,03) i crta ispod plafona.",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "The DL was about 3% of the physical ceiling height.",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "tekstura",
   "naziv": "Površine: sitnozrna siva tekstura",
   "status": "izmereno",
   "sidro": "zid",
   "kratko": "sitnozrna siva tekstura",
   "citati": [
    {
     "izvor": "PSY-P-94",
     "citat": "were covered with a fine-grained, grey-scale",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    }
   ]
  },
  {
   "id": "zrno",
   "naziv": "Uzorak i veličina zrna teksture",
   "status": "pretpostavka",
   "napomena": "Izvor kaže samo „fine-grained“. Slike iz rada nisu pregledane. Zrno u prikazu je proceduralni šum po našem izboru."
  },
  {
   "id": "lum-plafon",
   "naziv": "Plafon: 17,51 cd/m² svetlosiv, 1,05 cd/m² tamnosiv (ogled 3)",
   "status": "izmereno",
   "sidro": "plafon",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "The colorimetric values were Y = 17.51 cd m–2, x = .337, y = .359, and Y = 1.05 cd m–², x = .337, y = .352",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    },
    {
     "izvor": "PSY-P-159",
     "citat": "coloured light grey (Y = 15.30 cd m–2, x = .338, y",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ],
   "napomena": "U ogledima 1 i 2 plafon je imao 15,30 cd/m². Lab koristi dva nivoa iz ogleda 3."
  },
  {
   "id": "lum-zadnji",
   "naziv": "Zadnji zid: 13,02 cd/m²",
   "status": "izmereno",
   "sidro": "zadnji",
   "kratko": "13,02 cd/m²",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "medium grey (Y = 13.02 cd m–2, x = .353, y = .357, and Y = 9.48 cd m–2, x = .347, y = .353, respectively)",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "lum-bocni",
   "naziv": "Bočni zidovi: 9,48 cd/m²",
   "status": "izmereno",
   "sidro": "bocni",
   "kratko": "9,48 cd/m²",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "medium grey (Y = 13.02 cd m–2, x = .353, y = .357, and Y = 9.48 cd m–2, x = .347, y = .353, respectively)",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "lum-pod",
   "naziv": "Pod: 2,88 cd/m²",
   "status": "izmereno",
   "sidro": "pod",
   "kratko": "2,88 cd/m²",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "the floor was coloured dark grey (Y = 2.88 cd m–2, x",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "lum-ogled3-zidovi",
   "naziv": "Zidovi i pod u ogledu 3 isti kao u ogledu 1",
   "status": "pretpostavka",
   "napomena": "Ogled 3 navodi nove vrednosti samo za plafon i kaže da je postavka ista kao u ogledima 1 i 2. Da su zidovi i pod ostali isti, naše je čitanje."
  },
  {
   "id": "lum-2010",
   "naziv": "Luminanse tri siva nivoa u ogledu 2010",
   "status": "nepoznato",
   "razlog": "izvor_cuti",
   "napomena": "Rad iz 2010 imenuje nivoe (tamno, srednje, svetlo), ali u tekstu nema vrednosti u cd/m².",
   "citati": [
    {
     "izvor": "PSY-P-94",
     "citat": "at three levels (dark, medium, light)",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    }
   ]
  },
  {
   "id": "refleksije",
   "naziv": "Refleksije površina u računu svetla",
   "status": "izvedeno",
   "napomena": "Izvor daje luminanse, ne refleksije. Lab traži refleksije pri kojima srednja luminansa svake površine u računu odgovara izmerenoj; najsvetlija površina je vezana na 0,80 (pretpostavka)."
  },
  {
   "id": "svetlo-smer",
   "naziv": "Svetlo dolazi iz pravca posmatrača",
   "status": "izmereno",
   "sidro": "emiter",
   "citati": [
    {
     "izvor": "PSY-P-94",
     "citat": "was illuminated from the direction of the observer",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    },
    {
     "izvor": "PSY-P-94",
     "citat": "such that the luminosity of the rear wall appeared",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    }
   ]
  },
  {
   "id": "svetlo-izvor",
   "naziv": "Vrsta, broj i položaj izvora svetla",
   "status": "nepoznato",
   "razlog": "izvor_cuti",
   "sidro": "emiter",
   "kratko": "izvor svetla: nepoznat",
   "napomena": "Opisan je utisak, ne postavka svetla. Svaka svetiljka u sceni bila bi naša izmišljotina, pa je nema."
  },
  {
   "id": "svetlo-model",
   "naziv": "Račun svetla: prednja ravan kao ravnomeran difuzni izvor",
   "status": "pretpostavka",
   "napomena": "Da bi soba bila osvetljena „iz pravca posmatrača“, lab uzima da cela prednja ravan sija ravnomerno i računa odbijanja među površinama (radiozitet, mreža polja oko 40 cm). Čist račun daje jak prelaz duž bočnih zidova, a izvor kaže da su prelazi blagi. Zato lab iz računa uzima oblik prelaza, a jačinu slabi (stepen 0,4); srednja luminansa svake površine ostaje izmerena. Model i jačina su naši, ne podatak iz izvora."
  },
  {
   "id": "senke",
   "naziv": "Blagi prelazi senke u uglovima",
   "status": "izmereno",
   "sidro": "ugao",
   "kratko": "blagi prelazi senke",
   "citati": [
    {
     "izvor": "PSY-P-94",
     "citat": "Slight shading gradients",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    }
   ],
   "napomena": "U labu prelazi nastaju iz računa odbijenog svetla, nisu naslikani."
  },
  {
   "id": "oko-visina",
   "naziv": "Visina oka 1,70 m",
   "status": "izmereno",
   "sidro": "oko",
   "kratko": "oko 1,70 m",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "virtual eye-height was set constant at 1.70 m in",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "oko-polozaj",
   "naziv": "Posmatrač 20 cm ispred nevidljivog prednjeg zida",
   "status": "izmereno",
   "sidro": "oko-pod",
   "kratko": "20 cm ispred zida",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "The observer’s virtual position was 20 cm in front of",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    },
    {
     "izvor": "PSY-P-94",
     "citat": "The distance from the rear wall was fixed to 6.0 m.",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    }
   ],
   "napomena": "Rad iz 2010 stavlja posmatrača tačno na prednji zid (6,0 m od zadnjeg)."
  },
  {
   "id": "oko-tumacenje",
   "naziv": "„Ispred“ čitamo kao van sobe: 6,20 m od zadnjeg zida",
   "status": "pretpostavka",
   "napomena": "Tekst iz 2017 ne kaže sa koje strane nevidljivog zida je posmatrač. Biramo spoljnu stranu, jer zid inače ne bi morao biti nevidljiv."
  },
  {
   "id": "oko-2010",
   "naziv": "Visina oka u ogledu 2010",
   "status": "nepoznato",
   "razlog": "izvor_cuti",
   "napomena": "Rad iz 2010 ne navodi visinu oka u virtuelnoj sobi."
  },
  {
   "id": "ugao",
   "naziv": "Vidni ugao 66° × 52°",
   "status": "izmereno",
   "sidro": "kadar",
   "kratko": "66° × 52°",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "66° horizontally × 52° vertically.",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "ugao-racun",
   "naziv": "Isti ugao iz mera platna: 2·atan(1,30/2,0) = 66,0° i 2·atan(0,965/2,0) = 51,5°",
   "status": "izvedeno",
   "citati": [
    {
     "izvor": "PSY-P-94",
     "citat": "projection screen (2.60 m horizontally, 1.93 m",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    },
    {
     "izvor": "PSY-P-94",
     "citat": "The participant was seated at a distance of 2.0",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    }
   ],
   "napomena": "Račun iz rada 2010 slaže se sa uglom navedenim 2017. Kadar laba ima taj ugao i taj odnos stranica."
  },
  {
   "id": "stub",
   "naziv": "Stub za poređenje visine, širine 30 cm",
   "status": "izmereno",
   "sidro": "stub",
   "kratko": "stub 30 cm",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "upright cylinder with a width of 30 cm) was presented",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "stub-polozaj",
   "naziv": "Stub stoji 3,00 ili 4,50 m od prednjeg zida",
   "status": "izmereno",
   "sidro": "stub2",
   "kratko": "3,00 i 4,50 m",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "lated distance of 3.00 m or 4.50 m to the virtual room’s",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ]
  },
  {
   "id": "stub-sam",
   "naziv": "Dok se prikazuje stub, od sobe se vidi samo pod",
   "status": "izmereno",
   "citati": [
    {
     "izvor": "PSY-P-159",
     "citat": "only the floor of the virtual room was visible",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    }
   ],
   "napomena": "Soba i stub se u ogledu nikad ne vide zajedno. U kadru laba prekidač „stub“ zato sakriva zidove i plafon."
  },
  {
   "id": "stub-visina",
   "naziv": "Visina stuba u prikazu jednaka visini plafona",
   "status": "pretpostavka",
   "napomena": "U ogledu se visina stuba menja u koracima oko visine plafona. Lab crta jedan stub, visok kao izabrani plafon."
  },
  {
   "id": "stub-boja",
   "naziv": "Boja i svetlina stuba",
   "status": "nepoznato",
   "razlog": "nije_procitano",
   "napomena": "U tekstu koji imamo nismo našli vrednost za stub. Lab ga crta sivo, svetline zadnjeg zida; meka senka pod stubom je naš dodatak."
  },
  {
   "id": "prazno",
   "naziv": "Prozori, vrata, nameštaj, ljudi",
   "status": "nepoznato",
   "razlog": "izvor_cuti",
   "sidro": "sredina",
   "kratko": "soba je prazna",
   "napomena": "Opis sobe ih ne pominje, pa ih lab ne crta. Prva verzija laba ih je dodala bez oznake; to je bila greška."
  }
 ],
 "obrasci": [
  {
   "id": "O-01",
   "sedmica": 2,
   "naziv": "Visina se vidi tačno, ali grubo",
   "kanal": "opažaj",
   "tvrdnja": "Procenjena visina prati stvarnu (2,30–3,50 m) uz prag razlikovanja ~3%; svetao plafon i zidovi dižu opaženu visinu za svega 1,4–4,5 cm.",
   "snaga": "jako",
   "uslov": "prazna soba 4,5 × 6,0 m, posmatrač miruje i gleda ka zadnjem zidu",
   "nalaz": "Procena prati stvarnu visinu. Dve visine se razlikuju tek kad je razlika veća od oko 3 % (na 3 m oko 9 cm).",
   "medij": "stereoskopska projekcija · hmd",
   "dokazi": [
    {
     "izvor": "PSY-P-159",
     "citat": "The DL was about 3% of the physical ceiling height.",
     "objasnjenje": "Prag razlikovanja: oko 3% visine (na 3 m ≈ 9 cm).",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    },
    {
     "izvor": "PSY-P-159",
     "citat": "values and physical ceiling height, b = 1.0023,",
     "objasnjenje": "Procena visine prati stvarnu u opsegu 2,30–3,50 m (nagib ≈ 1).",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    },
    {
     "izvor": "PSY-P-159",
     "citat": "+1.93 cm higher if the room was presented with the",
     "objasnjenje": "Svetao plafon: opažena visina viša za oko 2 cm.",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5"
    },
    {
     "izvor": "PSY-P-160",
     "citat": "brighter ceilings were estimated to be 1.40 cm",
     "objasnjenje": "Svetliji obojeni plafon: procena viša za oko 1,4 cm.",
     "doslovno": true,
     "txtSha256": "7e17669f81e79ecc0269e324fbf87d8c326aadd895fce0fae9a80a406fb974e5"
    },
    {
     "izvor": "PSY-P-94",
     "citat": "and the walls in a light colour. You are free to",
     "objasnjenje": "Pravilo autora: plafon i zidovi svetli.",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4"
    }
   ],
   "nepoznato": [
    "stvarna soba",
    "nameštena soba",
    "posmatrač koji hoda",
    "visine u prekidima skale"
   ],
   "opovrgava": null
  },
  {
   "id": "O-02",
   "sedmica": 2,
   "naziv": "Svetao plafon diže sobu, za manje nego što oko razlikuje",
   "kanal": "opažaj",
   "snaga": "jako",
   "uslov": "ista soba; menja se samo svetlina plafona (17,51 prema 1,05 cd/m²)",
   "nalaz": "Sa svetlim plafonom soba je procenjena kao viša za oko 2 cm. Prag razlikovanja je oko 9 cm, pa se efekat meri, ali se ne primećuje golim okom. Svetlina zidova deluje u istom smeru i približno se sabira.",
   "medij": "stereoskopska projekcija",
   "dokazi": [
    {
     "izvor": "PSY-P-159",
     "citat": "the far position, then the mean PSE was on average +1.93 cm higher if the room was presented with the",
     "doslovno": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5",
     "objasnjenje": "Svetao plafon: tačka jednakosti viša za 1,93 cm."
    },
    {
     "izvor": "PSY-P-94",
     "citat": "additionally increased with wall lightness, and the effects of wall lightness and ceiling lightness",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4",
     "objasnjenje": "Svetlina zidova dodatno diže opaženu visinu."
    },
    {
     "izvor": "PSY-P-94",
     "citat": "were roughly additive, incompatible with a simple effect of the lightness contrast between the",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4",
     "objasnjenje": "Efekti se sabiraju; kontrast plafona i zidova nije mehanizam."
    },
    {
     "izvor": "PSY-P-94",
     "citat": "the floor lightness has no significant effect on perceived height",
     "doslovno": true,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4",
     "objasnjenje": "Svetlina poda ne menja opaženu visinu."
    }
   ],
   "nepoznato": [
    "svetlina plafona na visinama van 2,90–3,10 m",
    "boja umesto sive",
    "dnevno svetlo"
   ],
   "opovrgava": {
    "id": "M-01",
    "mit": "Plafon mora biti svetliji od zidova da bi soba delovala više (pravilo kontrasta).",
    "nalaz": "Svetao plafon i svetli zidovi dižu sobu svaki za sebe i efekti se sabiraju. Tamni zidovi uz svetao plafon ne pomažu."
   }
  },
  {
   "id": "O-04",
   "sedmica": 2,
   "naziv": "Niska soba dobija lošiju ocenu; raspoloženje ostaje",
   "kanal": "ocena sobe",
   "tvrdnja": "Ocena sobe pada tek ispod ~2,4 m; lično raspoloženje ostaje mirno; jasna emocija tek na krajnostima (2,26 m gađenje, 19,5 m strahopoštovanje).",
   "snaga": "umereno",
   "uslov": "učionice i galerije različite visine",
   "nalaz": "Najniže sobe (oko 2,4 m) ocenjuju se lošije od viših. Raspoloženje posmatrača se pri tome ne menja.",
   "medij": "stvarno · slika",
   "dokazi": [
    {
     "izvor": "PSY-P-173",
     "citat": "larger between the lowestheight and other two heig｝1t than between the highest and the second ．",
     "objasnjenje": "Učionice: najniža visina (2,4 m) se razlikuje oštrije od viših.",
     "doslovno": true,
     "txtSha256": "88144416fd9c131acebbb7386173dfb6c5e69f150c16934f63997e48b964cff6"
    },
    {
     "izvor": "PSY-P-20",
     "citat": "No significant differences were found between the reference height (4.79 m) and comparison heights (2.26, 2.96, 3.66, 5.92, 7.74, and 9.57 m) in any groups, indicating that ceiling height might not play a major role in the experience of anger.",
     "objasnjenje": "Galerija u 360-VR: bes se ne menja ni na 2,26 ni na 9,57 m.",
     "doslovno": true,
     "txtSha256": "4e12542cef501de7ddcb91e5b36069424652648ca7aedbde26bccf3b151e5932"
    }
   ],
   "nepoznato": [
    "stvarne sobe",
    "dugi boravak"
   ],
   "opovrgava": null
  },
  {
   "id": "O-03",
   "sedmica": 5,
   "naziv": "Zid nosi svetlinu sobe",
   "kanal": "ocena sobe",
   "tvrdnja": "Opaženu svetlinu određuje luminansa zida (Stivens b=0,33, R²=,99; CCT nulti); sklonost zasićuje ~72 cd/m², vrh 4000–5700 K; privlačnost dižu zid i indirektan plafon, ne lux na stolu; raspored menja karakter sobe.",
   "snaga": "jako/umereno",
   "uslov": "stvarna kancelarija bez prozora, posmatrač sedi, scene se porede u parovima",
   "nalaz": "Svetliji zid znači svetliju sobu. Sklonost raste do oko 72 cd/m²; 120 cd/m² ne donosi dalje poboljšanje. Raspoloženje se ne pomera.",
   "medij": "stvarna soba · stvarno",
   "dokazi": [
    {
     "izvor": "PSY-P-204",
     "citat": "Scene preference increased as wall luminance increased to ≈72 cd m−2",
     "doslovno": true,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144",
     "objasnjenje": "Sklonost raste do oko 72 cd/m²."
    },
    {
     "izvor": "PSY-P-204",
     "citat": "Five CCT values were chosen: two ‘warm white’ values of 2500 K and 3075 K",
     "doslovno": true,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144",
     "objasnjenje": "Pet ispitanih temperatura boje."
    },
    {
     "izvor": "PSY-P-204",
     "citat": "A two-interval forced-choice experiment was conducted with 20 lighting scenes derived from 5 CCT levels (2500 to 10 000 K) and 4 luminance levels (12 to 120 cd m−2 ).",
     "objasnjenje": "Mreža ogleda: 5 CCT × 4 nivoa luminanse zida, stvarna soba.",
     "doslovno": true,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144"
    },
    {
     "izvor": "PSY-P-204",
     "citat": "Lighting scene 13 (72 cd m−2 , 4000 K) had the highest preference estimate, followed by scenes 18 (120 cd m−2 , 4000 K) and 14 (72 cd m−2 , 5715 K), respectively.",
     "objasnjenje": "Najpoželjnije: 72 cd/m² pri 4000 K.",
     "doslovno": true,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144"
    },
    {
     "izvor": "PSY-P-37",
     "citat": "Room appraisal increased significantly with higher wall luminance, both on attractiveness and illumination.",
     "objasnjenje": "Svetliji zid podiže ocenu privlačnosti sobe.",
     "doslovno": true,
     "txtSha256": "6d18153cc7f59b3e2e514e9398a1f7606c8b1838a19f666b489db304eb18affc"
    },
    {
     "izvor": "PSY-P-37",
     "citat": "No effects were found on the pleasure, arousal or dominance dimensions of emotion ratings by the participants, nor were effects found on the performance of divergent and convergent problem-solving tasks.",
     "objasnjenje": "…ali ne pomera emocije (PAD) ni rešavanje zadataka.",
     "doslovno": true,
     "txtSha256": "6d18153cc7f59b3e2e514e9398a1f7606c8b1838a19f666b489db304eb18affc"
    },
    {
     "izvor": "PSY-P-275",
     "citat": "In general, more indirect light and a more uniform ceiling distribution were appreciated, but not for all participants to the same extent. Participants could be classified into two main groups",
     "objasnjenje": "Više indirektnog svetla na plafonu, uz podelu ispitanika.",
     "doslovno": true,
     "txtSha256": "6d18153cc7f59b3e2e514e9398a1f7606c8b1838a19f666b489db304eb18affc"
    }
   ],
   "nepoznato": [
    "mere sobe iz ogleda (u radu su na slici 1, koju nismo pročitali)",
    "galerija umesto kancelarije"
   ],
   "prenos": "Soba na ekranu nije soba iz ovog ogleda. Nalaz iz stvarne kancelarije prikazan je u sobi iz ogleda o visini, pa su konture sobe u ovoj sedmici isprekidane.",
   "opovrgava": null
  },
  {
   "id": "O-05",
   "sedmica": 5,
   "naziv": "Boja svetla ima svoj vrh, nezavisno od jačine",
   "kanal": "ocena sobe",
   "tvrdnja": "Nijedan kontrolisani ogled u stvarnoj sobi ne nalazi interakciju jačine svetla i CCT; slabo toplo svetlo (2500 K) nije poželjnije.",
   "snaga": "jako protiv",
   "uslov": "ista kancelarija; 5 temperatura boje × 4 luminanse zida",
   "nalaz": "Sklonost raste od 2500 K do oko 4000 K, pa opada ka 10 000 K. Taj oblik je isti na svakoj luminansi zida.",
   "medij": "stvarna soba · stvarno",
   "dokazi": [
    {
     "izvor": "PSY-P-204",
     "citat": "the preference increased up to ≈4000 K, followed by a substantial decline from 5715 K to 10 000 K",
     "doslovno": true,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144",
     "objasnjenje": "Vrh oko 4000 K, pad ka hladnom svetlu."
    },
    {
     "izvor": "PSY-P-204",
     "citat": "In addition, visual analysis of the preference estimates reveals no interaction effect between CCT and luminance, as confirmed by a linear regression model (not reported for brevity).",
     "objasnjenje": "Nema interakcije CCT × luminansa — jezgro Kruithofove tvrdnje.",
     "doslovno": true,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144"
    },
    {
     "izvor": "PSY-P-204",
     "citat": "This confirms a significant increase in preference for CCT from 2500 K to 4000 K, followed by no significant change in preference between 4000 K & 5715 K and a significant decrease of preference from 5715 K to 10 000 K.",
     "objasnjenje": "Sklonost raste 2500→4000 K, pa se ne menja.",
     "doslovno": true,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144"
    },
    {
     "izvor": "PSY-P-202",
     "citat": "The study employed a 2 within (Illuminance level: 1000 lx vs.100 lx) by 2 between (CCT: 6500 K",
     "objasnjenje": "Ogled 100 vs 1000 lx × 3000 vs 6500 K.",
     "doslovno": true,
     "txtSha256": "1c9377e77bf1e16aad53d721e3fe764a46d78aba3d32d01c40320adfc317b5b2"
    },
    {
     "izvor": "PSY-P-205",
     "citat": "A 2 (CCT level: 2700 K vs. 6500 K, between-subjects) × 2 (Illuminance: 100 lx vs. 1000 lx at eye level, within-subjects) mixed-model design was employed in the current study.",
     "objasnjenje": "Ogled 100 vs 1000 lx × 2700 vs 6500 K.",
     "doslovno": true,
     "txtSha256": "c919b904ae04a11a7564756f8e2b0c47109b69f24699f294b07a2e61ab537f1c"
    }
   ],
   "nepoznato": [
    "dnevno svetlo",
    "druge namene prostora"
   ],
   "opovrgava": {
    "id": "M-02",
    "mit": "Kruithofova kriva: toplo svetlo prija samo kad je slabo, hladno samo kad je jako.",
    "nalaz": "Ogledi ne nalaze vezu između temperature boje i jačine svetla. Najbolja temperatura boje je ista na svim ispitanim nivoima."
   }
  }
 ],
 "pravilaMedija": {
  "id": "T9",
  "naziv": "Ekran čuva poređenje, ne i stvarne mere",
  "tvrdnja": "Ekran i VR čuvaju relativni poredak soba, ali ne apsolutne dimenzije (~20% kraća dubina), vršnu luminansu ni pozitivan afekat obnove.",
  "snaga": "jako",
  "dokazi": [
   {
    "izvor": "PSY-P-163",
    "citat": "ceived depth was considerably larger in the real-room condition (670.46 cm) than in the congruent-VR-ﬁrst condition (543.24 cm) and the incongruent-VR-ﬁrst condition (530.67 cm; see Figure 8)",
    "objasnjenje": "Dubina u VR procenjena kraće nego u stvarnoj sobi.",
    "doslovno": true,
    "txtSha256": "7a9d9c89819aba151d8e49ec5178bc898b6a3da40ec503d73fcac0ca54aced28"
   },
   {
    "izvor": "PSY-P-163",
    "citat": "Both media yielded comparable results, which indicates that eye-height information is processed similarly in virtual and genuine reality.",
    "objasnjenje": "Ali poredak i efekti su uporedivi.",
    "doslovno": true,
    "txtSha256": "7a9d9c89819aba151d8e49ec5178bc898b6a3da40ec503d73fcac0ca54aced28"
   },
   {
    "izvor": "PSY-P-32",
    "citat": "Although the maximum luminance of the display is up to 300 cd/m 2, in this experiment the maximum luminance measured on the display was 80 cd/m 2 and 40 cd/m2 on the lens due to software limitations.",
    "objasnjenje": "Ekran naočara nije davao više od 80 cd/m².",
    "doslovno": true,
    "txtSha256": "92439200de941cdd5acf3cb311935c311f658d77b53decc4672bf1745fea5e61"
   }
  ]
 },
 "poluge": {
  "dozivljaj": "deluje više",
  "redovi": [
   {
    "poluga": "Stvarna visina",
    "dejstvo": "procena je prati; razlika se vidi tek iznad oko 3 %",
    "status": "izmereno",
    "obrazac": "O-01"
   },
   {
    "poluga": "Svetao plafon",
    "dejstvo": "diže, za oko 2 cm (ispod praga)",
    "status": "izmereno",
    "obrazac": "O-02"
   },
   {
    "poluga": "Svetli zidovi",
    "dejstvo": "dižu, približno se sabira sa plafonom",
    "status": "izmereno",
    "obrazac": "O-02"
   },
   {
    "poluga": "Svetao pod",
    "dejstvo": "bez značajnog efekta",
    "status": "izmereno",
    "obrazac": "O-02"
   },
   {
    "poluga": "Plafon svetliji od zidova",
    "dejstvo": "kontrast nije mehanizam",
    "status": "mit",
    "obrazac": "O-02"
   },
   {
    "poluga": "Nameštaj, dnevno svetlo, hodanje",
    "dejstvo": "ova dva izvora to nisu ispitala",
    "status": "nepoznato",
    "obrazac": null
   }
  ]
 }
};
