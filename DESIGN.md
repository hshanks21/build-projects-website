# DESIGN — Workbench

The hub is calm and editorial so each project's own page can have the personality. Two alternating grounds, thin rules, framed by two vertical rails, small monospace labels, light-weight headlines.

## Tokens

| Token | Value | Use |
|-------|-------|-----|
| navy | `#141A26` | Dark sections, the Workbench bar |
| paper | `#EDEFF3` | Light sections |
| ink | `#12161F` | Text on paper |
| on-navy | `#E6E9EF` / strong `#F4F6F9` | Text on navy |
| mute | `#5D6575` on paper, `#8C95A6` on navy | Labels, captions |
| rules | `#D5D9E1` on paper, `rgba(255,255,255,.1)` on navy | Hairlines, the side rails |

All tokens are in `site/assets/css/workbench.css`.

## Type

- **Inter** 300–500 for headlines and body. Headlines are weight 400 with −0.02em tracking.
- **JetBrains Mono** 11px, uppercase, 0.08em tracking, for labels, numbers and navigation.

## Layout rules

- Each section opens with a label line (square bullet, name, "02 / 05"), then the headline on the left and a short paragraph on the right.
- Content sits in ruled cells; the page is framed by two vertical rails at 1440px max width.
- Big numbers are light weight with a small unit beside them.

## Do / don't

- **Do** use solid colors only. **No gradients** anywhere (accent lines, badges, backgrounds).
- **Do** mark a box with a full-width line across its top. **Don't** use thick left-border accent bars on cards or callouts.
- **Don't** add colored status badges or glowing dots; stage is plain monospace text.
- **Don't** restyle themed project pages. The Workbench bar is the only thing added to them.
- Touch targets are at least 44px; text meets 4.5:1 contrast.

## The mark

A brain in two halves drawn as lines, with an H hidden in it (rev E2, locked December 4, 2026). Three drawings for three size ranges: main (48px+), small (24–48px), favicon (under 24px). Files and rules: [brand/README.md](./brand/README.md).
