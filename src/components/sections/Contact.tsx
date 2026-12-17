import { useRef } from 'react'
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
      <h2 data-split className="display mt-6 max-w-6xl text-contact">
        {t.contact.title} <span className="voice text-accent">{t.contact.accent}</span>
      </h2>
    </div>
  )
}

function ContactLead() {
  const { t } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  useSectionMotion(ref)

  return (
    <div ref={ref} className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
      <p data-reveal className="max-w-sm leading-[1.65] text-muted sm:text-lg">
        {t.contact.lead}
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
        <div className="section-gap grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <ContactLead key={locale} />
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
