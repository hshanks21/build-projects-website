# Workbench mark — locked, rev E2 (December 4, 2026)

A brain drawn in two halves on a 100 × 100 unit grid. The two halves are the legs of a hidden H, and the short bar at mid-height is its crossbar.

## Files

In this repo, the brand-head files are here in `brand/`; the screen files live in `site/assets/mark/` and the favicons in `site/`.

| File | Use |
|---|---|
| `workbench-mark.svg` / `-white.svg` | Main mark, for 48 px and up. Dark ink for light backgrounds, white for dark ones. |
| `workbench-mark-small.svg` / `-small-white.svg` | Heavier lines and fewer folds, for 24–48 px (site header, avatars). |
| `favicon.svg`, `favicon-32.png`, `favicon-16.png` | Browser tab icon. Folds are removed; only the two halves and the crossbar remain. |
| `apple-touch-icon.png` | 180 px home-screen icon, white mark on navy. |
| `brand-head-1.5in-outlined.svg` | Hot brand, 1.5 in (38.1 mm). Strokes are converted to filled outlines at final size. |
| `brand-head-1in-outlined.svg` | Hot brand, 1 in (25.4 mm). Uses shorter folds so every gap stays at least one line width wide. |

## Rules

- **Pick the version by size.** Use the main mark at 48 px and up, the small mark from 24 to 48 px, and the favicon below 24 px. Never scale a larger version down past its range: the gaps close up.
- **Colors:** ink `#12161F` on light, `#F4F6F9` on navy `#141A26`. Always one solid color: no gradients, outlines, shadows or tints.
- **Clear space:** leave at least the width of one half of the mark (about 30 % of its width) empty on every side.
- **Lockup:** the mark followed by WORKBENCH in JetBrains Mono, weight 500, letter-spacing 0.16 em. The cap height should be about 40 % of the mark's height. Set the word in text; it is not included in these files.
- **Don't** stretch it, rotate it, fill the halves solid, or move the crossbar.

## Hot brand notes

- The brand files are already outlined (filled shapes, not strokes) and sized in millimeters. Send them to the brand maker as they are.
- Line weight is about 1.8–1.9 mm at both sizes. Every gap is at least that wide, because char spreads into narrow gaps.
- The mark is mirror-symmetric, so the brand head needs no flipping.
- Test on scrap first. Light woods (maple, oak, ash) show the mark best; walnut needs a slower, deeper press.
