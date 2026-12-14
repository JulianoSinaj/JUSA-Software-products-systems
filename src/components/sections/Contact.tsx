import { useRef } from 'react'
import { site } from '../../data/site'
import { useSectionMotion } from '../../lib/motion'
import { ContactForm } from './ContactForm'

const steps = [
  'I review your requirements within one business day.',
  'We discuss architecture, scope, and delivery priorities.',
  'You receive a clear technical path from build to production.',
]

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  useSectionMotion(ref)

  return (
    <section ref={ref} id="contact" className="section-y">
      <div className="frame">
        <p data-scramble className="meta text-accent">
          Start a project
        </p>
        <h2 data-split className="display mt-8 max-w-6xl text-[clamp(3.25rem,9vw,9.5rem)]">
          Start your project <span className="voice text-accent">this week.</span>
        </h2>

        <div className="section-gap grid gap-14 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-4">
            <p data-reveal className="max-w-sm text-lg leading-[1.65] text-muted">
              Tell me your project scope and timeline. I will review your requirements and arrange a call to discuss
              architecture, stack, and delivery.
            </p>
            <ol data-reveal-group className="mt-12 border-t border-line">
              {steps.map((step, index) => (
                <li key={step} data-reveal-item className="flex gap-5 border-b border-line py-5 text-[15px] text-muted">
                  <span className="meta pt-0.5 text-accent">{String(index + 1).padStart(2, '0')}</span>
                  {step}
                </li>
              ))}
            </ol>
            <p data-reveal className="meta mt-10 text-faint">
              Prefer a repository? <a href={site.links.github} target="_blank" rel="noreferrer" className="text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-accent">GitHub</a>
            </p>
          </div>

          <div data-reveal="0.1" className="border border-line bg-raised/60 p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
