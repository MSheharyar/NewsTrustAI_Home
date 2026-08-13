# NewsTrust AI — landing site

Static marketing/explainer site for the FYP evaluation. Vite + React + TypeScript
+ Tailwind, with shadcn/ui-style primitives.

```powershell
npm install
npm run dev        # http://localhost:5173
```

For the demo, prefer the production build — it is faster and is what was audited:

```powershell
npm run build
npm run preview    # http://localhost:4173
```

## Design

The palette and typography come from the `ui-ux-pro-max` skill
(`.claude/skills/`), which recommended its **Trust & Authority** style for a
fact-checking product, reconciled with the mobile app's own brand colours
(`#1565C0` primary, `#283593` indigo, and the four verdict colours) so the site
and the demo read as one product.

Two of that skill's rules shaped the components directly:

- **No colour-only indicators** — every verdict carries an icon and a text
  label as well as a colour (`src/components/ui/verdict-badge.tsx`).
- **No complex shadows** — elevation is a hairline border plus one soft shadow.

## Constraints this site is built to

- **Works offline.** Fonts are self-hosted via `@fontsource`; there are no
  external requests at all, so it renders identically with the Wi-Fi off.
- **Content can never stay invisible.** `Reveal` in
  `src/components/ui/section.tsx` deliberately avoids framer-motion's
  `whileInView`: it uses its own IntersectionObserver with a 4-second timeout
  fallback, so a section cannot end up stuck at `opacity: 0` on unfamiliar
  hardware.
- **Respects `prefers-reduced-motion`** and ships light + dark themes with a
  manual toggle.

## Facts and figures

Every claim on the page comes from `src/data/project.ts`. Numbers there were
measured against the running backend, not copied from documentation — see the
comments in that file, and `docs/LOCAL-DEMO-SETUP.md` for the caveats worth
knowing before an examiner asks.

## Verification

```powershell
node scripts/audit.mjs      # needs `npm run preview` running in another terminal
```

Drives the installed Chrome over CDP and checks, at 375/768/1024/1440 px in both
themes: no horizontal overflow, no console errors, no failed requests, every
image has `alt`, exactly one `h1`. Screenshots land in `audit/`.
