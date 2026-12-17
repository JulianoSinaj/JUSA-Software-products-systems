import { ClipboardList, Code2, Layers3, Rocket } from 'lucide-react'
import { useRef } from 'react'
import { useRail } from '../../hooks/useRail'
import { useLocale } from '../../i18n'
import { gsap, motionEnabled, useGSAP, useSectionMotion } from '../../lib/motion'
import { RailNav } from '../ui/RailNav'
import { SectionIntro } from '../ui/SectionIntro'

const stepIcons = [ClipboardList, Layers3, Code2, Rocket]

export function Process() {
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const rail = useRail<HTMLOListElement>()
  useSectionMotion(ref)

  // The track fills as the steps scroll through: progress you can see.
  useGSAP(
    () => {
      if (!motionEnabled()) return
      gsap.fromTo(
        '[data-track]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-steps]', start: 'top 80%', end: 'bottom 55%', scrub: 1 },
        },
      )
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="process" className="bg-accent pt-12 pb-16 text-canvas lg:pt-16 lg:pb-24">
      <div className="frame">
        <SectionIntro label={t.process.label} title={t.process.title} accent={t.process.accent} tone="accent" />

        <div data-steps className="relative section-gap">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-canvas/20 max-lg:hidden" />
          <div aria-hidden="true" data-track className="absolute inset-x-0 top-0 h-0.5 origin-left bg-canvas max-lg:hidden" />
          {/* Below lg: one step per card, swiped in order. From lg: four columns on a track. */}
          <ol ref={rail.ref} data-reveal-group aria-label={t.process.list} className="rail lg:grid lg:grid-cols-4 lg:gap-x-10">
            {t.process.steps.map((step, index) => {
              const StepIcon = stepIcons[index]
              return (
                <li
                  key={step.title}
                  data-reveal-item
                  className="max-lg:rounded-[1.25rem] max-lg:border max-lg:border-canvas/25 max-lg:p-6 lg:pt-10"
                >
                  <p aria-hidden="true" className="meta mb-8 lg:hidden">
                    {t.process.step} {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="display flex items-center justify-between gap-3 text-3xl">
                    {step.title}
                    <StepIcon className="size-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </h3>
                  <p className="mt-4 max-w-xs leading-[1.65]">{step.body}</p>
                </li>
              )
            })}
          </ol>
          <RailNav rail={rail} noun="step" tone="accent" />
        </div>
      </div>
    </section>
  )
}
