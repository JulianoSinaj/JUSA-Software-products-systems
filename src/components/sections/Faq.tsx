import { Plus } from 'lucide-react'
import { useRef } from 'react'
import { useLocale } from '../../i18n'
import { useSectionMotion } from '../../lib/motion'

export function Faq() {
  const { t } = useLocale()
  const ref = useRef<HTMLElement>(null)
  useSectionMotion(ref)

  return (
    <section ref={ref} id="faq" className="border-t border-line section-y">
      <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <p data-scramble className="meta text-accent">
            {t.faq.label}
          </p>
          <h2 data-split className="display mt-8 text-[clamp(2.75rem,5.4vw,5.5rem)]">
            {t.faq.title} <span className="voice text-accent">{t.faq.accent}</span>
          </h2>
        </div>
        <div data-reveal-group className="border-t border-line lg:col-span-7 lg:col-start-6">
          {t.faq.items.map((item) => (
            <details key={item.q} name="faq" data-reveal-item className="group border-b border-line">
              <summary className="flex min-h-11 list-none items-center justify-between gap-6 py-7 text-xl transition-colors duration-300 hover:text-accent sm:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line transition-[background-color,border-color,color] duration-300 group-open:border-accent group-open:bg-accent group-open:text-canvas">
                  <Plus className="size-4 transition-[rotate] duration-500 ease-out-soft group-open:rotate-45" aria-hidden="true" />
                </span>
              </summary>
              <p className="faq-answer max-w-2xl pb-8 text-[17px] leading-[1.7] text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
