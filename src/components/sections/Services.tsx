import { useRef } from 'react'
import { solutions } from '../../data/solutions'
import { useRail } from '../../hooks/useRail'
import { useSectionMotion } from '../../lib/motion'
import { RailNav } from '../ui/RailNav'
import { SectionIntro } from '../ui/SectionIntro'

export function Services() {
  const ref = useRef<HTMLElement>(null)
  const rail = useRail<HTMLUListElement>()
  useSectionMotion(ref)

  return (
    <section ref={ref} id="services" className="py-16 lg:py-20">
      <div className="frame">
        <SectionIntro label="Services" title="What I can build" accent="for you.">
          One developer across the whole product, so the database, the API and the screen are designed to fit each
          other.
        </SectionIntro>

        <div data-rule className="mt-16 h-px bg-line max-lg:hidden" />
        {/* Below lg: a rail of cards. From lg: ruled rows. */}
        <ul ref={rail.ref} data-reveal-group aria-label="Services" className="rail max-lg:section-gap">
          {solutions.map((solution, index) => (
            <li
              key={solution.title}
              data-reveal-item
              className="group relative grid content-start gap-4 max-lg:rounded-[1.25rem] max-lg:border max-lg:border-line max-lg:bg-raised max-lg:p-6 lg:grid-cols-12 lg:gap-x-10 lg:border-b lg:border-line lg:py-4"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-[scale] duration-700 ease-out-soft group-hover:scale-x-100 max-lg:hidden"
              />
              <p aria-hidden="true" className="meta text-accent lg:hidden">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="display text-[clamp(1.75rem,2.8vw,2.75rem)] transition-[translate] duration-700 ease-out-soft group-hover:translate-x-2 max-lg:mt-4 lg:col-span-5">
                {solution.title}
              </h3>
              <div className="lg:col-span-4 lg:pt-2">
                <p className="text-[15px] leading-[1.7] text-muted">{solution.summary}</p>
                <p className="meta mt-5 text-faint">{solution.stack.join(' · ')}</p>
              </div>
              <ul className="space-y-3 text-[15px] lg:col-span-3 lg:pt-2">
                {solution.capabilities.map((capability) => (
                  <li key={capability} className="flex gap-3 leading-6">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                    {capability}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <RailNav rail={rail} noun="service" />
      </div>
    </section>
  )
}
