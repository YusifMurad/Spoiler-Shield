#!/usr/bin/env python3
"""IMDb puanı 7+ film ve dizileri indirip titles.js dosyasını üretir (kişisel kullanım)."""
import csv, gzip, json, os, urllib.request

MIN_PUAN, MIN_OY = 7.0, 5000   # daha az bilinen yapımlar için MIN_OY'u düşür
TURLER = {"movie", "tvSeries", "tvMiniSeries"}
GENEL = ("self", "narrator", "young ", "old ", "police ", "the ", "dr. ", "mr. ", "mrs. ")

ONBELLEK = os.path.expanduser("~/.cache/spoiler-kalkani")
os.makedirs(ONBELLEK, exist_ok=True)

def satirlar(ad):
    yol = os.path.join(ONBELLEK, ad + ".tsv.gz")
    if not os.path.exists(yol):   # yarıda kalırsa biten dosyalar yeniden inmez
        print("Downloading:", ad, flush=True)
        urllib.request.urlretrieve(f"https://datasets.imdbws.com/{ad}.tsv.gz", yol + ".part")
        os.replace(yol + ".part", yol)
    print("Processing:", ad, flush=True)
    with gzip.open(yol, "rt", encoding="utf-8") as f:
        yield from csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE)

iyi = {r["tconst"] for r in satirlar("title.ratings")
       if int(r["numVotes"]) >= 50000   # çok bilinenler puanı ne olursa olsun
       or (float(r["averageRating"]) >= MIN_PUAN and int(r["numVotes"]) >= MIN_OY)}
yapim = {r["tconst"]: [r["primaryTitle"], r["originalTitle"]]
         for r in satirlar("title.basics") if r["tconst"] in iyi and r["titleType"] in TURLER}
oylar = {r["tconst"] for r in satirlar("title.ratings") if int(r["numVotes"]) >= 100000}
for r in satirlar("title.akas"):
    if r["titleId"] in yapim and r["region"] in ("TR", "IT"):
        yapim[r["titleId"]].append(r["title"])
for r in satirlar("title.principals"):
    if (r["tconst"] in yapim and r["tconst"] in oylar and r["category"] in ("actor", "actress")
            and int(r["ordering"]) <= 8 and r["characters"] != "\\N"):
        for k in json.loads(r["characters"]):
            if " " in k and not k.lower().startswith(GENEL):
                yapim[r["tconst"]].append(k)

hedef = os.path.join(os.path.dirname(os.path.abspath(__file__)), "titles.js")
veri = [list(dict.fromkeys(v)) for v in yapim.values()]
with open(hedef + ".tmp", "w", encoding="utf-8") as f:
    f.write("self.SK_TITLES=" + json.dumps(veri, ensure_ascii=False) + ";\n")
os.replace(hedef + ".tmp", hedef)
print(len(veri), "titles saved. Reload the extension.")
