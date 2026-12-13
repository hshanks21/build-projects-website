# SCHEMA — Workbench

Everything lives in one file: `site/projects.json`.

## Top level

| Key | Type | Meaning |
|-----|------|---------|
| `site` | object | `name`, `owner`, `location`, `year`, and `links` (each `{ label, kind, href }`) for the contact section |
| `projects` | array | The projects, **in display order**. Position sets the number (No. 01, 02…) and the "next project" link |
| `log` | array | Recent changes, newest first: `{ date: "YYYY-MM-DD", title, text }` |

## Project

| Field | Required | Meaning |
|-------|----------|---------|
| `slug` | yes | URL name: lowercase letters, digits and hyphens. Themed pages publish at `projects/<slug>/` |
| `title` | yes | Display name |
| `type` | yes | Short kind, e.g. "Hardware", "AI agent" |
| `stage` | yes | One of `Concept`, `Prototype`, `Build`, `Shipped` |
| `summary` | yes | One or two sentences |
| `rev` | no | Version or revision shown in the Workbench bar |
| `thumb` | no | Picture for the hover preview and the standard page, relative to the site root |
| `accent` | no | Any CSS color; the line on the preview card and the marker in the Page column |
| `themeName` | no | One line describing the project's theme |
| `swatches` | no | Up to ~4 CSS colors shown in the preview |
| `page` | no | Present only for a themed page (below). Without it, the project uses `project.html?p=<slug>` |
| `writeup` | no | For standard pages: `{ problem, approach, status }`, each a paragraph |

## Themed page (`page`)

| Field | Meaning |
|-------|---------|
| `kind` | Always `"themed"` |
| `repo` | `owner/name` on GitHub |
| `entry` | The page file in that repo, e.g. `overview.html`. Published as `projects/<slug>/index.html` |
| `include` | Folders or files the page refers to by relative path, copied beside it (e.g. `["overview"]`) |

## Invariants

- Slugs are unique and match `[a-z0-9][a-z0-9-]*`; the build refuses anything else.
- `include` paths must stay inside the project repo; the build refuses paths that escape it.
- A themed page's relative links keep working because `entry` and `include` keep their relative positions.
- A thumbnail that comes from a themed project's repo must be under one of its `include` folders (e.g. `projects/scoreboard-ticker/overview/app/scoreboard.jpg`).
