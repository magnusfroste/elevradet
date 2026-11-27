# Inskick – Elevrådet

| Fält | Värde |
|---|---|
| Titel | Elevrådet – rösta och bestämma tillsammans |
| URL | https://elevradet.shipholm.dev/ |
| Kort beskrivning | Demokrati för åk 4–6: klassen ska bestämma något och du leder omröstningen – lyssna på alla, rösta, räkna rösterna och avgör vad som händer när det blir lika. |
| Ämne | Samhälle |
| Årskurs | 3–6 |
| Typ | Öva |
| Enhet | Alla enheter |
| Lgr22 | SH.4-6.3.1 |
| Kortbild | `public/kort.png` (1200×900, nivå 1: rösterna räknas upp på förslagen) |

## Lgr22-citat (ordagrant ur Skolverkets syllabus-API)

SH.4-6.3.1: ”Vad demokrati är och hur demokratiska beslut fattas. Hur individer och grupper kan
påverka beslut, genom att rösta i allmänna val och till exempel genom elevråd i skolan eller genom
att skapa opinion i sociala medier.”

## Källa

Barnkonventionen artikel 2 (icke-diskriminering) och artikel 31 (lek och fritid); brottsbalken
8 kap. 1 § (stöld). Citaten står i appens vuxenavsnitt.

## Bevis (testat)

- `node verify.cjs`: 9 beslut, 89 röstfiler – 0 fel (majoritet i nivå 1, lika röster + lott i
  nivå 2, frågor som inte får avgöras med röst i nivå 3, rösttäckning).
- Alla tre nivåer spelade till slutrutan, 3/3 stjärnor per nivå.
- Felvägen prövad: fel svar kostar ingen stjärna, ledtråd skrivs, efter två fel pulserar rätt kort.
- 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900.
- 10 mp3-uppspelningar i webbläsaren; talsyntes endast som reserv.
- Äkta touch: startknapp och Rösta-knapp via `Input.dispatchTouchEvent`.
