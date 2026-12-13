# HANDOFF — Workbench

> The living "current state" of the project. Keep the top three sections fresh;
> append to the log at the bottom.

## ✅ Current state (what works right now)
- Home page, standard project page and the Workbench bar, all rendered from `site/projects.json`.
- `scripts/build.py` builds `_site/` and pulls in the scoreboard's themed page (`hshanks21/scoreboard-ticker`, `overview.html` + `overview/`).
- Checked locally at 1440px and 390px: index, hover preview, stage filter, scoreboard page with bar, arcade standard page. No script errors.

## 🚧 In progress / where we left off
- First version is on branch `workbench-site-v1`, not yet merged.
- Pages is not switched on yet, and the `PROJECTS_TOKEN` secret is not set.

## ➡️ Next step (the very first thing to do next session)
- Review the branch, merge to `main`, then: Settings → Pages → Source: GitHub Actions; add `PROJECTS_TOKEN` (read-only Contents on the project repos).

## ⚠️ Open questions / blockers
- Pages on a private repo needs a paid plan (or make the repo public, or host `_site/` on Cloudflare Pages / Netlify).
- Contact links in `projects.json` are placeholders (`[YOUR EMAIL]`, `[LINKEDIN]`).
- Project stages and summaries other than the scoreboard are first guesses; correct them in `projects.json`.
- Custom domain not chosen yet.

## 🧠 Recent decisions (short log)
- 2026-12-13 — Project pages stay in their own repos and are copied in at build time; the hub only adds the Workbench bar.
- 2026-12-04 — Mark locked: rev E2 (brain in two halves with a hidden H), line-drawn so it can also be a hot brand.

---
## Session log (append newest on top)
### 2026-12-13 — First build of the site
- Did: home page, standard page, Workbench bar, build script, Pages workflow, docs, mark files.
- Left off: branch `workbench-site-v1` pushed, waiting on review.
- Next: merge, enable Pages, add the token secret, replace placeholder contact links.
