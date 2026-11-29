#!/usr/bin/env python3
"""Contrôle avant publication : refuse (code 1) si un ancien texte réapparaît ou si un lien interne est cassé.
Usage : python3 scripts/check-site.py"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
errors = []

# 1. Anciens textes interdits (texte visible, FAQ pour Google, scripts)
FORBIDDEN = [
    r"138 questions", r"118 questions", r"128 questions",
    r"reste à confirmer : demandez-moi",            # Mac
    r"Sur Mac, le fonctionnement",
    r"Impossible de se copier", r"côte à côte n'ont pas la même",
    r"outil à votre nom", r"fichiers à votre nom", r"<b>À votre nom</b>",
    r"[Tt]ester mon équipe",
    r"pseudo facultatif", r"Prénom ou pseudo",
    r"Votre nom et vos mentions",
    r"fonts\.googleapis\.com", r"fonts\.gstatic\.com",
    r"tableau de bord complet",                      # l'essai n'a pas le tableau de bord
    r"23 formations vidéo", r"399 apprenants",
]
files = [f for f in glob.glob("*.html") + glob.glob("*.js") if not f.startswith("google")]
for f in files:
    txt = open(f, encoding="utf8").read()
    for pat in FORBIDDEN:
        for m in re.finditer(pat, txt):
            line = txt.count("\n", 0, m.start()) + 1
            errors.append(f"{f}:{line}: texte interdit « {m.group(0)} »")

# 2. JSON-LD valide
for f in glob.glob("*.html"):
    txt = open(f, encoding="utf8").read()
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', txt, re.S):
        try:
            json.loads(m.group(1))
        except Exception as e:
            errors.append(f"{f}: JSON-LD invalide ({e})")

# 3. Liens internes et ancres
ids = {}
def page_ids(f):
    if f not in ids:
        ids[f] = set(re.findall(r'\sid="([^"]+)"', open(f, encoding="utf8").read())) if os.path.exists(f) else set()
    return ids[f]
for f in glob.glob("*.html"):
    if f in ("404.html", "classeurs.html", "index-final.html", "remixed-74f504ba.html") or f.startswith("google"):
        continue
    txt = re.sub(r"<script.*?</script>", "", open(f, encoding="utf8").read(), flags=re.S)  # le code mort des scripts n'est pas contrôlé
    for href in re.findall(r'\shref="([^"]+)"', txt):
        if re.match(r"(https?:|mailto:|tel:|javascript:|data:)", href) or href == "#":
            continue
        path, _, frag = href.partition("#")
        path = path.split("?")[0] or f
        if not os.path.exists(path):
            errors.append(f"{f}: lien cassé vers {href}")
        elif frag and path.endswith(".html") and frag not in page_ids(path):
            errors.append(f"{f}: ancre introuvable {href}")

# 4. Plan du site
sm = open("sitemap.xml", encoding="utf8").read()
for loc in re.findall(r"<loc>https://xcelurself\.github\.io/xcelurself/([^<]*)</loc>", sm):
    if loc and not os.path.exists(loc):
        errors.append(f"sitemap.xml: {loc} n'existe pas")

# 5. Formulaires : seuls les identifiants connus
ALLOWED = {"8NxRJY", "8Nxgjo", "LDPZVG", "7XNyE9", "NpkDJW"}
for f in files:
    for tid in re.findall(r"tally\.so/r/([A-Za-z0-9]+)", open(f, encoding="utf8").read()):
        if tid not in ALLOWED:
            errors.append(f"{f}: formulaire Tally inconnu {tid}")

# 6. Prix identiques page / simulateur
def prices(f):
    m = re.search(r"var P=\{([^}]*)\}", open(f, encoding="utf8").read())
    return m.group(1) if m else None
a, b = prices("simulation-excel-organismes.html"), None
simj = open("simulateur-licence.js", encoding="utf8").read()
m = re.search(r"P=\{([^}]*)\}", simj)
b = m.group(1) if m else None
if a and b and re.sub(r"\s", "", a) != re.sub(r"\s", "", b):
    errors.append("prix différents entre la page Organismes et le simulateur de licence")

if errors:
    print("ÉCHEC : %d problème(s)" % len(errors))
    for e in errors:
        print(" -", e)
    sys.exit(1)
print("OK : aucun ancien texte, JSON-LD valide, liens et plan du site cohérents.")
