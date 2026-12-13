# Design System – Vintage Linen Scrapbook, Typewriter & Pressed Botanicals

The wedding site uses a warm **vintage linen-parchment** paper canvas
(`--c-bg-pink: #f2ebe1`) with a subtle folded-booklet center crease, paired with
**deep espresso-charcoal ink** (`--c-ink: #2f241e`), **warm kraft highlighter
tape strips** (`--c-tape-warm`), **unified vintage pink** interactive buttons
and accents (`--c-vintage-pink-dark: #a35a67` / `--c-vintage-pink-soft: #e8cbd0`),
and **pressed olive** botanical accents. Content flows openly on the paper
without boxy cards. Custom ivy-wrapped oak tree trunks with the painted
`B + Š = ♡` trail marker (`stepucha_tree.png` in `FloralBackground`) frame both
sides of the viewport, photos sit in taped **Polaroid / Instax** paper frames
tucked with real pressed dried flowers and olive leaf sprigs, and typography
pairs brush script titles (`Lemon Tuesday`, self-hosted SIL OFL) with warm handwritten body
copy (`Shadows Into Light Two`, full Czech `latin-ext` support).

All tokens live in `frontend/src/index.css` under `:root`. **Never hard-code
colours or fonts in component CSS – use the variables.**

## Palette

| Token | Value | Use |
| ----- | ----- | --- |
| `--c-bg-pink` | `#f2ebe1` | Primary warm vintage linen-parchment page background |
| `--c-bg-pink-deep` | `#e6dacb` | Warm toasted oat-linen surface (scrolled header, mobile menu, countdown bar) |
| `--c-surface-veil` | `rgb(255 252 246 / 0.58)` | Translucent warm cream surface for form choices & tags |
| `--c-ink` | `#2f241e` | Primary deep espresso-charcoal text & headings (WCAG AAA on `--c-bg-pink`) |
| `--c-ink-soft` | `#52433a` | Secondary typewriter body copy |
| `--c-ink-muted` | `#756459` | Subtle helper text and metadata |
| `--c-text-on-dark` | `#fdfaf5` | Warm cream text on solid vintage pink buttons |
| `--c-tape-warm` | `#e2c2a3` | Kraft-apricot highlighter tape strips behind eyebrows & dates |
| `--c-tape-kraft` | `#cfb08d` | Deeper kraft tape border tone |
| `--c-scotch-tape` | `rgb(255 252 242 / 0.58)` | Translucent matte scotch tape holding Polaroid/Instax prints |
| `--c-vintage-pink` | `#cfa0a6` | Muted antique vintage pink borders & ghost button hover |
| `--c-vintage-pink-soft` | `#e8cbd0` | Soft vintage pink surface for secondary/ghost buttons |
| `--c-vintage-pink-dark` | `#a35a67` | Unified vintage pink for primary buttons, header CTA, mobile toggle, active pills & footer band |
| `--c-vintage-pink-hover` | `#8f4a57` | Deeper vintage rose hover state for solid buttons |
| `--c-vintage-pink-tint` | `#f4e2e5` | Delicate vintage pink alert & selection tint |
| `--c-trail-blue` | `#2f65ad` | Czech KČT trail-sign blue (sampled from `stepucha_tree.png`) for rotating practical-info wheels & venue underline |
| `--c-grass-green` | `#74844c` | Pressed olive botanical accents |
| `--c-instax-paper` | `#fdfcf8` | Crisp warm-ivory Instax/Polaroid frame border & form inputs |

## Typography (Brush Script × Handwritten Body, `latin-ext`)

| Token | Font stack | Use |
| ----- | ---------- | --- |
| `--f-display` | `'Lemon Tuesday', cursive` | Brush script couple names, section headings & topic titles (self-hosted `@font-face`) |
| `--f-script` | `'Lemon Tuesday', cursive` | Header quote & brush script accents |
| `--f-body` | `'Shadows Into Light Two', cursive` | Warm handwritten body copy, dates, navigation, kraft-tape tags & form labels |
| `--f-lcd` | `'Shadows Into Light Two', cursive` | Countdown chrono & metadata |

> **Typography convention:** Keep script headings (`--f-display`, `--f-script`)
> in natural casing with tight letter-spacing; reserve uppercase + wide tracking
> strictly for metadata, eyebrows, and button tags (`--f-body`).

## Visual Components & Layout Conventions

- **Scrapbook Hero Spread (`Hero`)** – two-column desktop spread pairing a
  tilted scotch-taped Polaroid collage (tucked with pressed Czech meadow/woodland
  botanicals — *kapradí*, *kopretina*, *chrpa*, *jahodník* — and a vintage note
  scrap) alongside brush script couple names, a hand-drawn looping arrow, and
  kraft-taped date/venue strips.
- **Ruled Editorial Venue (`Venue`)** – script heading with a trail-blue underline
  beside clean horizontal terracotta-ruled typewriter metadata rows.
- **Taped Instax Collages (`PracticalInfo`)** – side-embedded topic photos in
  Instax Mini frames held by alternating matte scotch and terracotta tape strips
  with pressed Czech botanical accents (`botanical-kopretina.webp`,
  `botanical-kapradi.webp`, `botanical-chrpa.webp`, `botanical-jahodnik.webp`,
  `botanical-pryskyrnik.webp`), topped by a smoothly
  rotating trail-sign blue (`--c-trail-blue`) bicycle wheel icon per topic.
- **Custom Tree Trunk & Ivy Side Borders (`FloralBackground`)** – renders the
  custom unmirrored `stepucha_tree.png` (oak bark wrapped in ivy with the
  painted `B + Š = ♡` Czech trail marker) along both viewport edges.
- **Typewriter RSVP Reply Card (`Rsvp`)** – native Czech form styled on the
  open linen canvas submitting to Supabase `public.rsvp_responses_dev` / `public.rsvp_responses_prod`.

## Motion & Accessibility

- Subtle reveal-on-scroll (`[data-reveal]`) and gentle hover lifts on buttons
  and Instax frames; all disabled under `prefers-reduced-motion: reduce`.
- High-contrast espresso ink (`#2f241e`, ~12.5:1 contrast) on `#f2ebe1`.
- Decorative images and SVGs get `alt=""` / `aria-hidden="true"` and
  `focusable="false"`; meaningful images get `alt`.
