import { useRef } from 'react'
import { stack } from '../../data/stack'
import { useLocale } from '../../i18n'
import { useSectionMotion } from '../../lib/motion'
import { SectionIntro } from '../ui/SectionIntro'

export function Stack() {
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  useSectionMotion(ref)

  return (
    <section ref={ref} id="stack" className="pt-16 pb-12 lg:pt-24 lg:pb-16">
      <div className="frame">
        <SectionIntro label={t.stack.label} title={t.stack.title} accent={t.stack.accent} />

        <dl data-reveal-group className="section-gap">
          {stack.map((group) => (
            <div
              key={group.id}
              data-reveal-item
              className="group grid gap-6 border-b border-line py-8 last:border-b-0 lg:grid-cols-12 lg:items-baseline lg:gap-x-10"
            >
              <dt className="display text-[clamp(2rem,3.2vw,3rem)] lg:col-span-4">
                {t.stack.groups[group.id]}
              </dt>
              <dd className="max-lg:min-w-0 lg:col-span-8">
                <ul className="chip-rail flex gap-2.5 lg:flex-wrap">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line px-4 py-2 text-[15px] transition-[border-color,color] duration-300 hover:border-accent hover:text-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
