#!/usr/bin/env python3
"""Build the Workbench site into a folder ready to publish.

1. Copies site/ into the output folder.
2. For every project in site/projects.json whose page is "themed", copies that
   project's own page out of its repo into projects/<slug>/ and adds the shared
   Workbench bar to it with one <script> line. The project repo is not changed.

Usage:
  python3 scripts/build.py                     # clone themed project repos, build to _site/
  python3 scripts/build.py --projects ..       # use repos already checked out next to this one
  python3 -m http.server -d _site 8000         # then open http://localhost:8000

Private project repos: set GH_TOKEN to a token that can read them.
"""
import argparse, json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
BAR = '<script src="../../assets/js/workbench-bar.js" data-project="{slug}" defer></script>'


def clone(repo, dest):
    token = os.environ.get("GH_TOKEN", "").strip()
    url = f"https://x-access-token:{token}@github.com/{repo}.git" if token else f"https://github.com/{repo}.git"
    r = subprocess.run(["git", "clone", "--depth", "1", "--quiet", url, str(dest)],
                       stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    if r.returncode != 0:
        err = r.stderr.replace(token, "***") if token else r.stderr
        print(f"  ! could not clone {repo}: {err.strip()}", file=sys.stderr)
        return False
    return True


def fallback(out_dir, slug):
    """No source for a themed page: send visitors to the standard page instead."""
    out_dir.mkdir(parents=True, exist_ok=True)
    target = f"../../project.html?p={slug}"
    (out_dir / "index.html").write_text(
        f'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url={target}">'
        f'<link rel="canonical" href="{target}"><a href="{target}">Open the project page</a>\n', encoding="utf-8")


def add_bar(html, slug):
    tag = BAR.format(slug=slug)
    if 'workbench-bar.js' in html:
        return html
    i = html.lower().rfind("</body>")
    return html[:i] + tag + "\n" + html[i:] if i != -1 else html + "\n" + tag + "\n"


def build_project(p, src_root, out):
    page = p["page"]
    slug = p["slug"]
    if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", slug):
        sys.exit(f"bad slug: {slug!r}")
    dest = out / "projects" / slug
    src = src_root / page["repo"].split("/")[-1]
    entry = src / page.get("entry", "index.html")
    if not entry.is_file():
        print(f"  ! {slug}: {entry} not found, linking to the standard page instead", file=sys.stderr)
        fallback(dest, slug)
        return
    dest.mkdir(parents=True, exist_ok=True)
    html = entry.read_text(encoding="utf-8")
    (dest / "index.html").write_text(add_bar(html, slug), encoding="utf-8")
    for inc in page.get("include", []):
        s = (src / inc).resolve()
        if src.resolve() not in s.parents and s != src.resolve():
            sys.exit(f"{slug}: include {inc!r} points outside the repo")
        if s.is_dir():
            shutil.copytree(s, dest / inc, dirs_exist_ok=True)
        elif s.is_file():
            (dest / inc).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(s, dest / inc)
        else:
            print(f"  ! {slug}: include {inc} not found", file=sys.stderr)
    print(f"  ✓ {slug}: {page['repo']}/{page.get('entry', 'index.html')} → projects/{slug}/")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default=str(ROOT / "_site"), help="output folder (default: _site)")
    ap.add_argument("--projects", help="folder that already holds the project repos (skips cloning)")
    args = ap.parse_args()

    out = Path(args.out).resolve()
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(SITE, out)
    (out / ".nojekyll").write_text("", encoding="utf-8")

    data = json.loads((SITE / "projects.json").read_text(encoding="utf-8"))
    themed = [p for p in data.get("projects", []) if (p.get("page") or {}).get("kind") == "themed"]
    print(f"Building {len(data.get('projects', []))} projects ({len(themed)} with themed pages) → {out}")

    with tempfile.TemporaryDirectory() as tmp:
        src_root = Path(args.projects).resolve() if args.projects else Path(tmp)
        for p in themed:
            if not args.projects:
                clone(p["page"]["repo"], src_root / p["page"]["repo"].split("/")[-1])
            build_project(p, src_root, out)
    print("Done.")


if __name__ == "__main__":
    main()
