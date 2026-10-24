# Design System – "Minimalist Vintage Screenprint · Hill, Chapel & Tandem"

Inspired by a minimalist mid-century wedding screenprint poster: generous warm
off-white paper, a double-lined olive-and-terracotta registration frame, a
rounded sage-olive hill with a little white-and-terracotta chapel at the summit,
two bicycles climbing up the left slope (bride & groom on individual bikes),
and one terracotta tandem bicycle riding down the right slope together.

All tokens live in `frontend/src/index.css` under `:root`. **Never hard-code
colours or fonts in component CSS – use the variables.**

## Palette

| Token | Hex | Use |
| ----- | --- | --- |
| `--c-white` | `#ffffff` | Crisp poster & card surface |
| `--c-paper` | `#fdfaf3` | Primary warm paper-white page background |
| `--c-cream` | `#f8f2e4` | Alternating soft ivory section tint |
| `--c-sand` | `#f1e7d0` | Road path & subtle badge surface |
| `--c-ink` | `#1e1a14` | Warm espresso letterpress ink for headings, body & bicycle wheels |
| `--c-ink-soft` | `#5f5547` | Secondary copy |
| `--c-ink-muted` | `#8a7e6d` | Captions and subtle metadata |
| `--c-border` | `#e4dac6` | Hairline card borders |
| `--c-olive` | `#9a9b56` | Hill sage-olive green, outer print registration border |
| `--c-olive-dark` | `#646632` | High-contrast olive text & eyebrows |
| `--c-terracotta` | `#b85a3a` | Chapel roof/walls, bicycle frames, path borders, primary buttons |
| `--c-terracotta-dark` | `#8c3e24` | Button hover & deep terracotta accents |
| `--c-umber` | `#5e3826` | Chapel architectural linework & warm structural strokes |

## Typography (Google Fonts, `latin-ext` / Czech diacritics)

| Token | Font | Use |
| ----- | ---- | --- |
| `--f-display` | **Cormorant Garamond** | Editorial serif headings, couple names, tabular countdown/checkpoint figures |
| `--f-script` | **Cormorant Garamond (Italic)** | Ampersands and delicate calligraphic accents |
| `--f-body` | **Space Grotesk** | Clean minimalist body copy, small-caps eyebrows, buttons & forms |
| `--f-lcd` | **JetBrains Mono** | Minimalist technical stage timings |

## Visual Components (from the Wedding Poster)

- **Offset Print Registration Frame (`.print-frame`)** – thin outer olive border (`1.5px solid var(--c-olive)`) with an inset terracotta hairline (`1px solid rgb(184 90 58 / 0.55)`) framing the Hero poster, Story artwork, Route chart, Venue card, and RSVP card.
- **Hill & Chapel Hero Illustration (`HeroLandscape`)** – minimalist vector screenprint of the sage-olive hill, the white-and-terracotta chapel at the summit, the bride and groom climbing up two parallel paths on individual terracotta bicycles, and the newlyweds descending the right slope on one tandem bicycle.
- **Newlyweds' Terracotta Tandem (`Bicycle`)** – standalone SVG of the terracotta tandem bicycle with black spoked wheels, the bride in her flowing white gown on the stoker seat, and the groom in his black suit and bow tie on the captain seat.
- **Hill Stage Profile (`Route`)** – elevation chart shaded in soft olive green with a terracotta path line and white checkpoint cards.

## Motion

- Subtle and purposeful: reveal-on-scroll, gentle wheel spoke rotation, and bridal veil flutter.
- Everything is disabled under `prefers-reduced-motion: reduce`.

## Accessibility

- High contrast espresso ink (`#1e1a14`) on warm white (`#fdfaf3` / `#ffffff`).
- Decorative SVGs get `aria-hidden="true"`; meaningful images get `alt`.
- Visible focus ring: `--focus-ring` (terracotta).
