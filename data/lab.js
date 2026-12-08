// generisano iz lab.json (napravi_lab.cjs) — ne menjati ručno
export const LAB = {
 "verzija": "F1",
 "generisano": "2026-12-08",
 "izvorPolice": "Svemir polica psihologije prostora (439 kartica, polica 13/13, 08.12.2026)",
 "medij": "ekran: poređenje važi, apsolutne mere ne",
 "kontrole": {
  "visina": {
   "min": 2.3,
   "max": 3.5,
   "korak": 0.05,
   "start": 2.7,
   "jedinica": "m",
   "izvor": [
    "PSY-P-159",
    "generalized to a wider range of ceiling heights (2.30 m to 3.50 m)"
   ],
   "tvrdnje": [
    "T1",
    "T2"
   ],
   "izvorCitat": "generalized to a wider range of ceiling heights (2.30 m to 3.50 m)"
  },
  "svetlinaPovrsina": {
   "vrednosti": [
    "tamno",
    "svetlo"
   ],
   "start": "svetlo",
   "izvor": [
    "PSY-P-159",
    10
   ],
   "tvrdnje": [
    "T1"
   ],
   "izvorCitat": "+1.93 cm higher if the room was presented with the"
  },
  "luminansaZida": {
   "vrednosti": [
    12,
    36,
    72,
    120
   ],
   "start": 36,
   "jedinica": "cd/m²",
   "izvor": [
    "PSY-P-204",
    0
   ],
   "tvrdnje": [
    "T4"
   ],
   "izvorCitat": "A two-interval forced-choice experiment was conducted with 20 lighting scenes derived from 5 CCT levels (2500 to 10 000 K) and 4 luminance levels (12 to 120 cd m−2 )."
  },
  "cct": {
   "min": 2500,
   "max": 10000,
   "korak": 100,
   "start": 4000,
   "jedinica": "K",
   "izvor": [
    "PSY-P-204",
    0
   ],
   "tvrdnje": [
    "T4",
    "T5"
   ],
   "izvorCitat": "A two-interval forced-choice experiment was conducted with 20 lighting scenes derived from 5 CCT levels (2500 to 10 000 K) and 4 luminance levels (12 to 120 cd m−2 )."
  },
  "lux": {
   "vrednosti": [
    100,
    1000
   ],
   "start": 100,
   "jedinica": "lx",
   "izvor": [
    "PSY-P-202",
    0
   ],
   "tvrdnje": [
    "T5"
   ],
   "izvorCitat": "The study employed a 2 within (Illuminance level: 1000 lx vs.100 lx) by 2 between (CCT: 6500 K"
  }
 },
 "tvrdnje": [
  {
   "id": "T1",
   "sedmica": "2",
   "promenljiva": "visina (opažaj)",
   "snaga": "jako",
   "tvrdnja": "Procenjena visina prati stvarnu (2,30–3,50 m) uz prag razlikovanja ~3%; svetao plafon i zidovi dižu opaženu visinu za svega 1,4–4,5 cm.",
   "dokazi": [
    {
     "izvor": {
      "id": "PSY-P-159",
      "oznaka": "Castell i sar. 2017",
      "naslov": "Measuring perceived ceiling height in a visual comparison task",
      "doi": "10.1080/17470218.2015.1136658",
      "url": "https://doi.org/10.1080/17470218.2015.1136658",
      "medij": [
       "projekcija"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Prag razlikovanja: oko 3% visine (na 3 m ≈ 9 cm).",
     "citat": "The DL was about 3% of the physical ceiling height.",
     "tema": "citat proveren direktno nad txt (van paketa police)",
     "vanPolice": true,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-159",
      "oznaka": "Castell i sar. 2017",
      "naslov": "Measuring perceived ceiling height in a visual comparison task",
      "doi": "10.1080/17470218.2015.1136658",
      "url": "https://doi.org/10.1080/17470218.2015.1136658",
      "medij": [
       "projekcija"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Procena visine prati stvarnu u opsegu 2,30–3,50 m (nagib ≈ 1).",
     "citat": "values and physical ceiling height, b = 1.0023,",
     "tema": "Exp 2 (2.30–3.50 m): PSE vs physical ceiling height slope b = 1.0023, 95% CI [0.9495, 1.0551]; R2 = .92.",
     "vanPolice": false,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-159",
      "oznaka": "Castell i sar. 2017",
      "naslov": "Measuring perceived ceiling height in a visual comparison task",
      "doi": "10.1080/17470218.2015.1136658",
      "url": "https://doi.org/10.1080/17470218.2015.1136658",
      "medij": [
       "projekcija"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Svetao plafon: opažena visina viša za oko 2 cm.",
     "citat": "+1.93 cm higher if the room was presented with the",
     "tema": "Far pillar: PSE +1.93 cm higher with light vs dark ceiling; post hoc t(21) = 3.692, p = .001, dz = 0.79.",
     "vanPolice": false,
     "txtSha256": "bbd3f050ef63baddcf6f6c2fd8699ca977f0688151be8c6dd5d9e870d1b8a8d5",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-160",
      "oznaka": "Castell i sar. 2018",
      "naslov": "Which Attribute of Ceiling Color Influences Perceived Room Height?",
      "doi": "10.1177/0018720818789524",
      "url": "https://doi.org/10.1177/0018720818789524",
      "medij": [
       "hmd"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Svetliji obojeni plafon: procena viša za oko 1,4 cm.",
     "citat": "brighter ceilings were estimated to be 1.40 cm",
     "tema": "Effect size in cm: brighter chromatic ceilings estimated on average 1.40 cm higher (SD = 2.97 cm) than darker ones.",
     "vanPolice": false,
     "txtSha256": "7e17669f81e79ecc0269e324fbf87d8c326aadd895fce0fae9a80a406fb974e5",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-94",
      "oznaka": "Oberfeld i sar. 2010",
      "naslov": "Surface Lightness Influences Perceived Room Height",
      "doi": "10.1080/17470211003646161",
      "url": "https://doi.org/10.1080/17470211003646161",
      "medij": [
       "projekcija"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Pravilo autora: plafon i zidovi svetli.",
     "citat": "and the walls in a light colour. You are free to",
     "tema": "Proposed rule of thumb: paint both ceiling and walls light; floor colour is free because it has no effect on perceived height.",
     "vanPolice": false,
     "txtSha256": "62142cfd1fc99e604318a29bb7766066e6203a24b1b2bca057b785572d9802b4",
     "doslovno": true
    }
   ]
  },
  {
   "id": "T2",
   "sedmica": "2",
   "promenljiva": "visina (ocena vs stanje)",
   "snaga": "umereno",
   "tvrdnja": "Ocena sobe pada tek ispod ~2,4 m; lično raspoloženje ostaje mirno; jasna emocija tek na krajnostima (2,26 m gađenje, 19,5 m strahopoštovanje).",
   "dokazi": [
    {
     "izvor": {
      "id": "PSY-P-173",
      "oznaka": "Munakata i sar. 2006",
      "naslov": "Influence of the ceiling height of classrooms on its acoustic and lighting environment and students' evaluation",
      "doi": "10.3130/aije.71.127_2",
      "url": "https://doi.org/10.3130/aije.71.127_2",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Učionice: najniža visina (2,4 m) se razlikuje oštrije od viših.",
     "citat": "larger between the lowestheight and other two heig｝1t than between the highest and the second ．",
     "tema": "English abstract finding that 2.4 m differs more sharply from higher ceilings",
     "vanPolice": false,
     "txtSha256": "88144416fd9c131acebbb7386173dfb6c5e69f150c16934f63997e48b964cff6",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-20",
      "oznaka": "Zhang i sar. 2023",
      "naslov": "Uncovering the connection between ceiling height and emotional reactions in art galleries with editable 360-degree VR panoramic scenes",
      "doi": "10.3389/fpsyg.2023.1284556",
      "url": "https://doi.org/10.3389/fpsyg.2023.1284556",
      "medij": [
       "slika"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Galerija u 360-VR: bes se ne menja ni na 2,26 ni na 9,57 m.",
     "citat": "No significant differences were found between the reference height (4.79 m) and comparison heights (2.26, 2.96, 3.66, 5.92, 7.74, and 9.57 m) in any groups, indicating that ceiling height might not play a major role in the experience of anger.",
     "tema": "Visina plafona po Moduloru u 360-VR galeriji (Zhang 2023) — odsustvo razlike u besu kroz sve visine (2,26–9,57 m)",
     "vanPolice": false,
     "txtSha256": "4e12542cef501de7ddcb91e5b36069424652648ca7aedbde26bccf3b151e5932",
     "doslovno": true
    }
   ]
  },
  {
   "id": "T4",
   "sedmica": "5",
   "promenljiva": "svetlo (luminansa i raspodela)",
   "snaga": "jako/umereno",
   "tvrdnja": "Opaženu svetlinu određuje luminansa zida (Stivens b=0,33, R²=,99; CCT nulti); sklonost zasićuje ~72 cd/m², vrh 4000–5700 K; privlačnost dižu zid i indirektan plafon, ne lux na stolu; raspored menja karakter sobe.",
   "dokazi": [
    {
     "izvor": {
      "id": "PSY-P-204",
      "oznaka": "Perre i sar. 2023",
      "naslov": "The effect of correlated colour temperature and wall luminance on spatial brightness and scene preference in a windowless office setup",
      "doi": "10.1177/14771535231154479",
      "url": "https://doi.org/10.1177/14771535231154479",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Mreža ogleda: 5 CCT × 4 nivoa luminanse zida, stvarna soba.",
     "citat": "A two-interval forced-choice experiment was conducted with 20 lighting scenes derived from 5 CCT levels (2500 to 10 000 K) and 4 luminance levels (12 to 120 cd m−2 ).",
     "tema": "design_2ifc_scenes",
     "vanPolice": false,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-204",
      "oznaka": "Perre i sar. 2023",
      "naslov": "The effect of correlated colour temperature and wall luminance on spatial brightness and scene preference in a windowless office setup",
      "doi": "10.1177/14771535231154479",
      "url": "https://doi.org/10.1177/14771535231154479",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Najpoželjnije: 72 cd/m² pri 4000 K.",
     "citat": "Lighting scene 13 (72 cd m−2 , 4000 K) had the highest preference estimate, followed by scenes 18 (120 cd m−2 , 4000 K) and 14 (72 cd m−2 , 5715 K), respectively.",
     "tema": "top_preferred_scenes",
     "vanPolice": false,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-37",
      "oznaka": "Vries i sar. 2018",
      "naslov": "Lighting up the office: The effect of wall luminance on room appraisal, office workers' performance, and subjective alertness",
      "doi": "10.1016/j.buildenv.2018.06.046",
      "url": "https://doi.org/10.1016/j.buildenv.2018.06.046",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Svetliji zid podiže ocenu privlačnosti sobe.",
     "citat": "Room appraisal increased significantly with higher wall luminance, both on attractiveness and illumination.",
     "tema": "izolovana zidna luminansa (12, 36 i 72 cd/m2 pri ~500 lx na stolu, N=37) značajno podiže procenu privlačnosti i osvetljenosti sobe",
     "vanPolice": false,
     "txtSha256": "6d18153cc7f59b3e2e514e9398a1f7606c8b1838a19f666b489db304eb18affc",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-37",
      "oznaka": "Vries i sar. 2018",
      "naslov": "Lighting up the office: The effect of wall luminance on room appraisal, office workers' performance, and subjective alertness",
      "doi": "10.1016/j.buildenv.2018.06.046",
      "url": "https://doi.org/10.1016/j.buildenv.2018.06.046",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "…ali ne pomera emocije (PAD) ni rešavanje zadataka.",
     "citat": "No effects were found on the pleasure, arousal or dominance dimensions of emotion ratings by the participants, nor were effects found on the performance of divergent and convergent problem-solving tasks.",
     "tema": "nulti efekat na PAD dimenzije emocija i na divergentno/konvergentno rešavanje problema (AUT, RAT) i Stroop posle Holmove korekcije",
     "vanPolice": false,
     "txtSha256": "6d18153cc7f59b3e2e514e9398a1f7606c8b1838a19f666b489db304eb18affc",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-275",
      "oznaka": "Vries i sar. 2021",
      "naslov": "Putting the ceiling center stage — The impact of direct/indirect lighting on room appraisal",
      "doi": "10.1016/j.buildenv.2021.107989",
      "url": "https://doi.org/10.1016/j.buildenv.2021.107989",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Više indirektnog svetla na plafonu, uz podelu ispitanika.",
     "citat": "In general, more indirect light and a more uniform ceiling distribution were appreciated, but not for all participants to the same extent. Participants could be classified into two main groups",
     "tema": "više indirektnog svetla i ravnomernija raspodela na plafonu u celini ocenjeni povoljnije, ali uz podelu učesnika u dve podgrupe",
     "vanPolice": false,
     "txtSha256": "6d18153cc7f59b3e2e514e9398a1f7606c8b1838a19f666b489db304eb18affc",
     "doslovno": true
    }
   ]
  },
  {
   "id": "T5",
   "sedmica": "5",
   "promenljiva": "mit: Kruithofova kriva",
   "snaga": "jako protiv",
   "tvrdnja": "Nijedan kontrolisani ogled u stvarnoj sobi ne nalazi interakciju jačine svetla i CCT; slabo toplo svetlo (2500 K) nije poželjnije.",
   "dokazi": [
    {
     "izvor": {
      "id": "PSY-P-204",
      "oznaka": "Perre i sar. 2023",
      "naslov": "The effect of correlated colour temperature and wall luminance on spatial brightness and scene preference in a windowless office setup",
      "doi": "10.1177/14771535231154479",
      "url": "https://doi.org/10.1177/14771535231154479",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Nema interakcije CCT × luminansa — jezgro Kruithofove tvrdnje.",
     "citat": "In addition, visual analysis of the preference estimates reveals no interaction effect between CCT and luminance, as confirmed by a linear regression model (not reported for brevity).",
     "tema": "kruithof_no_interaction",
     "vanPolice": false,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-204",
      "oznaka": "Perre i sar. 2023",
      "naslov": "The effect of correlated colour temperature and wall luminance on spatial brightness and scene preference in a windowless office setup",
      "doi": "10.1177/14771535231154479",
      "url": "https://doi.org/10.1177/14771535231154479",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Sklonost raste 2500→4000 K, pa se ne menja.",
     "citat": "This confirms a significant increase in preference for CCT from 2500 K to 4000 K, followed by no significant change in preference between 4000 K & 5715 K and a significant decrease of preference from 5715 K to 10 000 K.",
     "tema": "preference_cct_inverted_u",
     "vanPolice": false,
     "txtSha256": "7bcdf3b88c8f86fb9d2968eba1fe11f382c50025ede99b54dbb5a99d7dec8144",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-202",
      "oznaka": "Ru i sar. 2019",
      "naslov": "Non-image forming effects of illuminance and correlated color temperature of office light on alertness, mood, and performance across cognitive domains",
      "doi": "10.1016/j.buildenv.2018.12.002",
      "url": "https://doi.org/10.1016/j.buildenv.2018.12.002",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Ogled 100 vs 1000 lx × 3000 vs 6500 K.",
     "citat": "The study employed a 2 within (Illuminance level: 1000 lx vs.100 lx) by 2 between (CCT: 6500 K",
     "tema": "design_mixed_2x2",
     "vanPolice": false,
     "txtSha256": "1c9377e77bf1e16aad53d721e3fe764a46d78aba3d32d01c40320adfc317b5b2",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-205",
      "oznaka": "Li i sar. 2021",
      "naslov": "Effects of illuminance and correlated color temperature of indoor light on emotion perception",
      "doi": "10.1038/s41598-021-93523-y",
      "url": "https://doi.org/10.1038/s41598-021-93523-y",
      "medij": [
       "stvarno"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Ogled 100 vs 1000 lx × 2700 vs 6500 K.",
     "citat": "A 2 (CCT level: 2700 K vs. 6500 K, between-subjects) × 2 (Illuminance: 100 lx vs. 1000 lx at eye level, within-subjects) mixed-model design was employed in the current study.",
     "tema": "design",
     "vanPolice": false,
     "txtSha256": "c919b904ae04a11a7564756f8e2b0c47109b69f24699f294b07a2e61ab537f1c",
     "doslovno": true
    }
   ]
  },
  {
   "id": "T9",
   "sedmica": "13",
   "promenljiva": "medij (meta-pravilo laba)",
   "snaga": "jako",
   "tvrdnja": "Ekran i VR čuvaju relativni poredak soba, ali ne apsolutne dimenzije (~20% kraća dubina), vršnu luminansu ni pozitivan afekat obnove.",
   "dokazi": [
    {
     "izvor": {
      "id": "PSY-P-163",
      "oznaka": "Castell i sar. 2021",
      "naslov": "Visual and Postural Eye-Height Information Is Flexibly Coupled in the Perception of Virtual Environments",
      "doi": "10.1037/xhp0000933",
      "url": "https://doi.org/10.1037/xhp0000933",
      "medij": [
       "poredjenje"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Dubina u VR procenjena kraće nego u stvarnoj sobi.",
     "citat": "ceived depth was considerably larger in the real-room condition (670.46 cm) than in the congruent-VR-ﬁrst condition (543.24 cm) and the incongruent-VR-ﬁrst condition (530.67 cm; see Figure 8)",
     "tema": "Exp. 2: Absolute depth estimates were lower in VR than in the real room (real 670.46 cm vs congruent-VR-first 543.24 cm, d = .75, and incongruent-VR-first 530.67 cm, d = .81; viewing-condition effect on depth F(2, 140) = 9.03, p < .001). Physical depth was 7.20 m, so all conditions underestimated depth, VR more strongly.",
     "vanPolice": false,
     "txtSha256": "7a9d9c89819aba151d8e49ec5178bc898b6a3da40ec503d73fcac0ca54aced28",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-163",
      "oznaka": "Castell i sar. 2021",
      "naslov": "Visual and Postural Eye-Height Information Is Flexibly Coupled in the Perception of Virtual Environments",
      "doi": "10.1037/xhp0000933",
      "url": "https://doi.org/10.1037/xhp0000933",
      "medij": [
       "poredjenje"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Ali poredak i efekti su uporedivi.",
     "citat": "Both media yielded comparable results, which indicates that eye-height information is processed similarly in virtual and genuine reality.",
     "tema": "Authors' summary claim (abstract) that real and virtual media gave comparable results and that eye-height is processed similarly in both.",
     "vanPolice": false,
     "txtSha256": "7a9d9c89819aba151d8e49ec5178bc898b6a3da40ec503d73fcac0ca54aced28",
     "doslovno": true
    },
    {
     "izvor": {
      "id": "PSY-P-32",
      "oznaka": "Chamilothori i sar. 2018",
      "naslov": "Adequacy of Immersive Virtual Reality for the Perception of Daylit Spaces: Comparison of Real and Virtual Environments",
      "doi": "10.1080/15502724.2017.1404918",
      "url": "https://doi.org/10.1080/15502724.2017.1404918",
      "medij": [
       "poredjenje",
       "stvarno",
       "hmd"
      ],
      "citanje": "full-text-read"
     },
     "objasnjenje": "Ekran naočara nije davao više od 80 cd/m².",
     "citat": "Although the maximum luminance of the display is up to 300 cd/m 2, in this experiment the maximum luminance measured on the display was 80 cd/m 2 and 40 cd/m2 on the lens due to software limitations.",
     "tema": "dk2_luminance_ceiling",
     "vanPolice": false,
     "txtSha256": "92439200de941cdd5acf3cb311935c311f658d77b53decc4672bf1745fea5e61",
     "doslovno": true
    }
   ]
  }
 ]
};
