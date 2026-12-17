import { useRef } from 'react'
import { site } from '../../data/site'
import { useLocale } from '../../i18n'
import { useSectionMotion } from '../../lib/motion'
import { ContactForm } from './ContactForm'

function ContactTitle() {
  const { t } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  useSectionMotion(ref)

  return (
    <div ref={ref}>
      <p data-scramble className="meta text-accent">
        {t.contact.label}
      </p>
      <h2 data-split className="display mt-8 max-w-6xl text-[clamp(3.25rem,9vw,9.5rem)]">
        {t.contact.title} <span className="voice text-accent">{t.contact.accent}</span>
      </h2>
    </div>
  )
}

function ContactSteps() {
  const { t } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  useSectionMotion(ref)

  return (
    <div ref={ref} className="lg:col-span-4">
      <p data-reveal className="max-w-sm text-lg leading-[1.65] text-muted">
        {t.contact.lead}
      </p>
      <ol data-reveal-group className="mt-12 border-t border-line">
        {t.contact.steps.map((step, index) => (
          <li key={step} data-reveal-item className="flex gap-5 border-b border-line py-5 text-[15px] text-muted">
            <span className="meta pt-0.5 text-accent">{String(index + 1).padStart(2, '0')}</span>
            {step}
          </li>
        ))}
      </ol>
      <p data-reveal className="meta mt-10 text-faint">
        {t.contact.preferRepository}{' '}
        <a
          href={site.links.github}
          target="_blank"
          rel="noreferrer"
          className="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
        >
          GitHub
        </a>
      </p>
    </div>
  )
}

/** The copy is rebuilt on a language switch; the form is not, so nothing typed is lost. */
export function Contact() {
  const { locale } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  useSectionMotion(ref)

  return (
    <section id="contact" className="section-y">
      <div className="frame">
        <ContactTitle key={locale} />
        <div className="section-gap grid gap-14 lg:grid-cols-12 lg:gap-x-10">
          <ContactSteps key={locale} />
          <div ref={ref} className="lg:col-span-7 lg:col-start-6">
            <div data-reveal="0.1" className="h-full border border-line bg-raised/60 p-6 sm:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
