# Elevrådet – koncept

**Mål (en sak):** eleven lär sig hur en demokratisk omröstning går till – alla får säga sitt,
sedan röstar man, flest röster vinner, lika röster avgörs med lott, och vissa frågor får man inte
rösta om alls.

**Målgrupp:** åk 4–6, samhällskunskap. Spelas med fingret på iPad, fungerar med mus och tangentbord.

**Kärnmekanik (touch först):** ett beslut i taget. Klassen har 2–3 förslag och 4–6 elever som
säger sin mening en i taget (raden skrivs och läses upp, en prick fylls i för varje röst). Eleven
trycker **Rösta**, rösterna räknas upp på förslagen, och sedan trycker eleven på det kort som blir
beslutet. Tre nivåer × tre beslut = nio beslut per runda.

**5-minuterssession:** nio beslut, ca 30 s per beslut inklusive uppläsning. En nivå går att spela
klart på två minuter och rundan avslutas med en slutruta (Kotten firar + stjärnor + spela igen).

**Belöning barnet kan berätta om:** "Vi röstade och skogen vann, tre av fem. När det blev lika
avgjorde lotten." Stjärna per beslut som eleven löser på första försöket.

**Vad barnet lär:** beslutsgången (yttrande → omröstning → majoritet), att lika röster har en regel
(lott) i stället för att den starkaste bestämmer, och att barns rättigheter sätter gränser för vad
en majoritet får besluta.

**Lgr22 (ordagrant ur Skolverkets API):**
- SH.4-6.3.1: ”Vad demokrati är och hur demokratiska beslut fattas. Hur individer och grupper kan
  påverka beslut, genom att rösta i allmänna val och till exempel genom elevråd i skolan eller
  genom att skapa opinion i sociala medier.”

**Källor i appen:** barnkonventionen artikel 2 (icke-diskriminering) och artikel 31 (lek och
fritid), brottsbalken 8 kap. 1 § (stöld). Inga påhittade lagar, inga elevnamn från verkligheten.

**Varför det funkar på iPad:** allt ryms på en skärm utan scroll i landskap och porträtt, stora
tryckytor (förslagskort och svarskort ≥ 72 px), all text skrivs också ut så appen fungerar med
ljudet avstängt, och fel svar kostar ingen stjärna – Kotten ger en ledtråd och en ny chans.

## Testplan (mätbara krav)

1. `node verify.cjs`: nio beslut, rösterna pekar på förslag, nivå 1 har en tydlig majoritet, nivå 2
   slutar lika och avgörs med lott, nivå 3 har frågor som inte får avgöras med röst, alla meningar
   har en mp3-fil. 0 fel.
2. Alla nio beslut spelbara med bara fingrar (äkta `Input.dispatchTouchEvent`), 9/9 stjärnor.
3. Felvägen: fel svar kostar ingen stjärna, ledtråd skrivs + läses, efter två fel pulserar rätt kort.
4. 0 px scroll (`scrollHeight-innerHeight`, `scrollWidth-innerWidth`) i 1024×768, 768×1024,
   390×844 och 1440×900 efter att startskärmen stängts.
5. Ingen inloggning, inga länkar ut, ingen reklam, ingen tredjeparts-CDN förutom kotten.js.
6. Ljud: mp3-filer för varje mening, ljudknapp 48 px, talsyntes endast som reserv.
7. Kortbild: 1200×900 spelmoment utan pålagd text.
