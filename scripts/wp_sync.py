#!/usr/bin/env python3
"""Synchronisation des pages entre ce dépôt et WordPress (API REST).

Commandes :
  import            Récupère le HTML brut de toutes les pages dans pages/<slug>.html
                    et met à jour pages/manifest.json.
  push FICHIER...   Publie sur WordPress les fichiers pages/<slug>.html indiqués.
                    Refuse de publier une page dont le contenu a été modifié dans l'admin
                    WordPress depuis le dernier import/push (sauf avec --force).
                    Une page absente de manifest.json est créée dans WordPress en brouillon
                    (jamais mise en ligne d'office), ou rattachée à la page qui porte déjà ce slug.

Variables d'environnement : WP_URL (optionnel), WP_USER, WP_APP_PASSWORD.
"""
import argparse
import base64
import hashlib
import json
import os
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / "pages"
MANIFEST = PAGES / "manifest.json"
SITE = os.environ.get("WP_URL", "https://www.academiedelaveau.com").rstrip("/")
STATUSES = "publish,draft,private,pending,future"
# Pages construites par scripts/build_pages.py depuis src/ : elles ne se modifient ni dans pages/ ni dans WordPress.
GENERATED = "Généré par scripts/build_pages.py"
# Nouvelles pages : modèle sans l'en-tête ni le pied du thème (celui des autres pages du dépôt), et titre affiché dans l'admin.
NEW_TEMPLATE = "elementor_canvas"
NEW_TITLES = {
    "french-riviera": "Académie Delaveau French Riviera",
    "french-riviera-en": "Académie Delaveau French Riviera (English)",
}


def auth_header():
    user, pwd = os.environ.get("WP_USER"), os.environ.get("WP_APP_PASSWORD")
    if not user or not pwd:
        sys.exit("WP_USER et WP_APP_PASSWORD doivent être définis.")
    token = base64.b64encode(f"{user}:{pwd.replace(' ', '')}".encode()).decode()
    return {"Authorization": f"Basic {token}"}


def api(method, path, body=None):
    headers = {"User-Agent": "site-academie-delaveau-sync/1.0", "Accept": "application/json", **auth_header()}
    data = None
    if body is not None:
        data = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(f"{SITE}/wp-json/wp/v2/{path}", data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=int(os.environ.get("WP_TIMEOUT", "300"))) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        raise SyncError(f"Erreur {e.code} sur {method} {path} : {e.read()[:500].decode(errors='replace')}")
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        raise SyncTimeout(f"Pas de réponse sur {method} {path} : {e}")


class SyncError(Exception):
    pass


class SyncTimeout(SyncError):
    pass


def load_manifest():
    return json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}


def save_manifest(m):
    MANIFEST.write_text(json.dumps(dict(sorted(m.items())), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def fingerprint(text):
    """Empreinte du contenu : dit si le contenu a changé dans WordPress, et pas seulement la date (statut, titre...)."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:16]


def remember(entry, page, content):
    """Note dans le manifest ce que WordPress contient après une synchronisation."""
    raw = (page.get("content") or {}).get("raw")
    entry["modified_gmt"] = page["modified_gmt"]
    entry["empreinte"] = fingerprint(content if raw is None else raw)
    if page.get("status"):
        entry["statut"] = page["status"]
    if page.get("link"):
        entry["url"] = page["link"]


def find_by_slug(slug):
    query = urllib.parse.urlencode({
        "slug": slug, "status": STATUSES, "context": "edit", "per_page": 100,
        "_fields": "id,slug,status,template,link,modified_gmt,title,content",
    })
    return [p for p in api("GET", f"pages?{query}") if p.get("slug") == slug]


def create_draft(slug, title, content):
    body = {"slug": slug, "title": title, "status": "draft", "content": content, "template": NEW_TEMPLATE}
    try:
        return api("POST", "pages", body)
    except SyncTimeout:
        raise
    except SyncError as e:
        if "Erreur 400" not in str(e) or "template" not in str(e):
            raise
    del body["template"]
    page = api("POST", "pages", body)
    print(f"::warning::{slug} : WordPress a refusé le modèle « {NEW_TEMPLATE} ». Page créée avec le modèle par défaut : "
          "choisir « Elementor Canvas » dans WordPress (Page → Modèle) avant de la publier.")
    return page


def register(slug, content, force):
    """Page absente du manifest : rattache la page WordPress qui porte déjà ce slug, sinon la crée en brouillon."""
    found = find_by_slug(slug)
    if len(found) > 1:
        ids = ", ".join(str(p["id"]) for p in found)
        raise SyncError(f"plusieurs pages WordPress portent cette adresse (ids {ids}) : en garder une seule, puis relancer.")
    if found:
        page = found[0]
        raw = page["content"]["raw"]
        if raw != content:
            # Sans l'option force, on ne remplit qu'un brouillon vide : ni contenu écrasé, ni mise en ligne à l'insu de quiconque.
            if not force and (raw.strip() or page["status"] not in ("draft", "pending")):
                raise SyncError(f"une page WordPress (id {page['id']}, statut {page['status']}) porte déjà cette adresse"
                                f"{', avec un autre contenu' if raw.strip() else ''}. Pour y mettre le contenu du dépôt : "
                                "Actions → Publier sur WordPress → Run workflow, ce slug, option force.")
            page = {**page, **api("POST", f"pages/{page['id']}", {"content": content})}
        print(f"rattachée {slug} : page WordPress existante (id {page['id']}, statut {page['status']}, inchangé)")
    else:
        title = NEW_TITLES.get(slug) or slug.replace("-", " ").strip().capitalize()
        try:
            page = create_draft(slug, title, content)
        except SyncTimeout:
            # Le serveur a pu créer la page sans répondre à temps : on vérifie avant de conclure (sinon doublon au prochain essai).
            found = find_by_slug(slug)
            if len(found) != 1 or found[0]["content"]["raw"] != content:
                raise
            page = found[0]
            print(f"(réponse tardive, création vérifiée) {slug}")
        if page.get("slug") != slug:
            print(f"::warning::{slug} : WordPress a attribué l'adresse « {page.get('slug')} » : à corriger dans WordPress avant de publier.")
        if page.get("status") != "draft":
            print(f"::warning::{slug} : la page a le statut « {page.get('status')} » au lieu de brouillon : à vérifier dans WordPress.")
        print(f"::notice::{slug} : page créée en brouillon dans WordPress (id {page['id']}), pas encore en ligne. "
              "À relire puis publier dans WordPress → Pages → Brouillons.")
        print(f"créée     {slug}  (brouillon, id {page['id']})")
    entry = {
        "id": page["id"],
        "titre": (page.get("title") or {}).get("raw", ""),
        "statut": page.get("status", ""),
        "template": page.get("template", ""),
        "url": page.get("link", ""),
        "modified_gmt": page["modified_gmt"],
    }
    remember(entry, page, content)
    return entry


def cmd_import(_args):
    try:
        _import()
    except SyncError as e:
        sys.exit(str(e))


def _import():
    pages, n = [], 1
    while True:
        batch = api("GET", f"pages?context=edit&per_page=100&page={n}&status=publish,draft,private,pending,future")
        pages += batch
        if len(batch) < 100:
            break
        n += 1
    PAGES.mkdir(exist_ok=True)
    manifest = {}
    for p in pages:
        slug = p["slug"] or f"page-{p['id']}"
        target, raw = PAGES / f"{slug}.html", p["content"]["raw"]
        if target.exists():
            local = target.read_text(encoding="utf-8")
            if GENERATED in local and local != raw:
                print(f"::warning::{slug} : page construite depuis src/, mais différente dans WordPress. L'import écrit la version "
                      "WordPress dans pages/ : reporter le changement dans src/, sinon la prochaine construction l'effacera.")
        target.write_text(raw, encoding="utf-8")
        manifest[slug] = {
            "id": p["id"],
            "titre": p["title"]["raw"],
            "statut": p["status"],
            "template": p["template"],
            "url": p["link"],
            "modified_gmt": p["modified_gmt"],
            "empreinte": fingerprint(raw),
        }
        print(f"importée  {slug}  (id {p['id']})")
    save_manifest(manifest)
    print(f"{len(manifest)} pages importées.")


def cmd_push(args):
    manifest = load_manifest()
    errors = 0
    for f in args.files:
        path = (ROOT / f) if not os.path.isabs(f) else pathlib.Path(f)
        if path.suffix != ".html" or path.parent.resolve() != PAGES.resolve():
            continue
        slug = path.stem
        if not path.exists():
            print(f"ignorée   {slug} : fichier supprimé (la page WordPress n'est pas supprimée)")
            continue
        entry = manifest.get(slug)
        content = path.read_text(encoding="utf-8")
        try:
            if not entry:
                manifest[slug] = register(slug, content, args.force)
                save_manifest(manifest)  # enregistré tout de suite : la page existe côté WordPress
                continue
            current = api("GET", f"pages/{entry['id']}?context=edit&_fields=modified_gmt,content,status,link")
            raw = current["content"]["raw"]
            if raw == content:
                print(f"inchangée {slug}")
                remember(entry, current, content)
                save_manifest(manifest)
                continue
            if current["modified_gmt"] != entry["modified_gmt"] and not args.force:
                # Même contenu qu'à la dernière synchronisation : seuls le statut, le titre ou un réglage ont changé
                # dans WordPress (un brouillon mis en ligne, par exemple). Rien à écraser, on publie.
                if not entry.get("empreinte") or fingerprint(raw) != entry["empreinte"]:
                    print(f"ERREUR    {slug} : modifiée dans WordPress le {current['modified_gmt']} (UTC) depuis le dernier import. "
                          "Relancer l'import pour récupérer ces changements, ou publier avec l'option force.")
                    errors += 1
                    continue
            try:
                updated = api("POST", f"pages/{entry['id']}", {"content": content})
            except SyncTimeout:
                # Le serveur a pu enregistrer sans répondre à temps : on vérifie avant de conclure.
                check = api("GET", f"pages/{entry['id']}?context=edit&_fields=modified_gmt,content,status,link")
                if check["content"]["raw"] != content:
                    raise
                updated = check
                print(f"(réponse tardive, enregistrement vérifié) {slug}")
            remember(entry, updated, content)
            save_manifest(manifest)
            if (updated.get("status") or entry.get("statut") or "publish") == "publish":
                print(f"publiée   {slug}  -> {updated['link']}")
            else:
                print(f"envoyée   {slug}  (statut WordPress : {updated.get('status') or entry.get('statut')}, pas en ligne)")
        except SyncError as e:
            print(f"ERREUR    {slug} : {e}")
            errors += 1
    save_manifest(manifest)
    if errors:
        sys.exit(f"{errors} page(s) non publiée(s).")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("import").set_defaults(func=cmd_import)
    p = sub.add_parser("push")
    p.add_argument("files", nargs="*")
    p.add_argument("--force", action="store_true")
    p.set_defaults(func=cmd_push)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
