#!/usr/bin/env node
/* verify.cjs – kontrollerar besluten, rösterna och rösttäckningen. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const HERE = __dirname;
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(HERE, 'public/data.js'), 'utf8'), ctx);
const ELEV = ctx.window.ELEV;

let fel = 0;
function kolla(villkor, text) { if (!villkor) { console.log('FEL: ' + text); fel++; } }

const tal = (d) => d.forslag.map((_, j) => d.roster.filter(r => r.val === j).length);
const maxAntal = (d) => Math.max(...tal(d));

for (const niva of ['1', '2', '3']) {
  const lista = ELEV.NIVAN[niva];
  kolla(Array.isArray(lista) && lista.length === 3, `nivå ${niva} ska ha 3 beslut`);
  lista.forEach((d, i) => {
    const id = `nivå ${niva} beslut ${i + 1}`;
    kolla(d.forslag.length >= 2 && d.forslag.length <= 3, `${id}: 2–3 förslag`);
    kolla(d.roster.length >= 4 && d.roster.length <= 6, `${id}: 4–6 röstande`);
    kolla(d.svar.length >= 2 && d.svar.length <= 3, `${id}: 2–3 svarskort`);
    kolla(d.svar.filter(s => s.ratt).length === 1, `${id}: exakt ett rätt svar`);
    kolla(d.roster.every(r => Number.isInteger(r.val) && r.val >= 0 && r.val < d.forslag.length),
          `${id}: varje röst pekar på ett förslag`);
    kolla(d.roster.every(r => r.namn && r.linje && r.linje.includes(r.namn)), `${id}: varje röstande har en rad med sitt namn`);
    kolla(!!d.fraga && !!d.fraga2 && !!d.regel, `${id}: fråga, fråga 2 och regel finns`);
    const rätt = d.svar.findIndex(s => s.ratt);

    if (niva === '1') {
      const t = tal(d);
      const max = Math.max(...t);
      kolla(t.filter(x => x === max).length === 1, `${id}: nivå 1 ska ha en tydlig majoritet (fick ${t})`);
      kolla(d.svar[rätt].text.toLowerCase().includes(d.forslag[t.indexOf(max)].namn.toLowerCase()),
            `${id}: rätt svar är det förslag som fick flest röster`);
      kolla(/[Ff]lest röster/.test(d.regel), `${id}: regeln säger att flest röster vinner`);
    }
    if (niva === '2') {
      const t = tal(d);
      const max = Math.max(...t);
      kolla(t.filter(x => x === max).length === 2, `${id}: nivå 2 ska sluta lika (fick ${t})`);
      kolla(/lott/i.test(d.svar[rätt].text) && /lott/i.test(d.regel), `${id}: lika röster avgörs med lott`);
      kolla(d.svar.filter(s => !s.ratt).every(s => !/lott/i.test(s.text)), `${id}: lotten är bara rätt en gång`);
    }
    if (niva === '3') {
      const t = tal(d);
      const max = Math.max(...t);
      kolla(t.filter(x => x === max).length === 1, `${id}: nivå 3 ska ha en majoritet att ta ställning till`);
      const vinnande = d.forslag[t.indexOf(max)].namn;
      kolla(!d.svar[rätt].text.includes(vinnande), `${id}: rätt svar får inte vara det som majoriteten röstade på`);
      kolla(/barnkonventionen|brottsbalken/.test(d.regel), `${id}: regeln anger en riktig källa`);
      kolla(d.svar.filter(s => !s.ratt).some(s => s.text.includes(vinnande) || /flest röstade/.test(s.text)),
            `${id}: ett felkort är majoritetens svar`);
    }
  });
}

/* ---- rösttäckning: varje mening appen säger ska ha en mp3 ---- */
const stemmer = JSON.parse(fs.readFileSync(path.join(HERE, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(HERE, 'public/ljud/lines.js'), 'utf8');
let ROST = {};
try { ROST = JSON.parse(lines.match(/__ROST\s*=\s*(\{[\s\S]*\})\s*;?/)[1]); } catch (e) { kolla(false, 'lines.js gick inte att läsa'); }

const sägs = new Set();
for (const niva of ['1', '2', '3']) {
  sägs.add(ELEV.NIVA_TAL[niva]);
  ELEV.NIVAN[niva].forEach(d => { sägs.add(d.fraga); sägs.add(d.fraga2); sägs.add(d.regel); d.roster.forEach(r => sägs.add(r.linje)); });
}
['Tryck på det som blir beslutet.',
 'Läs av rösterna igen. Den som har flest röster vinner.',
 'Räkna rösterna. Är det lika många på två förslag?',
 'Tänk efter: får man rösta om precis allt?',
 'Alla beslut klara! Nu vet du hur en omröstning går till.'].forEach(s => sägs.add(s));
for (const n of [1, 2, 3]) for (let s = 0; s <= 3; s++) sägs.add(`Nivå ${n} klar. ${s} ` + (s === 1 ? 'stjärna!' : 'stjärnor!'));

let saknas = 0;
sägs.forEach(s => { if (!ROST[s]) { console.log('SAKNAR RÖST: ' + s); saknas++; } });
kolla(saknas === 0, `${saknas} meningar saknar mp3`);
let utanFil = 0;
Object.keys(ROST).forEach(k => { if (!fs.existsSync(path.join(HERE, 'public/ljud', ROST[k] + '.mp3'))) { console.log('SAKNAR FIL: ' + k); utanFil++; } });
kolla(utanFil === 0, `${utanFil} röstposter saknar fil`);
kolla(stemmer.length === Object.keys(ROST).length, `stemmer.json (${stemmer.length}) och lines.js (${Object.keys(ROST).length}) ska ha samma antal`);

/* ---- sammanhang: antal beslut och stjärnor ---- */
const antal = ['1', '2', '3'].reduce((a, n) => a + ELEV.NIVAN[n].length, 0);
console.log(`${antal} beslut, ${Object.keys(ROST).length} röstfiler, ${fel} fel`);
process.exit(fel ? 1 : 0);
