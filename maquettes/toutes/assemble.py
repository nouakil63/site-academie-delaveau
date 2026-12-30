"""Rassemble toutes les maquettes du nouveau site dans un seul dossier, prêt à mettre en ligne.
   python3 assemble.py <dossier de sortie> <copie de l'aperçu du 21 décembre>
   Les versions remplacées viennent de l'historique git."""
import hashlib, io, pathlib, re, shutil, subprocess, sys, tarfile
sortie, decembre = map(pathlib.Path, sys.argv[1:3])
ici = pathlib.Path(__file__).resolve().parent; depot = ici.parent.parent
RETOUR = '<a href="../index.html" style="position:fixed;left:0;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;z-index:2147483000;padding:14px 7px;background:#fff;color:#0050a1;font:600 13px/1.2 Manrope,system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 14px rgba(16,22,25,.28)">Toutes les maquettes</a>\n'

def pose(nom, commit, dossier, garde=None):
    """Extrait `dossier` au commit donné ; `garde` : la seule page à garder, les autres liens vont vers la maquette D."""
    but = sortie / nom; but.mkdir(parents=True)
    tar = subprocess.run(["git", "-C", str(depot), "archive", commit, f"maquettes/{dossier}"], capture_output=True, check=True).stdout
    prefixe = f"maquettes/{dossier}/"
    with tarfile.open(fileobj=io.BytesIO(tar)) as t:
        for m in t:
            rel = m.name.removeprefix(prefixe)
            if not m.isfile() or rel.endswith(".md") or (garde and rel.endswith(".html") and rel != garde): continue
            f = but / rel; f.parent.mkdir(parents=True, exist_ok=True); f.write_bytes(t.extractfile(m).read())
    if garde:
        page = but / garde
        page.write_text(re.sub(r'href="((?:index|section-|le-lab|les-stages)[^"]*)"', r'href="../d/\1"', page.read_text()))
        elague(but)
    retour(but)

def elague(but):
    """Retire les médias que la page gardée n'utilise pas."""
    texte = "".join(f.read_text() for f in but.iterdir() if f.suffix in (".html", ".css", ".js"))
    for f in list((but / "media").iterdir()):
        if f.name not in texte: f.unlink()

def retour(but):
    for f in but.glob("*.html"):
        t = f.read_text(); i = t.rfind("</body>"); assert i > 0, f
        f.write_text(t[:i] + RETOUR + t[i:])

def mutualise():
    """Un média identique dans plusieurs maquettes n'est gardé qu'une fois, dans media/."""
    groupes = {}
    for f in sortie.glob("*/media/*"):
        if f.is_file(): groupes.setdefault((f.name, hashlib.md5(f.read_bytes()).hexdigest()), []).append(f)
    commun, pris = sortie / "media", set(); commun.mkdir()
    for (nom, _), fs in groupes.items():
        if len(fs) < 2 or nom in pris: continue
        pris.add(nom); shutil.copy(fs[0], commun / nom)
        for f in fs:
            motif, trouve = re.compile(r"(?<![\w/])media/" + re.escape(nom)), 0
            for g in f.parent.parent.iterdir():
                if g.suffix in (".html", ".css", ".js"):
                    neuf, n = motif.subn("../media/" + nom, g.read_text())
                    if n: g.write_text(neuf); trouve += n
            if trouve: f.unlink()

if sortie.exists(): shutil.rmtree(sortie)
pose("a", "HEAD", "2027"); pose("b", "HEAD", "2027-b"); pose("c", "HEAD", "2027-c"); pose("d", "HEAD", "2027-d")
pose("riviera-1", "f60cc16", "2027-d", "french-riviera.html")
pose("riviera-2", "5f3bced", "2027-d", "french-riviera.html")
pose("ouvertures", "HEAD", "2027-ouvertures")
pose("sections-1", "5682088", "2027-sections")
pose("sections-2", "HEAD", "2027-sections")
shutil.copytree(decembre, sortie / "decembre"); retour(sortie / "decembre")
mutualise()
if (ici / "index.html").exists():
    for f in ("index.html", "logo-blanc.png"): shutil.copy(ici / f, sortie)
    shutil.copytree(ici / "vignettes", sortie / "vignettes")
fichiers = [f for f in sortie.rglob("*") if f.is_file()]
print(len(fichiers), "fichiers,", round(sum(f.stat().st_size for f in fichiers) / 2**20, 1), "Mo")
