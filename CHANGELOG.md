# Changelog

All notable changes to this project are documented here. This project follows
[Semantic Versioning](https://semver.org) (`vMAJOR.MINOR.PATCH`). Newest first.

## [Unreleased]
### Added
- Home page: overview with stats, project index with stage filter and hover preview, stage timeline, revision log, contact. Rendered from `site/projects.json`.
- Standard project page (`project.html?p=<slug>`) for projects without a themed page.
- Shared Workbench bar (`workbench-bar.js`) added to every project page: home link, project number, stage, rev, next project.
- `scripts/build.py`: pulls themed project pages from their repos into `projects/<slug>/` at build time; first one is the scoreboard's `overview.html`.
- GitHub Pages workflow with nightly rebuild.
- The Workbench mark (rev E2): screen SVGs, favicons and outlined hot-brand heads at 1 in and 1.5 in.
