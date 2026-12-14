import { useRef } from 'react'
import { milestones } from '../../data/experience'
import { stats } from '../../data/stats'
import { useRail } from '../../hooks/useRail'
import { cn } from '../../lib/cn'
import { useSectionMotion } from '../../lib/motion'
import { RailNav } from '../ui/RailNav'
import { SectionIntro } from '../ui/SectionIntro'

export function About() {
  const ref = useRef<HTMLElement>(null)
  const rail = useRail<HTMLOListElement>()
  useSectionMotion(ref)

  return (
    <section ref={ref} id="about" className="border-t border-line section-y">
      <div className="frame">
        <SectionIntro label="About" title="The developer" accent="behind JUSA.">
          Through JUSA, I make the work clear: what your project needs, what I can provide, and how architecture,
          interface design, implementation, and deployment fit together. I explain the options and guide you along a
          practical path from idea to production.
        </SectionIntro>

        <ul data-reveal-group className="section-gap grid border-y border-line sm:grid-cols-3">
          {stats.map((stat, index) => (
            <li key={stat.value} data-reveal-item className={cn('py-8 sm:px-8', index > 0 ? 'border-line max-sm:border-t sm:border-l' : 'sm:pl-0')}>
              <strong className="display block text-[clamp(2rem,3vw,2.75rem)]">{stat.value}</strong>
              <span className="mt-2 block text-[15px] text-muted">{stat.label}</span>
            </li>
          ))}
        </ul>

        {/* Below lg: the record as swipeable cards. From lg: ruled rows. */}
        <ol ref={rail.ref} aria-label="Career" className="rail max-lg:mt-10 lg:mt-6">
          {milestones.map((item) => (
            <li
              key={item.title}
              data-reveal
              className="grid content-start gap-6 max-lg:rounded-[1.25rem] max-lg:border max-lg:border-line max-lg:bg-raised max-lg:p-6 lg:grid-cols-12 lg:gap-x-10 lg:border-b lg:border-line lg:py-10 lg:last:border-b-0"
            >
              <p className={cn('voice text-2xl lg:col-span-3', item.current ? 'text-accent' : 'text-faint')}>{item.when}</p>
              <div className="lg:col-span-5">
                <h3 className="display text-[clamp(1.75rem,2.6vw,2.5rem)]">{item.title}</h3>
                <p className="meta mt-3 text-faint">{item.org}</p>
                <p className="mt-5 max-w-lg leading-[1.7] text-muted">{item.body}</p>
              </div>
              <ul className="space-y-3 text-[15px] text-muted lg:col-span-4 lg:pt-3">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-faint" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <RailNav rail={rail} noun="milestone" />
      </div>
    </section>
  )
}
