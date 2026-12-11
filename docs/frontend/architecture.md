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
│   └── wedding.ts        # ALL wedding data (names, date, venue, practical info, RSVP, nav)
├── lib/
│   └── supabaseRsvp.ts   # Typed RSVP validation & Supabase REST client (INSERT-only RLS)
├── hooks/
│   ├── useCountdown.ts       # Live countdown to wedding dateISO
│   └── useRevealOnScroll.ts  # Adds .is-visible to [data-reveal] elements
├── components/           # Reusable UI, one folder per component
│   ├── CountdownBar/     # Subtle wedding countdown in the header
│   ├── EnvBadge/         # Subtle dismissible DEV badge (renders null in prod)
│   ├── FloralBackground/ # Side tree stems stamped with trail sign & wrapped in ivy
│   ├── Icon/             # Small inline stroke icons
│   ├── SectionHeading/   # Floret + eyebrow + title + optional lead
│   ├── SiteHeader/       # Sticky nav with subtitle quote & mobile menu
├── sections/             # Page sections, composed in App.tsx (open layout on pink)
│   ├── Hero/             # Couple names, main couple photo (main.jpeg), date, venue, CTAs
│   ├── Venue/            # Location name, address, Google Maps link
│   ├── PracticalInfo/    # Vertical list of 5 wedding topics with Instax-framed side photos
│   ├── Rsvp/             # Native Czech RSVP form submitting to Supabase
│   └── Footer/           # Date, venue name, back-to-top link
└── assets/               # Images (main.jpeg, sign-logo.webp, tree-*.webp, practical/*.{jpg,jpeg})
```

Each component/section folder contains `<Name>.tsx` + `<Name>.css`.

## Page composition

`App.tsx` renders, in order:

1. `SiteHeader` – subtle favicon mark (`sign-logo.webp`), quote, anchors to `#venue`, `#practical-info`, `#rsvp`
2. `Hero` – couple names (`<h1>`), main portrait (`main.jpeg`), date, venue name, CTAs
3. `Venue` – location name, address, Google Maps link
4. `PracticalInfo` – ordered list (`<ol>`) of five wedding-day topics with matching side photos from `assets/practical/` (gracefully omitted when a topic has no photo yet)
5. `Rsvp` – native Czech RSVP form submitting to Supabase `public.rsvp_responses_dev` (dev) / `public.rsvp_responses_prod` (prod)
6. `Footer`

Section `id`s are the navigation anchors – keep them stable.

## Content model

`content/wedding.ts` exports a typed `wedding` object (`WeddingContent`),
including the practical-information cards. Components import from it directly;
no props drilling of global content.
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
