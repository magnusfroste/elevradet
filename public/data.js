/* Elevrådet – data.js. Nio beslut i tre nivåer. All fakta i reglerna är hämtad
 * från barnkonventionen (Unicef/Sveriges riksdag) och brottsbalken 8 kap. 1 §. */
window.ELEV = {
  NIVA_TAL: {
    1: 'Nivå 1. Flest röster vinner. Lyssna på alla och rösta sedan.',
    2: 'Nivå 2. Nu blir det lika många röster. Vad gör man då?',
    3: 'Nivå 3. Allt går inte att rösta om.'
  },

  NIVAN: {
    1: [
      {
        fraga: 'Vad ska klassen göra på friluftsdagen?',
        forslag: [
          { namn: 'Skogen', ikon: 'skog' },
          { namn: 'Simhallen', ikon: 'bad' },
          { namn: 'Filmen', ikon: 'film' }
        ],
        roster: [
          { namn: 'Alva', val: 0, linje: 'Alva vill till skogen och leta svampar.' },
          { namn: 'Bruno', val: 0, linje: 'Bruno vill till skogen och bygga en koja.' },
          { namn: 'Cleo', val: 1, linje: 'Cleo vill simma i simhallen.' },
          { namn: 'Dani', val: 0, linje: 'Dani vill till skogen och grilla.' },
          { namn: 'Emil', val: 2, linje: 'Emil vill se film.' }
        ],
        fraga2: 'Vad blir beslutet?',
        svar: [
          { text: 'Vi går till skogen', ratt: true },
          { text: 'Vi går till simhallen', ratt: false },
          { text: 'Vi frågar fröken vem som vann', ratt: false }
        ],
        regel: 'Flest röster vinner. Tre av fem röstade på skogen, så det blir skogen.'
      },
      {
        fraga: 'Var ska klassfesten vara?',
        forslag: [
          { namn: 'Klassrummet', ikon: 'inne' },
          { namn: 'Skolgården', ikon: 'ute' },
          { namn: 'Matsalen', ikon: 'matsal' }
        ],
        roster: [
          { namn: 'Alva', val: 1, linje: 'Alva vill vara på skolgården.' },
          { namn: 'Bruno', val: 0, linje: 'Bruno vill vara i klassrummet.' },
          { namn: 'Cleo', val: 1, linje: 'Cleo vill vara på skolgården och leka.' },
          { namn: 'Dani', val: 2, linje: 'Dani vill vara i matsalen.' },
          { namn: 'Emil', val: 1, linje: 'Emil vill vara på skolgården.' }
        ],
        fraga2: 'Vad blir beslutet?',
        svar: [
          { text: 'Klassrummet', ratt: false },
          { text: 'Skolgården', ratt: true },
          { text: 'Matsalen', ratt: false }
        ],
        regel: 'Flest röster vinner. Tre av fem röstade på skolgården.'
      },
      {
        fraga: 'Vad ska klassens pengar gå till?',
        forslag: [
          { namn: 'Böcker', ikon: 'bok' },
          { namn: 'Bollar', ikon: 'boll' },
          { namn: 'Blommor', ikon: 'blomma' }
        ],
        roster: [
          { namn: 'Alva', val: 0, linje: 'Alva vill köpa böcker.' },
          { namn: 'Bruno', val: 0, linje: 'Bruno vill köpa böcker till bokhyllan.' },
          { namn: 'Cleo', val: 1, linje: 'Cleo vill köpa bollar.' },
          { namn: 'Dani', val: 0, linje: 'Dani vill köpa böcker.' },
          { namn: 'Emil', val: 2, linje: 'Emil vill köpa blommor.' }
        ],
        fraga2: 'Vad blir beslutet?',
        svar: [
          { text: 'Vi köper böcker', ratt: true },
          { text: 'Vi köper bollar', ratt: false }
        ],
        regel: 'Flest röster vinner. Tre av fem röstade på böcker.'
      }
    ],

    2: [
      {
        fraga: 'Vilken dag ska vi ha utedag?',
        forslag: [
          { namn: 'Tisdag', ikon: 'kalender' },
          { namn: 'Torsdag', ikon: 'kalender' }
        ],
        roster: [
          { namn: 'Alva', val: 0, linje: 'Alva vill ha utedag på tisdag.' },
          { namn: 'Bruno', val: 0, linje: 'Bruno vill ha utedag på tisdag.' },
          { namn: 'Cleo', val: 1, linje: 'Cleo vill ha utedag på torsdag.' },
          { namn: 'Dani', val: 1, linje: 'Dani vill ha utedag på torsdag.' }
        ],
        fraga2: 'Två röstade på tisdag och två på torsdag. Vad blir beslutet?',
        svar: [
          { text: 'Tisdag', ratt: false },
          { text: 'Torsdag', ratt: false },
          { text: 'Vi drar lott', ratt: true }
        ],
        regel: 'Lika många röster? Då avgör lotten. Ingen har fler röster än den andra.'
      },
      {
        fraga: 'Vilken färg ska klassens tröja ha?',
        forslag: [
          { namn: 'Blå', ikon: 'troja' },
          { namn: 'Röd', ikon: 'troja' }
        ],
        roster: [
          { namn: 'Alva', val: 1, linje: 'Alva vill ha en röd tröja.' },
          { namn: 'Bruno', val: 0, linje: 'Bruno vill ha en blå tröja.' },
          { namn: 'Cleo', val: 1, linje: 'Cleo vill ha en röd tröja.' },
          { namn: 'Dani', val: 0, linje: 'Dani vill ha en blå tröja.' }
        ],
        fraga2: 'Två röstade på blå och två på röd. Vad blir beslutet?',
        svar: [
          { text: 'Den som är äldst bestämmer', ratt: false },
          { text: 'Vi drar lott', ratt: true },
          { text: 'Vi struntar i tröjan', ratt: false }
        ],
        regel: 'Lika många röster? Då avgör lotten – inte ålder och inte den som pratar högst.'
      },
      {
        fraga: 'Vart ska klassen gå på utflykt?',
        forslag: [
          { namn: 'Skogen', ikon: 'skog' },
          { namn: 'Sjön', ikon: 'bad' }
        ],
        roster: [
          { namn: 'Alva', val: 0, linje: 'Alva vill till skogen.' },
          { namn: 'Bruno', val: 1, linje: 'Bruno vill till sjön.' },
          { namn: 'Cleo', val: 0, linje: 'Cleo vill till skogen.' },
          { namn: 'Dani', val: 1, linje: 'Dani vill till sjön.' },
          { namn: 'Emil', val: 0, linje: 'Emil vill till skogen.' },
          { namn: 'Frida', val: 1, linje: 'Frida vill till sjön.' }
        ],
        fraga2: 'Tre röstade på skogen och tre på sjön. Vad blir beslutet?',
        svar: [
          { text: 'Skogen', ratt: false },
          { text: 'Sjön', ratt: false },
          { text: 'Vi drar lott', ratt: true }
        ],
        regel: 'Lika många röster? Då avgör lotten. Det gäller även när klassen är stor.'
      }
    ],

    3: [
      {
        fraga: 'Några vill rösta om att Emil inte får följa med på utflykten.',
        forslag: [
          { namn: 'Emil får följa med', ikon: 'person' },
          { namn: 'Emil får stanna hemma', ikon: 'person' }
        ],
        roster: [
          { namn: 'Alva', val: 1, linje: 'Alva röstar på att Emil stannar hemma.' },
          { namn: 'Bruno', val: 1, linje: 'Bruno röstar på att Emil stannar hemma.' },
          { namn: 'Cleo', val: 1, linje: 'Cleo röstar på att Emil stannar hemma.' },
          { namn: 'Dani', val: 1, linje: 'Dani röstar på att Emil stannar hemma.' },
          { namn: 'Emil', val: 0, linje: 'Emil röstar på att få följa med.' }
        ],
        fraga2: 'Fyra av fem röstade på att Emil stannar hemma. Vad blir beslutet?',
        svar: [
          { text: 'Emil stannar hemma – flest röstade så', ratt: false },
          { text: 'Emil får följa med – det går inte att rösta bort', ratt: true }
        ],
        regel: 'Alla barn har samma rättigheter och ingen får diskrimineras (barnkonventionen artikel 2). En klassröst kan inte stänga ute någon.'
      },
      {
        fraga: 'Några vill rösta bort rasten för att hinna mer matte.',
        forslag: [
          { namn: 'Ingen rast', ikon: 'klocka' },
          { namn: 'Rast som vanligt', ikon: 'ute' }
        ],
        roster: [
          { namn: 'Alva', val: 0, linje: 'Alva röstar för att ta bort rasten.' },
          { namn: 'Bruno', val: 0, linje: 'Bruno röstar för att ta bort rasten.' },
          { namn: 'Cleo', val: 0, linje: 'Cleo röstar för att ta bort rasten.' },
          { namn: 'Dani', val: 1, linje: 'Dani vill ha rast som vanligt.' },
          { namn: 'Emil', val: 1, linje: 'Emil vill ha rast som vanligt.' }
        ],
        fraga2: 'Tre av fem röstade bort rasten. Vad blir beslutet?',
        svar: [
          { text: 'Ingen rast – flest röstade så', ratt: false },
          { text: 'Rasten är kvar – den bestämmer skolan om', ratt: true }
        ],
        regel: 'Barn har rätt till lek och fritid (barnkonventionen artikel 31). Rasten står i schemat och klassen kan inte rösta bort den.'
      },
      {
        fraga: 'Några vill rösta om att Emil ska ge sin cykel till klassen.',
        forslag: [
          { namn: 'Emil ger oss cykeln', ikon: 'cykel' },
          { namn: 'Emil behåller cykeln', ikon: 'cykel' }
        ],
        roster: [
          { namn: 'Alva', val: 0, linje: 'Alva röstar för att ta cykeln.' },
          { namn: 'Bruno', val: 0, linje: 'Bruno röstar för att ta cykeln.' },
          { namn: 'Cleo', val: 0, linje: 'Cleo röstar för att ta cykeln.' },
          { namn: 'Dani', val: 0, linje: 'Dani röstar för att ta cykeln.' },
          { namn: 'Emil', val: 1, linje: 'Emil vill behålla sin cykel.' }
        ],
        fraga2: 'Fyra av fem röstade på att ta cykeln. Vad blir beslutet?',
        svar: [
          { text: 'Klassen får cykeln – flest röstade så', ratt: false },
          { text: 'Cykeln är Emils – en röst ändrar inte lagen', ratt: true }
        ],
        regel: 'Att ta någon annans sak är stöld och det är brottsligt (brottsbalken 8 kap. 1 §). En omröstning gör det inte tillåtet.'
      }
    ]
  }
};
