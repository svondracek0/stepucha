# Frontend Coding Conventions

## TypeScript

- TypeScript everywhere; no `any` unless justified in a comment.
- `verbatimModuleSyntax` is on → use `import type { … }` for type-only imports.
- `erasableSyntaxOnly` is on → no `enum`/`namespace`; use union types + `as const`.
- Keep types for content in `content/wedding.ts`.

## Components

- Function components + hooks only.
- One component per file, PascalCase names, folder per component:
  `components/<Name>/<Name>.tsx` + `<Name>.css`.
- Named export **and** default export.
- Reusable UI → `components/`; page-level blocks → `sections/`.
- No hard-coded wedding data in components – read from `content/wedding.ts`.

## Styling

- Vanilla CSS, **no Tailwind** unless explicitly agreed.
- Use tokens from `src/index.css` (`var(--c-…)`, `var(--f-…)`, `var(--space-…)`).
- Keep sections open on the `--c-bg-pink` canvas with `--c-ink` / `--c-ink-soft` copy and grass-green dividers rather than opaque white card boxes (exception: tactile Instax instant-film photo frames in `PracticalInfo`).
- Keep script headings (`--f-display`, `--f-script`) in natural casing without wide letter-spacing; uppercase tracking is reserved for `--f-body` typewriter tags, labels, and buttons.
- Class naming: block-element (BEM-lite), e.g. `.practical-info__card`, `.site-header--solid`.
- Mobile-first: base styles for phones, then `@media (min-width: 720px)` /
  `(min-width: 1024px)` for larger screens.
- Wrap animations in `@media (prefers-reduced-motion: no-preference)` or
  disable them in a `reduce` block.

## HTML & accessibility

- Semantic elements (`header`, `main`, `section`, `nav`, `footer`, `ol`, …).
- Exactly one `<h1>` per page (the couple's names in the Hero).
- Every section has an `aria-labelledby` pointing to its heading.
- Interactive elements get unique, descriptive `id`s, e.g. `rsvp-submit`,
  `nav-link-route`, `hero-cta-rsvp` (used for browser testing).
- Decorative SVG → `aria-hidden="true"` and `focusable="false"`.

## Verification

- `npm run build` must pass before a task is finished.
- `npm run lint` should be clean.
- Check the page at a phone width (~390 px) and desktop width.
