# Redesign plan: "Juliano Sinaj — Full-Stack Developer Portfolio"

- Design: Superdesign draft `a18916a4-dd47-4e14-84df-7dfc07f381bc`, version v2 (project `b952e92e-e085-438e-9859-acd7131cd1ee`)
- Reference HTML: [draft-a18916a4-v2.html](draft-a18916a4-v2.html)
- Basis: reading the HTML and the current code, plus link checks on 2026-12-14.
- Status: implemented on branch `redesign/portfolio-v2`. The form includes the message field as optional; only three backed-up stats are shown.
- Fonts: the draft declares Inter Tight, Newsreader and IBM Plex Mono, but its class syntax never applies them, so its preview renders in the system font. The implementation uses the declared fonts.

## Approach

Port the draft's look and layout into the existing React 19 + Vite + Tailwind v4 app. Do not copy the HTML: it loads Tailwind, icons and fonts from CDNs, fakes form submission and contains several errors (see "Fix while porting"). Content stays in `src/data/`.

## Decide before starting

The plan assumes the recommendation in each row.

| # | Question | Draft | Current site | Recommendation |
|---|----------|-------|--------------|----------------|
| 1 | Brand | "Juliano Sinaj" only | "JUSA" studio, founded by Juliano Sinaj | Follow the draft; mention JUSA once in the footer |
| 2 | Services and Background sections | Removed | Present | Follow the draft; keep their data files until launch |
| 3 | Projects | Maria Maria, Taccalite, School Library, IoT Dashboard | KROX, Maria Maria, Vehicle App, School Library | Use the draft's four, after confirming Taccalite may be shown publicly |
| 4 | Stack switches | Three switches that look like project filters but filter nothing: all four rows show while any switch is on | — | Show the stack as a plain list |
| 5 | Stats | "4+", "360°", "5+ years", "3,000+ lines" under "since 2020" | No such claims | Keep only claims you can back up; drop "3,000+ lines" |

## Design tokens (`src/index.css`)

| Token | Value | Note |
|-------|-------|------|
| `canvas` | `#0A0B0A` | |
| `ink` | `#E9E9E4` | Also the background of the light Projects section |
| `accent` | `#FF5B1F` | Dark backgrounds only |
| `accent-on-light` | `#B83A0A` | Added: the draft's orange on light is 2.55:1, this is 4.73:1 |
| `muted` | `rgb(233 233 228 / .68)` | |
| `faint` | `#85857F` | Draft `#6B6B66` is 3.68:1 on dark; this is 5.31:1 |
| `faint-on-light` | `#5C5C57` | Draft is 4.40:1 on light; this is 5.52:1 |
| `line` | `rgb(255 255 255 / .10)` | |
| Easing | `cubic-bezier(.16,1,.3,1)` | |

- Fonts: replace Inter, Instrument Serif and Geist Mono with `@fontsource-variable/inter-tight` (display and body), `@fontsource-variable/newsreader` (italic accents) and `@fontsource/ibm-plex-mono` (labels, 400/500).
- Layout: `frame` becomes max-width 1440px with 20 / 32 / 48px gutters. Header height 80px. Section padding 80 / 112 / 144px.
- Labels: the draft uses 8–10px mono. Use 11px minimum.

## Page structure

| Draft section | Component | Change |
|---------------|-----------|--------|
| Header | `layout/Header.tsx` | Solid bar, ring-and-dot mark, "Stack" and "Projects" links, "Start a project" pill. Keep the current mobile menu: the draft has none. |
| Hero `#home` | `sections/Hero.tsx` | Rewrite: eyebrow, large name with italic "Sinaj.", intro, one button, footer rule. Terrain canvas, grid and gradient behind. |
| `01` `#stack` | `sections/Stack.tsx` (replaces `Expertise.tsx`) | Heading on the left, three stack groups on the right. |
| `02` `#projects` | `sections/Projects.tsx` | Light section with a table. Stack rows on mobile instead of the draft's 760px horizontal scroll. |
| `03` `#track-record` | `sections/TrackRecord.tsx` (new) | Heading and stat grid. |
| `04` `#contact` | `sections/Contact.tsx`, `ContactForm.tsx` | Three-step list on the left, bordered form on the right. |
| Footer | `layout/Footer.tsx` | Simple three columns and a bottom rule. |

The draft's ids `layers`, `region`, `field` and `demo` come from another template. Use the ids above.

## Fix while porting

**Content and links**
- IoT Dashboard link returns 404: `lot-UNICAM-Dashboard` must be `Iot-UNICAM-Dashboard`. GitHub lists that repo as JavaScript, so check the "C++" category.
- School Library link returns 404: use `School-Library-Teacher-Student`, as `src/data/projects.ts` already does.
- The stack omits FastAPI and React Native, which the current site features. Add both under Frameworks.
- The canonical and `og:url` tags point to your GitHub profile. Use the site's own URL (the repo lists `https://jusa-delta.vercel.app`; confirm).
- Confirm you can keep the promises "Start your project this week" and "within one business day".

**Contact form**
- The draft has no email field, yet promises a reply by email. Add a required email.
- The draft fakes sending with a timer. Keep `deliverContact`, validation, the honeypot and the error state from the current code.
- Fields: name, email, company (optional), project type (the draft's five options), timeline (new, optional), message (now optional).
- Update `ContactValues`, `topics`, `validateContact` and the mail body in `src/lib/contact.ts`.

**Terrain background** (port to `motion/Terrain.tsx`)
- The shader never uses `time`, so the picture only changes on scroll. Draw on scroll and resize instead of redrawing 200,000 points every frame.
- This also removes the draft's bug where returning to the tab can start a second animation loop.
- With reduced motion, draw once and redraw on resize. Without WebGL, show the CSS grid alone.
- Pause when the hero is off screen and release GL resources on unmount.

## Steps

Work on a branch; each step should end with `npm run build` passing.

1. **Foundation:** swap fonts, replace tokens and utilities, update `frame`.
2. **Data:** reshape `site.ts` (brand, nav), `projects.ts` (`name`, `type`, `category`, `tech`, `href?`, `status`) and `expertise.ts`; add `stats.ts`.
3. **Shell:** header, footer, buttons as plain pills.
4. **Sections:** Hero, Stack, Projects, Track record, then Contact.
5. **Terrain and reveals:** add `Terrain.tsx`; make `Reveal` a small IntersectionObserver + CSS fade.
6. **Cleanup:** remove `Intro`, `Ambient`, `TiltCard`, `Magnetic`, `WordReveal`, `SmoothScroll`, `ProjectArt`, `Solutions`, `Experience` and unused hooks, data and primitives. Uninstall `framer-motion`, `lenis` and old fonts once nothing imports them.
7. **Meta:** update `index.html` (title, description, Open Graph, Twitter, theme color, canonical), `public/favicon.svg` and `README.md`.

## Done when

- `npm run build` passes.
- The page matches the draft at 375, 768 and 1440px, apart from the changes listed above.
- Keyboard use works: skip link, mobile menu, visible focus, form errors focus the first invalid field.
- Reduced motion shows all content with no movement.
- Every external link returns 200.
- A test inquiry actually arrives.

## Needed before launch

- `site.email` or `VITE_CONTACT_ENDPOINT` must be set in the deployment, or the form cannot send. `site.email` is empty in the code today.
- Separate from this redesign: the current code links KROX to `https://krox-design.vercel.app`, which returns 404.
