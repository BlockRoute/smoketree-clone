# Design Tokens — smoketreehomesrva.com

Extracted from the target's compiled CSS (`docs/research/original.css`). The
original is a Lovable-built Vite/React + Tailwind v3 site; these tokens were
ported into Tailwind v4 in `src/app/globals.css`.

## Colors (HSL)

| Token          | HSL              | Usage                                             |
| -------------- | ---------------- | ------------------------------------------------- |
| forest-green   | `144 39% 17%`    | Primary text, filled buttons, `--foreground`/`--primary` |
| sage-green     | `144 25% 85%`    | Icon tiles, card borders (`/20`), outline hovers  |
| cream          | `45 25% 97%`     | "Quick Access" section background                 |
| warm-neutral   | `30 8% 95%`      | "Ready to Make Your Move" section background      |
| charcoal       | `0 0% 20%`       | The word "Smoketree" in the hero H1               |
| muted-foreground | `144 15% 45%`  | shadcn muted text                                 |
| border         | `144 12% 88%`    | Default card border                               |
| background/card | `0 0% 100%`     | White                                             |

## Gradients

- `--gradient-hero`: `linear-gradient(135deg, hsl(144 25% 85%), hsl(45 25% 97%))` — hero background
- `--gradient-accent`: `linear-gradient(180deg, hsl(144 39% 17%), hsl(144 35% 25%))` — "Stay Connected" band + hero image accent

## Shadows

- `--shadow-soft`: `0 4px 20px -4px hsl(144 39% 17% / 0.1)`
- `--shadow-card`: `0 8px 30px -8px hsl(144 39% 17% / 0.15)`

## Typography

- Font: system sans stack (`ui-sans-serif, system-ui, -apple-system, …`) — the
  original does not load a webfont for content (the `CameraPlainVariable` font in
  the page source belongs to the injected Lovable editor badge, not the site).
- Hero H1: `text-4xl md:text-5xl lg:text-6xl font-bold`
- Section H2: `text-3xl md:text-4xl font-bold`
- Body: `text-lg` / `text-base`, `--radius: 0.5rem`

## Animations

- `fade-in`: `fadeIn 0.6s ease-out` (opacity 0→1, translateY 20px→0)
- `scale-in`: `scaleIn 0.4s ease-out` (opacity 0→1, scale .95→1)
- `slide-up`: `slideUp 0.5s ease-out` (opacity 0→1, translateY 30px→0), staggered 0/150/300/450ms on the resource cards

## Layout

- `.container` capped at `max-width: 1400px`, centered, `px-6`
- Page sections (top → bottom): Hero → Quick Access (4 cards) → Stay Connected → Contact
