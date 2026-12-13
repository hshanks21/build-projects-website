# ARCHITECTURE — Workbench

## Overview

A static hub site plus a build step. The hub (`site/`) is plain HTML, CSS and JavaScript that renders everything from one file, `projects.json`. Projects with their own themed page keep that page in their own repo; at build time it is copied into the hub under `projects/<slug>/` and given the shared Workbench bar. The result is one static folder, `_site/`, that any static host can serve.

## Components

| Component | Responsibility | Talks to |
|-----------|----------------|----------|
| `site/projects.json` | The single list of projects, the log and contact links | Read by everything below |
| `site/index.html` + `home.js` | Home page: stats, index with hover preview, stages, log, contact | `projects.json` |
| `site/project.html` | Standard page for projects without a themed page | `projects.json`, `workbench-bar.js` |
| `assets/js/workbench-bar.js` | Top and bottom Workbench strip on any project page: home link, number, stage, rev, next project | `projects.json` (found relative to its own URL) |
| `scripts/build.py` | Copies `site/`, clones themed project repos, copies their page and assets into `projects/<slug>/`, adds the bar script | GitHub (clone), file system |
| `.github/workflows/deploy.yml` | Runs the build and deploys to GitHub Pages; nightly rebuild | `build.py`, Pages |

## Data flow

1. Edit `site/projects.json` (or push a change to a project repo).
2. The workflow runs `build.py`, which clones each themed project repo with `PROJECTS_TOKEN`.
3. Each themed page lands at `_site/projects/<slug>/index.html` with its listed folders beside it, plus one `<script src="../../assets/js/workbench-bar.js" data-project="<slug>">` line before `</body>`.
4. The browser loads the page; the bar script fetches `projects.json` from the site root and draws the strips.

## Key decisions

- **Project pages stay in their own repos.** A project's page evolves with the project, so the hub copies it in at build time rather than owning a copy. Tradeoff: a nightly rebuild is needed to pick up project changes without a push here.
- **The bar is injected, not hand-added.** Project repos need no Workbench-specific code, and the bar can change in one place. Tradeoff: the bar's styles must not leak into themed pages, so they are scoped under `.wb-` classes with `all: initial` on the containers.
- **Relative paths everywhere.** The site works at a domain root or under a subpath (e.g. `user.github.io/build-projects-website/`) without configuration.
- **No framework, no package manager.** The site is small and long-lived; plain files are easiest to keep working.
- **Missing themed source fails soft.** If a project repo can't be cloned, `projects/<slug>/` redirects to the standard page instead of 404-ing.

## Non-goals

- No CMS or database. `projects.json` is edited by hand.
- No restyling of themed pages. The bar is the only thing the hub adds.
