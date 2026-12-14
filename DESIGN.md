# DESIGN.md — Juliano Sinaj / JUSA portfolio

Source of truth for concept, tokens and motion. Layout and copy come from the approved Superdesign
draft (`docs/redesign/`); this file records how it was raised to the agency bar in `CLAUDE.md`.

## 0. Brief

- **Concept: "Survey."** The page reads like a topographic survey of a developer's work. Systems are
  terrain, layers are contour lines, the site is plotted from Ancona outward. Mono labels are the survey
  annotations; the grotesk is the engineering; the serif italic is the human voice.
- **Audience:** founders and teams hiring a freelance full-stack engineer; recruiters checking depth.
- **Tone:** precise, calm, confident. No hype, no invented proof.
- **Signature moment:** the hero terrain. A field of 200k points draws itself in on load, tilts with
  scroll, and *rises under the cursor* — finer orange contours surface inside a lens, and a mono readout
  follows the pointer with coordinates around Ancona (43.6158° N, 13.5189° E) and a sampled elevation.
- **Stack:** Vite + React 19 + TypeScript + Tailwind v4 + GSAP 3.15 (ScrollTrigger, SplitText,
  CustomEase, ScrambleText) + Lenis + Radix Dialog. The blueprint's Next.js default is not used: this is
  a single static page already on Vite/Vercel, with no routes, images or server rendering for Next to
  improve. `next/font` → self-hosted Fontsource; `next/image` → no raster images on the page.

## 1. Tokens (`src/index.css`, `@theme`)

| Role | Token | Value | Contrast |
|------|-------|-------|----------|
| Dominant | `canvas` | `oklch(14.8% 0.003 145)` | — |
| Raised surface | `raised` | `oklch(19.7% 0.007 135)` | — |
| Text / light surface | `ink` | `oklch(93.3% 0.007 107)` | 16.9:1 on canvas |
| Work panel (warm) | `paper` | `oklch(91% 0.036 72)` | 15.0:1 canvas · 5.5:1 faint · 4.75:1 accent |
| Secondary text | `muted` | `oklch(70.8% 0.006 107)` | 7.6:1 on canvas |
| Labels | `faint` | `oklch(61.5% 0.009 107)` | 5.3:1 canvas, 4.9:1 raised |
| Labels on light | `faint-on-light` | `oklch(46% 0.02 65)` | 5.5:1 on paper |
| Accent | `accent` | `oklch(68.3% 0.21 38)` | 6.4:1 on canvas |
| Accent on light | `accent-on-light` | `oklch(51% 0.17 37)` | 4.75:1 on paper |
| Hairline | `line` | `oklch(93% 0.007 107 / 0.12)` | decorative |

Neutrals are tinted (warm olive), never pure black/white. One accent; it marks the brand mark,
section indices, the italic voice, focus, and errors (always with text).

**Type**

| Role | Face | Use |
|------|------|-----|
| Display + text | Mona Sans Variable (wght 200–900, wdth 75–125) | display at 500–560, `-0.055em`; body 400 |
| Voice | Newsreader Variable, italic | second half of every headline |
| Annotation | IBM Plex Mono 400/500 | labels, indices, readouts — 11px min, `0.14em`, uppercase |

Display sizes are fluid `clamp()`; headings use `text-wrap: balance`, body `pretty`.

**Space & shape:** frame max 90rem, gutters 20/32/48px. Section rhythm deliberately varies
(hero full-bleed → stack asymmetric two-column → projects contained-then-full-bleed light panel →
record with an oversized stat → scroll marquee → contact). Radii: none, except pills (buttons) and
the projects panel while it expands. Depth: static film grain, terrain parallax, the panel's
clip-path expansion.

## 2. Motion spec (`src/lib/motion.ts`)

**Tokens.** Eases: `jusa.out` = `cubic-bezier(.16,1,.3,1)` (entrances), `jusa.inOut` =
`cubic-bezier(.76,0,.24,1)` (panels, rules). Durations: press 0.15s, UI 0.3s, hover 0.5s, reveal 1s,
hero 1.3s. Staggers: chars 0.035s, lines 0.1s, items 0.08s. Reveals start at `top 85%`, once.
Scroll-linked beats use `scrub: 1` (smoothed, never `true`).

**Entrance (hero timeline, ~2.4s, nothing blocks input)**
| t | Beat |
|---|------|
| 0.1 | Terrain sweeps in from the lower left (2.6s, `jusa.out`) |
| 0.3 | Eyebrow + coordinates decode (ScrambleText) |
| 0.35 | "Engineering beyond" chars rise from masks, *expectation.* follows (split by words then chars, so lines only break between words) |
| 0.7 | Base rule draws left → right (`jusa.inOut`, 1.4s) |
| 1.0 | Intro copy, CTAs and footer labels fade up (0.08s stagger) |

Headline: `clamp(3.25rem, 10.5vw, 9.75rem)`, leading 0.92. The cap keeps "Engineering beyond" on one line
inside the 90rem frame. From `lg` the italic line is indented 1.92em so the dot of its "i" sits in the
word space above, not under a descender.

**Scroll beats**
- Hero content drifts down and fades as it leaves; terrain tilts (`scrub: 1`).
- Section labels decode; headlines reveal line by line from masks; hairlines draw.
- Work: the light panel opens from an inset rounded card to full bleed (`clip-path`, `scrub: 1`).
  Screenshots wipe open while the image settles from a slight zoom; the phone fades in and drifts
  with scroll. Code projects show a flow diagram instead.
- Process (accent band): the track line fills with scroll.
- About shows text stats, not numbers, so nothing counts up.
- Footer wordmark rises letter by letter; its trigger uses `clamp(top 92%)` because at the page end
  its top never reaches a fixed viewport line on short screens.
- Marquee rows move only with scroll, in opposite directions — no autoplay, nothing to pause.
- Header hides on scroll down, returns on scroll up (never while it holds focus); progress hairline.

**Hover / pointer (fine pointer only)**
- Cursor ring (difference blend) grows on controls; labelled targets swap to an accent pill
  ("Visit site", "View code"). Text fields hide it. Native cursor is kept.
- Buttons: magnetic pull (≤ 0.25 of offset) + label roll; press scales to 0.97.
- Project visuals are links with a cursor label; Services rows draw a rule and shift on hover.
- Terrain lens + survey readout in the hero.

**Swipe rails (below `lg`):** Work, Services, Process and the About record become rows of cards
(`rail` utility in `index.css`, state in `useRail`, controls in `RailNav`). Native scroll-snap, one
card per swipe (`scroll-snap-stop: always`), the next card peeks; a counter, progress line and
previous/next buttons sit underneath. Desktop layouts are untouched. Work cards open a full-screen
sheet (`ProjectSheet`, Radix Dialog): the sheet's clip-path grows out of the tapped card (0.75s,
`jusa.out`), content rises in; "Next project" moves through the work inside the sheet, and closing
collapses it into whichever card is current. Lenis stops while it is open.

**Menu (mobile):** Radix Dialog; panel opens with a clip-path wipe (0.7s), links rise in sequence;
closes faster (0.4s). Lenis stops while open.

**Reduced motion:** an inline script only adds `html.has-motion` when motion is allowed; without it
nothing is pre-hidden, no Lenis, no pointer effects, terrain fully drawn and still, marquee static.

**Performance:** only `transform`, `opacity`, `clip-path` (and `filter` never on large areas). The
terrain redraws only when its state changes and stops when off-screen.

## 3. Sourcing

- Radix Dialog for the menu (focus trap, Escape, focus return).
- No registry components (21st.dev, Aceternity, Magic UI): the UI is typographic and none fit the
  system without rewriting them; buttons, rows and fields are small and token-driven.
- Unavailable in this environment, so not used: Context7 (APIs were checked against the installed
  type definitions instead), AnimatedWebs MCP, Playwright MCP (Playwright scripts used for QA),
  frontendchecklist MCP.

## 4. Section order

Hero → Work (5 case studies + "Also built") → Services → Process → Marquee → Stack → About → FAQ →
Contact → Footer.

## 5. Visual QA (Playwright scripts, production build)

1440×900 and 390×844, plus reduced motion at both sizes. Checked: console errors and warnings, horizontal
overflow, every reveal fires, words never break inside, menu focus/Escape/return, menu navigation offset,
reduced-motion scroll-through (no Lenis, no transforms, all images load). Fixed during QA: mid-word
break in the mobile hero, headline wrapping at 1920px, i-dot/descender collision, coordinates and
outline button legibility over the terrain, footer wordmark never revealing on mobile.
