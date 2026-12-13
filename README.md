# Workbench

The home for everything I build: agents, hardware, apps and woodworking. One calm, consistent main site lists every project and sends visitors to each project's own page. Some projects have a themed page that lives in the project's own repo (like the scoreboard's `overview.html`); the rest get a standard Workbench page. A thin Workbench bar at the top and bottom of every project page ties them together.

## Quickstart

```bash
# build the site (clones the themed project repos; set GH_TOKEN if they are private)
python3 scripts/build.py

# or use project repos you already have checked out next to this one
python3 scripts/build.py --projects ..

# preview
python3 -m http.server -d _site 8000   # then open http://localhost:8000
```

Python 3 only, no packages to install. The site itself is plain HTML, CSS and JavaScript with no build framework.

## Add a project

1. Add an entry to `site/projects.json` (fields in [SCHEMA.md](./SCHEMA.md)).
2. If it has a themed page, give it a `page` block naming its repo, the page file and the folders that page needs. The build copies them into `projects/<slug>/` and adds the Workbench bar with one script line. The project repo itself never changes.
3. If not, leave `page` out. It links to the standard page, `project.html?p=<slug>`, filled from its entry.

## Publishing

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`, on demand, and nightly (so new project releases show up).

One-time setup:
- **Settings → Pages → Source: GitHub Actions.**
- While project repos are private, add a fine-grained token with **read-only Contents access** to them as the Actions secret **`PROJECTS_TOKEN`**.
- GitHub Pages on a private repo needs a paid GitHub plan. Alternatively, make this repo public or point the same `_site/` output at Cloudflare Pages or Netlify.

## Documentation (read in this order)

| # | Document | What it defines |
|---|----------|-----------------|
| 1 | [ARCHITECTURE.md](./ARCHITECTURE.md) | How the hub, the themed pages and the build fit together |
| 2 | [SCHEMA.md](./SCHEMA.md) | `projects.json` — every field and its rules |
| 3 | [DESIGN.md](./DESIGN.md) | Colors, type, layout rules and the mark |
| 4 | [brand/README.md](./brand/README.md) | The Workbench mark: files, sizes and hot-brand notes |
| 5 | [HANDOFF.md](./HANDOFF.md) | Where things stand and what's next |
| 6 | [CHANGELOG.md](./CHANGELOG.md) | What shipped, by version |

## Layout

```
site/                  the hub, published as-is
  index.html           home page (stats, index, stages, log, contact)
  project.html         standard project page, ?p=<slug>
  projects.json        the one list everything reads
  assets/js/home.js    renders the home page from projects.json
  assets/js/workbench-bar.js   the shared top and bottom strip
  assets/css/workbench.css
  assets/mark/         the Workbench mark (SVG)
scripts/build.py       assembles _site/ and pulls in themed pages
brand/                 hot-brand head files and the mark guide
```
