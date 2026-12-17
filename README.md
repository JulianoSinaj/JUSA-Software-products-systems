# JUSA — Juliano Sinaj, Full-Stack Developer

Single-page portfolio for Juliano Sinaj (JUSA), built with **React 19 + Vite 8 + TypeScript + Tailwind CSS v4**
with GSAP (ScrollTrigger, SplitText, ScrambleText), Lenis smooth scrolling, Radix Dialog and Lucide icons.
The design system and motion spec live in [`DESIGN.md`](DESIGN.md); the original layout comes from the Superdesign draft in [`docs/redesign`](docs/redesign/PLAN.md).

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

Requires Node 20.19+ (or 22.12+).

## Before going live

Two values in [`src/data/site.ts`](src/data/site.ts) are intentionally empty. Until they are set,
the matching links are not rendered and the contact form reports that it could not send.

| Setting | Where | Effect |
| --- | --- | --- |
| `site.email` | `src/data/site.ts` | Shows the email channel; the form opens the visitor's mail client addressed to it |
| `site.links.linkedin` | `src/data/site.ts` | Shows the LinkedIn links in Contact and the footer |
| `VITE_CONTACT_ENDPOINT` | `.env` (see `.env.example`) | Optional. The form POSTs JSON to this URL (Formspree, Getform, your own API) instead of using the mail client |

## Structure

```
index.html                     Document shell, meta and Open Graph tags
src/
  App.tsx                      Page composition (header → sections → footer)
  index.css                    Tailwind import, design tokens (@theme), shared utilities
  i18n/                        All copy: en.ts (default), sq.ts, it.ts, and the
                               language provider (index.tsx)
  data/                        Language-neutral facts: site, projects, services, stack
  lib/
    cn.ts                      Class-name joiner
    motion.ts                  GSAP plugins, named eases, durations, data-attribute reveals
    contact.ts                 Form validation rules and delivery (endpoint → mailto)
  components/
    layout/                    Header (with mobile menu), Footer
    sections/                  Hero, Projects, Services, Process, Stack, About, Faq, Contact
    sections/Marquee.tsx       Scroll-driven type band
    motion/                    Terrain (WebGL hero field), SmoothScroll (Lenis), Cursor
    ui/                        Button (magnetic), LanguageSelect, Mark, RailNav, SectionIntro
  hooks/useActiveSection.ts    Highlights the current section in the header
public/work/                   Project screenshots (desktop and phone)
```

## Design tokens

Tailwind v4 is configured in CSS, so there is no `tailwind.config.js`. The theme lives in the `@theme` block of
[`src/index.css`](src/index.css). The `-on-light` colours are for the light Projects section.

Type: **Mona Sans** for headlines and body, **Newsreader** italic for headline accents, **IBM Plex Mono** for
labels. All fonts are self-hosted via Fontsource.

Motion respects `prefers-reduced-motion`: reveals and smooth scrolling are off, and the terrain stays still.

Reveals are driven by data attributes handled in `useSectionMotion`: `data-split` (headline lines),
`data-scramble` (mono labels), `data-reveal`, `data-reveal-group` / `data-reveal-item`, `data-rule`.
Content is only pre-hidden when `html.has-motion` is set, so it stays visible without JavaScript.

## Editing content

- **Change a text:** edit the same key in `src/i18n/en.ts`, `sq.ts` and `it.ts`. The build fails if a language misses a key.
- **Add a project:** add its id and an entry to `src/data/projects.ts`, then its copy under `projects` in each language. Add screenshots to `public/work/` and set `shot`, or describe the system with `flow` in the copy.
- **Change the nav:** edit `navIds` in `src/data/site.ts` and the labels under `nav` in each language; each id must match a section `id`.

## Languages

English is the default, whatever the browser's language. The picker in the header switches to Albanian or
Italian and remembers the choice (`localStorage`, `jusa.locale`). All three share one URL, so search engines
index the English version.

## Deployment

The build output is a static bundle in `dist/`. On Vercel, import the repository and keep the
detected Vite defaults (build `npm run build`, output `dist`). Add `VITE_CONTACT_ENDPOINT` in the
project's environment variables if you use a form endpoint.
