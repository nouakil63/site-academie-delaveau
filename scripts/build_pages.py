#!/usr/bin/env python3
"""Fabrique les pages de la nouvelle direction (dossier src/) : pages/<slug>.html et preview/<slug>.html.

Une source src/<nom>.html peut produire plusieurs pages (une par langue). Dans une source :
  {{fr}}texte français{{en}}English text{{/}}   garde le texte de la langue fabriquée
  {{> partials/base.css}}                       insère un fichier de src/ (lui-même traité)
  {{b64 assets/logo-white.png}}                 insère un fichier de src/ encodé en base64
  {{lang}}                                      code de la langue fabriquée (fr, en)

Usage :
  python3 scripts/build_pages.py            fabrique pages/ (publiées au push sur main) et preview/
                                            (les sources de PREVIEW_ONLY ne vont que dans preview/)
  python3 scripts/build_pages.py --theme    ajoute aux aperçus les feuilles de style du site en ligne
                                            (pour vérifier qu'elles ne perturbent pas la page)
  python3 scripts/build_pages.py --check    n'écrit rien : échoue si pages/ n'est pas à jour

Les fichiers pages/ produits ici ne se modifient pas à la main : modifier src/, relancer le script, commiter.
preview/ (non versionné) contient des pages autonomes à ouvrir dans un navigateur.
"""
import base64
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
PAGES = ROOT / "pages"
PREVIEW = ROOT / "preview"
SITE = "https://www.academiedelaveau.com"

# source -> {langue: (slug WordPress, titre de l'aperçu)}
TARGETS = {
    "french-riviera": {
        "fr": ("french-riviera", "Académie Delaveau French Riviera"),
        "en": ("french-riviera-en", "Académie Delaveau French Riviera (English)"),
    },
}
# Sources fabriquées seulement en aperçu (preview/), jamais dans pages/ : propositions non validées.
# L'accueil y reste tant que la nouvelle page n'est pas validée : pages/accueil-2.html est la page en ligne.
PREVIEW_ONLY = {
    "accueil": {"fr": ("accueil", "Académie Delaveau, proposition de page d'accueil")},
}
HOME_PREVIEW = "accueil"  # dans les aperçus, les liens vers l'accueil du site mènent à cette proposition

MARK = "Généré par scripts/build_pages.py"
LANG = re.compile(r"\{\{fr\}\}(.*?)\{\{en\}\}(.*?)\{\{/\}\}", re.S)
INCLUDE = re.compile(r"\{\{> *([\w./-]+) *\}\}")
B64 = re.compile(r"\{\{b64 +([\w./-]+) *\}\}")
THEME_CSS = [
    "/wp-content/themes/hello-elementor/assets/css/reset.css",
    "/wp-content/themes/hello-elementor/assets/css/theme.css",
    "/wp-content/plugins/elementor/assets/css/frontend.min.css",
    "/wp-content/uploads/elementor/css/post-5194.css",
]


def render(text, lang, depth=0):
    if depth > 5:
        sys.exit("Inclusions imbriquées trop profondes.")
    text = INCLUDE.sub(lambda m: render((SRC / m.group(1)).read_text(encoding="utf-8").rstrip("\n"), lang, depth + 1), text)
    text = B64.sub(lambda m: base64.b64encode((SRC / m.group(1)).read_bytes()).decode(), text)
    text = LANG.sub(lambda m: m.group(1 if lang == "fr" else 2), text)
    text = text.replace("{{lang}}", lang)
    left = re.search(r"\{\{[^}]*\}\}", text)
    if left:
        line = text.count("\n", 0, left.start()) + 1
        sys.exit(f"Balise non reconnue ligne {line} : {left.group(0)}")
    return text


def page_file(name, fragment):
    return f"<!-- wp:html -->\n<!-- {MARK} depuis src/{name}.html : ne pas modifier ici. -->\n{fragment.strip()}\n<!-- /wp:html -->\n"


def preview_file(fragment, lang, title, links, theme):
    for slug in links:  # liens entre pages fabriquées : restent dans l'aperçu
        fragment = fragment.replace(f"{SITE}/{slug}/", f"{slug}.html")
    if HOME_PREVIEW in links:
        fragment = fragment.replace(f'href="{SITE}/"', f'href="{HOME_PREVIEW}.html"')
    css = "".join(f'<link rel="stylesheet" href="{SITE}{href}">\n' for href in THEME_CSS) if theme else ""
    body = ' class="page elementor-default elementor-template-canvas elementor-kit-5194"' if theme else ""
    return (
        f'<!doctype html>\n<html lang="{"fr-FR" if lang == "fr" else "en"}">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex">\n'
        f"<title>{title} (aperçu)</title>\n{css}<style>body{{margin:0}}</style>\n</head>\n<body{body}>\n{fragment.strip()}\n</body>\n</html>\n"
    )


def generated_slugs():
    return {slug for langs in TARGETS.values() for slug, _ in langs.values()}


def main():
    check = "--check" in sys.argv
    theme = "--theme" in sys.argv
    stale = []
    slugs = generated_slugs() | {slug for langs in PREVIEW_ONLY.values() for slug, _ in langs.values()}
    for group, publish in ((TARGETS, True), (PREVIEW_ONLY, False)):
        for name, langs in group.items():
            source = (SRC / f"{name}.html").read_text(encoding="utf-8")
            for lang, (slug, title) in langs.items():
                fragment = render(source, lang)
                if publish:
                    target = PAGES / f"{slug}.html"
                    content = page_file(name, fragment)
                    if check:
                        if not target.exists() or target.read_text(encoding="utf-8") != content:
                            stale.append(target.name)
                    else:
                        target.write_text(content, encoding="utf-8")
                        print(f"page      pages/{slug}.html  ({len(content) // 1024} Ko)")
                if not check:
                    PREVIEW.mkdir(exist_ok=True)
                    (PREVIEW / f"{slug}.html").write_text(preview_file(fragment, lang, title, slugs, theme), encoding="utf-8")
                    print(f"aperçu    preview/{slug}.html")
    if stale:
        sys.exit("Pages à refabriquer (python3 scripts/build_pages.py) : " + ", ".join(stale))


if __name__ == "__main__":
    main()
