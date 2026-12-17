import { useRef } from 'react'
import { useLocale } from '../../i18n'
import { cn } from '../../lib/cn'
import { useSectionMotion } from '../../lib/motion'
import { SectionIntro } from '../ui/SectionIntro'

export function About() {
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  useSectionMotion(ref)

  return (
    <section ref={ref} id="about" className="section-y">
      <div className="frame">
        <SectionIntro label={t.about.label} title={t.about.title} accent={t.about.accent}>
          {t.about.lead}
        </SectionIntro>

        <ol aria-label={t.about.career} className="section-gap border-t border-line">
          {t.about.milestones.map((item) => (
            <li
              key={item.title}
              data-reveal
              className="grid gap-3 border-b border-line py-7 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-baseline lg:gap-x-10 lg:py-8"
            >
              <p className={cn('voice text-xl lg:col-span-3', item.current ? 'text-accent' : 'text-faint')}>{item.when}</p>
              <div className="lg:col-span-5">
                <h3 className="display text-row">{item.title}</h3>
                <p className="meta mt-3 text-faint">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-accent"
                    >
                      {item.org}
                      <span className="sr-only"> {t.common.newTab}</span>
                    </a>
                  ) : (
                    item.org
                  )}
                </p>
              </div>
              <p className="leading-[1.65] text-muted lg:col-span-4">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
