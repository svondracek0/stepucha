# Design System – Vintage Pink Canvas, Dominant Flowers & Louisville Script

The wedding site uses a rich dusty **vintage pink** main canvas (`--c-bg-pink`)
paired with **warm cream light text** (`--c-text-light`) and **grass green**
botanical accents. Content flows openly on the pink background without boxy
white cards, separated only by delicate grass-green and cream hairlines.
Prominent climbing floral garlands (`FloralBackground`) frame both sides of the
viewport, and handwritten script typography inspired by **Louisville Script**
(`Courgette` + `Kalam` with full Czech `latin-ext` support) sets a warm,
personal invitation tone.

All tokens live in `frontend/src/index.css` under `:root`. **Never hard-code
colours or fonts in component CSS – use the variables.**

## Palette

| Token | Value | Use |
| ----- | ----- | --- |
| `--c-bg-pink` | `#8c4156` | Primary rich vintage-pink page background |
| `--c-bg-pink-deep` | `#703042` | Deeper vintage-pink surface (scrolled header, mobile menu, overlays) |
| `--c-surface-veil` | `rgb(253 248 242 / 0.08)` | Subtle translucent veil for ghost buttons and pills |
| `--c-text-light` | `#fdf8f2` | Primary warm cream text & headings (WCAG AA on `--c-bg-pink`) |
| `--c-text-soft` | `#f7e9ed` | Secondary body copy |
| `--c-text-muted` | `#ecd5dc` | Subtle metadata and captions |
| `--c-border` | `rgb(253 248 242 / 0.26)` | Soft cream hairline divider |
| `--c-border-strong` | `rgb(196 224 156 / 0.58)` | Botanical grass-green section/item divider |
| `--c-grass-green` | `#8eb463` | Botanical stems, leaves, and double-rule accents |
| `--c-grass-green-dark` | `#3f5c2a` | High-contrast grass-green primary buttons & badges |
| `--c-grass-green-bright` | `#d7ebb8` | Legible light grass-green eyebrows, links, and focus ring |
| `--c-flower-cream` | `#fdf8f2` | Primary wild-rose petals |
| `--c-flower-blush` | `#f7cbd8` | Inner blush-pink flower petals |
| `--c-flower-pollen` | `#f0d27a` | Warm golden flower centers |

## Typography (Louisville-inspired handwritten script, `latin-ext` / Czech diacritics)

| Token | Font stack | Use |
| ----- | ---------- | --- |
| `--f-display` | `'Louisville Script', 'Courgette', 'Kalam', cursive` | Handwritten calligraphic headings, dates, and display accents |
| `--f-script` | `'Louisville Script', 'Courgette', 'Kalam', cursive` | Header quote & romantic script details |
| `--f-body` | `'Louisville Script', 'Kalam', cursive` | Handwritten body copy, navigation, and pill buttons |
| `--f-lcd` | `'Louisville Script', 'Kalam', cursive` | Tabular countdown & item numbers harmonized with the script theme |

> **Typography convention:** Avoid `text-transform: uppercase` and wide
> `letter-spacing` (`> 0.05em`), which break the natural cursive flow of
> Louisville-style script fonts.

## Visual Components & Layout Conventions

- **Open Cardless Layout** – `.section`, `.section--tinted`, and `.print-frame`
  stay `background: transparent` with no white boxes; sections use generous
  whitespace and botanical hairlines (`--c-border-strong`, `.stripes`).
- **Tree Trunk & Ivy Side Borders (`FloralBackground`)** – woodland tree stems
  (`--c-bark`, `--c-bark-dark`, `--c-bark-light`) frame both left and right edges,
  stamped with the unmirrored `BARBUCHA / ŠTĚPISKO` KČT trail-sign favicon
  (`sign-logo.webp` on a `--c-bark-blaze` carved patch) and wrapped with climbing
  grass-green ivy vines and palmate leaves.
- **SectionHeading Floret** – eyebrows pair `--c-grass-green-bright` text with a
  small inline two-leaf + cream blossom SVG motif.
- **CountdownBar** – tucked quietly at the top of the sticky vintage-pink header
  using translucent cream/green accents rather than loud contrasting banners.

## Motion

- Subtle and purposeful: reveal-on-scroll (`[data-reveal]`) and smooth hover lifts.
- Everything is disabled under `prefers-reduced-motion: reduce`.

## Accessibility

- High-contrast warm cream ink (`#fdf8f2`, ~6.6:1 contrast) on rich vintage pink (`#8c4156`).
- Decorative SVGs get `aria-hidden="true"` and `focusable="false"`; meaningful images get `alt`.
- Visible focus ring: `--focus-ring` (`--c-grass-green-bright` halo).
