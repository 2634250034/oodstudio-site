# Oodstudio — Marketing Homepage

React implementation of the Figma design **"Oodstudio — Linear Style Homepage (1440 Complete)"**
(Local Figma page `Page 1`, frame `5:113`).

Every section, spacing value, radius and color is taken from the Figma node tree, so the
rendered page matches the 1440 px desktop design pixel-for-pixel at that width and degrades
gracefully below it.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | React 18 |
| Build | Vite 5 (`@vitejs/plugin-react`) |
| Package manager | pnpm 9 (`packageManager` field in `package.json`) |
| Styling | Plain CSS with design tokens (no UI kit, no CSS-in-JS) |
| Fonts | System UI stack with `Inter` first (no external font request) |

## Getting started

```bash
pnpm install
pnpm dev         # http://127.0.0.1:5173
pnpm build       # production bundle in dist/
pnpm preview     # http://127.0.0.1:4173
```

The repository is managed with pnpm: `pnpm-lock.yaml` is the only lockfile
(`package-lock.json` was removed) and `package.json` pins `pnpm@9.15.0` via
`packageManager`. `pnpm-workspace.yaml` declares this folder as its own
workspace root, so pnpm never walks up to a parent directory.

## Structure

```
src/
  main.jsx                  entry, mounts <App />
  App.jsx                   page composition (11 sections, in design order)
  styles/base.css           design tokens, reset, shared .section-* and .btn patterns
  components/
    LogoMark.jsx            brand mark (20/24 px, knocked-out bars)
    Nav.jsx        + .css   01 / Top Navigation
    Hero.jsx       + .css   02 / Hero & Product Window
    LogoWall.jsx   + .css   03 / Logo Wall
    Foundation.jsx + .css   04 / Shared Foundation
    AiWorkbench.jsx + .css  05 / AI Workbench Split
    TestimonialsRow1.jsx + .css  06 / Testimonials Row 1
    BentoAutomations.jsx + .css  07 / Review & Automations Bento
    Integrations.jsx + .css 08 / Platform & Integrations
    TestimonialsStats.jsx + .css 09 / Testimonials Row 2 & Stats
    FinalCta.jsx   + .css   10 / Final CTA Banner
    Footer.jsx     + .css   11 / Footer
```

## Design tokens

All colors live in `src/styles/base.css` and are named after their role in the design:

| Token | Value | Used by |
| --- | --- | --- |
| `--bg` | `#08090a` | page background |
| `--panel` | `#0d0e10` | hero shot, AI panel, bento cards, model panel, CTA banner |
| `--card` | `#0f1011` | feature / testimonial cards, integration tiles |
| `--surface` | `#101113` | product window, chat bubbles, secondary button |
| `--surface-2` | `#14161a` | list rows, rule rows, model nodes |
| `--surface-3` | `#16181d` | icon tiles |
| `--sidebar` | `#0c0d0f` | product window sidebar |
| `--chip` | `#1c2030` | filter chips, toggles (off) |
| `--border` / `--border-soft` | `#1a1c20` / `#1c1d20` | hairlines, dividers |
| `--fg` / `--fg-muted` / `--fg-subtle` / `--fg-faint` | `#f7f8f8` / `#d0d6e0` / `#8a8f98` / `#62666d` | text hierarchy |
| `--accent` / `--accent-soft` | `#5e6ad2` / `#8b93f8` | primary buttons, links, glyphs |

## Layout notes

* Sections are laid out with flex/grid, not absolute coordinates, but the paddings and gaps
  are the exact values from the design (e.g. 3 × 416 px cards with a 32 px gap inside a 64 px
  gutter; bento grid `640fr 624fr` with a 16 px gap; 8 integration tiles of 136 px).
* Decorative "product screenshot" pieces (list rows, skeleton bars, chat lines, toggles) are
  empty `<span>` elements marked `aria-hidden` — they reproduce the mock content of the
  design rather than real data.
* Breakpoints: 1180 px (nav/bento/footer reflow), 1024 px, 900 px (cards stack),
  820 px (product window loses its sidebar), 640 px / 520 px (mobile).

## Content status

The marketing copy mirrors the design exactly. The following values exist only as design
placeholders and must be replaced or verified before this page goes live:

* customer names, roles and companies (Maya Chen / Northwind, Daniel Ortiz / Halcyon,
  Priya Raman / Lumen Labs, Elena Vasquez / Brightline);
* the statistics `40%`, `12k+`, `99.9%`;
* the integration brand names (Slack, GitHub, Figma, Notion, Sentry, Zendesk, Salesforce, Jira);
* all links are in-page anchors (`#product`, `#customers`, …) pending real routes.
