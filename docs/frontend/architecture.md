# Frontend Architecture

## Folder layout (`frontend/src/`)

```
src/
├── main.tsx              # React entry
├── App.tsx               # Page composition (header → sections → footer)
├── index.css             # Design tokens (CSS variables), base styles, utilities
├── config/
│   └── env.ts            # Typed dev/prod environment config (VITE_APP_ENV, etc.)
├── content/
│   └── wedding.ts        # ALL wedding data (names, date, venue, schedule, …)
├── hooks/
│   ├── useCountdown.ts   # Live countdown to a target date
│   └── useRevealOnScroll.ts  # Adds .is-visible to [data-reveal] elements
├── components/           # Reusable UI, one folder per component
│   ├── Bicycle/          # Animated tandem bike SVG
│   ├── Countdown/        # "Bike computer" LCD countdown
│   ├── EnvBadge/         # Subtle dismissible DEV badge (renders null in prod)
│   ├── HeroLandscape/    # 80s sunset + mountains + pines SVG
│   ├── Icon/             # Small inline stroke icons
│   ├── SectionHeading/   # Eyebrow + title + optional lead
│   └── SiteHeader/       # Sticky nav with mobile menu
├── sections/             # Page sections, composed in App.tsx
│   ├── Hero/
│   ├── Story/
│   ├── Route/            # Schedule shown as a cycling stage profile
│   ├── Venue/
│   ├── Rsvp/
│   └── Footer/
└── assets/               # Images (prefer .webp), fonts
```

Each component/section folder contains `<Name>.tsx` + `<Name>.css`.

## Page composition

`App.tsx` renders, in order:

1. `SiteHeader` – anchors to `#story`, `#route`, `#venue`, `#rsvp`
2. `Hero` – names, date, landscape, riding tandem
3. `Countdown` strip
4. `Story` – text, generated poster, fun stats
5. `Route` – elevation profile + checkpoint list (schedule)
6. `Venue` – address, map embed, practical info
7. `Rsvp` – embedded Google Form (with fallback link & question overview placeholder)
8. `Footer`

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

- Optional `backend/` if custom server-side features are needed beyond Google Forms RSVP.
- Routing (multi-page, e.g. gallery) can be added later with React Router.
