---
name: add-component
description: Create a new React component or page section in frontend/src following project conventions. Use when the user asks to add a component, section, or UI block to the wedding site.
---

# Add Component

0. Read `docs/frontend/conventions.md` and `docs/frontend/design-system.md`.
   Put any wedding data in `frontend/src/content/wedding.ts`, not in the component.
1. Decide location:
   - Reusable UI → `frontend/src/components/<Name>/`
   - Page section (Hero, Schedule, RSVP, …) → `frontend/src/sections/<Name>/`
2. Create files:
   - `<Name>.tsx` – typed function component, named export + default export.
   - `<Name>.css` – styles using CSS variables from `src/index.css`.
3. Template:

   ```tsx
   import './Name.css';

   type NameProps = {
     // props here
   };

   export function Name({}: NameProps) {
     return <section id="name" className="name">…</section>;
   }

   export default Name;
   ```

4. Use semantic HTML, unique `id`s on interactive elements, mobile-first CSS.
5. Wire it into the parent (e.g. `App.tsx`).
6. Run `npm run build` in `frontend/` to verify.
