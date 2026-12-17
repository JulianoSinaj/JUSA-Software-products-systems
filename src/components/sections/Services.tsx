import { useRef } from 'react'
import { solutions } from '../../data/solutions'
import { useRail } from '../../hooks/useRail'
import { useLocale } from '../../i18n'
import { useSectionMotion } from '../../lib/motion'
import { RailNav } from '../ui/RailNav'
import { SectionIntro } from '../ui/SectionIntro'

export function Services() {
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const rail = useRail<HTMLUListElement>()
  useSectionMotion(ref)

  return (
    <section ref={ref} id="services" className="py-16 lg:py-20">
      <div className="frame">
        <SectionIntro label={t.services.label} title={t.services.title} accent={t.services.accent}>
          {t.services.lead}
        </SectionIntro>

        <div data-rule className="mt-16 h-px bg-line max-lg:hidden" />
        {/* Below lg: a rail of cards. From lg: ruled rows. */}
        <ul ref={rail.ref} data-reveal-group aria-label={t.services.label} className="rail max-lg:section-gap">
          {solutions.map(({ id, stack }) => (
            <li
              key={id}
              data-reveal-item
              className="group relative grid content-start gap-4 max-lg:rounded-[1.25rem] max-lg:border max-lg:border-line max-lg:bg-raised max-lg:p-6 lg:grid-cols-12 lg:gap-x-10 lg:items-baseline lg:border-b lg:border-line lg:py-8 lg:last:border-b-0 lg:last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 group-last:hidden bg-accent transition-[scale] duration-700 ease-out-soft group-hover:scale-x-100 max-lg:hidden"
              />
              <h3 className="display text-row transition-[translate] duration-700 ease-out-soft group-hover:translate-x-2 lg:col-span-5">
                {t.solutions[id].title}
              </h3>
              <p className="leading-[1.65] text-muted lg:col-span-4">{t.solutions[id].summary}</p>
              <p className="meta text-faint lg:col-span-3">{stack.join(' · ')}</p>
            </li>
          ))}
        </ul>
        <RailNav rail={rail} noun="service" />
      </div>
    </section>
  )
}
