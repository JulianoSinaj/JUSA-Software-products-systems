import { ArrowDownRight } from 'lucide-react'
import { useRef } from 'react'
import { useLocale } from '../../i18n'
import { SplitText, duration, ease, gsap, motionEnabled, padMasks, scramble, stagger, useGSAP } from '../../lib/motion'
import { Terrain } from '../motion/Terrain'
import { ButtonLink } from '../ui/Button'

/** Everything the timeline touches. Keyed by language, so it is rebuilt on a switch. */
function HeroContent() {
  const { t } = useLocale()
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = ref.current
      if (!root || !motionEnabled()) return
      const q = gsap.utils.selector(root)
      const title = SplitText.create(q('[data-title]'), { type: 'words,chars', mask: 'chars' })
      padMasks(title.masks)
      const [label, coords] = q('[data-hero-label]')

      gsap
        .timeline({ defaults: { ease: ease.out }, delay: 0.15 })
        .set(q('[data-hero-in]'), { autoAlpha: 1 })
        .add(scramble(label), 0.15)
        .add(scramble(coords), 0.3)
        .from(title.chars, { yPercent: 120, duration: duration.hero, stagger: stagger.chars * 0.8 }, 0.35)
        .from(q('[data-hero-rule]'), { scaleX: 0, transformOrigin: '0% 50%', duration: 1.4, ease: ease.inOut }, 0.7)
        .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 24, duration: duration.reveal, stagger: stagger.items }, 1)

      // Leaving: the content drifts down and dims while the terrain tilts.
      gsap.to(root, {
        yPercent: 16,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.closest('section'), start: 'top top', end: 'bottom top', scrub: 1 },
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className="frame flex min-h-[100svh] flex-col pt-28 pb-8 sm:pt-32">
      <div className="meta flex flex-wrap items-start justify-between gap-x-8 gap-y-2">
        <p data-hero-in className="flex items-center gap-3 text-accent">
          <span aria-hidden="true" className="h-px w-6 bg-accent" />
          <span data-hero-label>{t.hero.role}</span>
        </p>
        <p data-hero-in data-hero-label className="text-muted max-sm:hidden">
          43.6158° N — 13.5189° E
        </p>
      </div>

      <div className="my-auto py-16">
        <h1 data-hero-in className="display text-[clamp(3.25rem,10.5vw,9.75rem)] leading-[0.92] tracking-[-0.06em]">
          <span data-title className="block">
            {t.hero.title}
          </span>
          <span data-title className="voice block text-accent lg:pl-[1.92em]">
            {t.hero.accent}
          </span>
        </h1>

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
          <p data-hero-fade data-hero-in className="max-w-md text-lg leading-[1.6] text-muted md:col-span-6 lg:col-span-5 lg:col-start-2 lg:text-xl">
            {t.hero.intro}
          </p>
          <div data-hero-fade data-hero-in className="flex flex-wrap gap-3 md:col-span-6 md:justify-self-end lg:col-span-5 lg:col-start-8">
            <ButtonLink href="#work" variant="accent" className="min-h-14 px-7">
              {t.hero.seeWork}
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="outline" className="min-h-14 px-7">
              {t.common.startProject}
            </ButtonLink>
          </div>
        </div>
      </div>

      <div>
        <div data-hero-rule className="h-px bg-line" />
        <div data-hero-fade data-hero-in className="meta flex items-center justify-between gap-6 pt-5 text-faint">
          <a href="#work" className="inline-flex min-h-11 items-center gap-4 transition-colors hover:text-ink">
            {t.hero.approach}
          </a>
          <span className="max-sm:hidden">{t.hero.scope}</span>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const { locale } = useLocale()
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <Terrain className="absolute inset-0 -z-10 size-full max-md:opacity-70" />
      <div className="terrain-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-canvas via-canvas/70 to-transparent max-md:via-canvas/80" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-canvas to-transparent" />

      <HeroContent key={locale} />
    </section>
  )
}
