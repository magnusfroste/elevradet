#!/usr/bin/env python3
"""generate.py – samlar exakt de meningar Elevrådet säger (även de som byggs i app.js)."""
import json, os, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
raw = subprocess.run(["node", "-e",
                      "global.window={};require('./public/data.js');console.log(JSON.stringify(window.ELEV))"],
                     cwd=HERE, capture_output=True, text=True, check=True).stdout
ELEV = json.loads(raw)

rader = []

def lägg(s):
    s = (s or "").strip()
    if s:
        rader.append(s)

for n, lista in ELEV["NIVAN"].items():
    lägg(ELEV["NIVA_TAL"][n])
    for d in lista:
        lägg(d["fraga"]); lägg(d["fraga2"]); lägg(d["regel"])
        for r in d["roster"]:
            lägg(r["linje"])

# fasta meningar ur app.js
lägg("Tryck på det som blir beslutet.")
lägg("Läs av rösterna igen. Den som har flest röster vinner.")
lägg("Räkna rösterna. Är det lika många på två förslag?")
lägg("Tänk efter: får man rösta om precis allt?")
for n in (1, 2, 3):
    for s in range(0, 4):
        lägg(f"Nivå {n} klar. {s} " + ("stjärna!" if s == 1 else "stjärnor!"))
lägg("Alla beslut klara! Nu vet du hur en omröstning går till.")

seen, ut = set(), []
for r in rader:
    if r not in seen:
        seen.add(r); ut.append(r)
json.dump(ut, open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(ut), "meningar")
