# Frontend Architecture (`main` – Minimal Setup)

## Folder layout (`frontend/src/`)

```
src/
├── main.tsx              # React entry
├── App.tsx               # Page composition (header → sections → footer)
├── index.css             # Design tokens (CSS variables), base styles, utilities
├── config/
│   └── env.ts            # Typed dev/prod environment config (VITE_APP_ENV, etc.)
├── content/
│   └── wedding.ts        # ALL wedding data (names, date, venue, RSVP, nav)
├── hooks/
│   ├── useCountdown.ts       # Live countdown to wedding dateISO
│   └── useRevealOnScroll.ts  # Adds .is-visible to [data-reveal] elements
├── components/           # Reusable UI, one folder per component
│   ├── CountdownBar/     # TdF-themed "Grand départ à" countdown ribbon in header
│   ├── EnvBadge/         # Subtle dismissible DEV badge (renders null in prod)
│   ├── Icon/             # Small inline stroke icons
│   ├── SectionHeading/   # Eyebrow + title + optional lead
│   ├── SiteHeader/       # Sticky nav with subtitle quote & mobile menu
│   └── StayTunedBadge/   # Fixed floating right-side "Zůstaňte na příjmu!" badge
├── sections/             # Page sections, composed in App.tsx
│   ├── Hero/             # Crest logo, date, venue name, primary CTAs
│   ├── Venue/            # Location name, address, Google Maps link
│   ├── Rsvp/             # Embedded Google Form (with external fallback link)
│   └── Footer/           # Date, venue name, back-to-top link
└── assets/               # Images (prefer .webp), fonts
```

Each component/section folder contains `<Name>.tsx` + `<Name>.css`.

## Page composition

`App.tsx` renders, in order:

1. `SiteHeader` – anchors to `#venue`, `#rsvp`
2. `Hero` – crest logo (`sign-logo.webp`), date, venue name, CTAs
3. `Venue` – location name, address, Google Maps link
4. `Rsvp` – embedded Google Form (with external fallback link)
5. `Footer`

Section `id`s are the navigation anchors – keep them stable.

## Content model

`content/wedding.ts` exports a typed `wedding` object (`WeddingContent`).
Components import from it directly; no props drilling of global content.
When adding a new section, add its data + types there first.

## Scroll reveal

Add `data-reveal` to any element to fade/slide it in when it enters the
viewport. Optional `style={{ '--reveal-delay': '120ms' }}` staggers items.
`useRevealOnScroll()` is called once in `App.tsx`. Respects
`prefers-reduced-motion`.

## Future

- Full POC sections (`Story`, `Route`, `Countdown`, `HeroLandscape`, etc.) live on the `develop` branch and can be brought in later when ready.
- Optional `backend/` if custom server-side features are needed beyond Google Forms RSVP.
- Routing (multi-page, e.g. gallery) can be added later with React Router.
