import { ArrowRight, ChevronDown, LoaderCircle } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent, type ReactNode } from 'react'
import { site } from '../../data/site'
import {
  deliverContact,
  emptyContact,
  topics,
  validateContact,
  type ContactField,
  type ContactValues,
  type DeliveryResult,
} from '../../lib/contact'
import { cn } from '../../lib/cn'
import { ease, gsap, motionEnabled, useGSAP } from '../../lib/motion'
import { Button } from '../ui/Button'

type Status = { state: 'idle' } | { state: 'submitting' } | { state: 'sent'; result: DeliveryResult } | { state: 'failed' }

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

const fieldOrder: ContactField[] = ['name', 'email', 'company', 'topic', 'timeline', 'message']

const controlClass =
  'mt-2 min-h-12 w-full rounded-none border-b bg-transparent py-2 text-lg text-ink outline-none ' +
  'transition-colors duration-300 placeholder:text-faint/80 hover:border-ink/40 focus-visible:outline-none'

function Field({
  id,
  label,
  error,
  wide,
  required,
  children,
}: {
  id: string
  label: string
  error?: string
  wide?: boolean
  required?: boolean
  children: ReactNode
}) {
  return (
    <div className={cn('field', wide && 'sm:col-span-2')}>
      <label htmlFor={id} className="meta flex justify-between text-faint">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="text-muted">
              *
            </span>
            <span className="sr-only">Required</span>
          </>
        )}
      </label>
      <div className="relative">
        {children}
        <span aria-hidden="true" className="field-line" />
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-accent">
          {error}
        </p>
      )}
    </div>
  )
}

/** The confirmation mark draws itself in with a clip-path wipe. */
function SentMark() {
  const ref = useRef<SVGSVGElement>(null)
  useGSAP(
    () => {
      if (!motionEnabled()) return
      gsap
        .timeline({ defaults: { ease: ease.out } })
        .from(ref.current, { scale: 0.6, autoAlpha: 0, duration: 0.6 })
        .from('[data-check]', { clipPath: 'inset(0 100% 0 0)', duration: 0.7 }, 0.25)
    },
    { scope: ref },
  )
  return (
    <svg ref={ref} viewBox="0 0 64 64" className="size-16" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent" />
      <path data-check d="M20 33 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
    </svg>
  )
}

export function ContactForm() {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const consentRef = useRef<HTMLInputElement>(null)
  const [values, setValues] = useState<ContactValues>(emptyContact)
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({})
  const [honeypot, setHoneypot] = useState('')
  const [consentAccepted, setConsentAccepted] = useState(false)
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  const errors = validateContact(values)
  const shown = (field: ContactField) => (touched[field] ? errors[field] : undefined)
  const id = (field: ContactField) => `${uid}-${field}`

  // The form is replaced on success, so move focus to the confirmation.
  useEffect(() => {
    if (status.state === 'sent') successRef.current?.focus()
  }, [status.state])

  /** Everything a control needs, keyed by its field name. */
  const control = (field: ContactField) => ({
    id: id(field),
    name: field,
    value: values[field],
    onChange: (event: ChangeEvent<Control>) => {
      const { value } = event.target
      setValues((current) => ({ ...current, [field]: value }))
      if (status.state === 'failed') setStatus({ state: 'idle' })
    },
    onBlur: (_event: FocusEvent<Control>) => setTouched((current) => ({ ...current, [field]: true })),
    className: cn(controlClass, shown(field) ? 'border-accent' : 'border-white/20'),
    'aria-invalid': shown(field) ? (true as const) : undefined,
    'aria-describedby': shown(field) ? `${id(field)}-error` : undefined,
  })

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!consentAccepted) {
      consentRef.current?.focus()
      return
    }

    setTouched(Object.fromEntries(fieldOrder.map((field) => [field, true])))

    const firstInvalid = fieldOrder.find((field) => errors[field])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    // Bots fill every input; a filled honeypot is accepted and dropped.
    if (honeypot) {
      setStatus({ state: 'sent', result: { via: 'endpoint' } })
      return
    }

    setStatus({ state: 'submitting' })
    try {
      setStatus({ state: 'sent', result: await deliverContact(values) })
    } catch {
      setStatus({ state: 'failed' })
    }
  }

  const reset = () => {
    setValues(emptyContact)
    setTouched({})
    setConsentAccepted(false)
    setStatus({ state: 'idle' })
  }

  if (status.state === 'sent') {
    const mail = status.result.via === 'mail-client'
    return (
      <div role="status" className="flex min-h-[32rem] flex-col items-center justify-center text-center">
        <SentMark />
        <h3 ref={successRef} tabIndex={-1} className="display mt-8 text-5xl">
          {mail ? 'Ready to send.' : 'Request received.'}
        </h3>
        <p className="mx-auto mt-5 max-w-md leading-7 text-muted">
          {mail
            ? 'Your mail app has opened with your request filled in. Send it from there to complete it.'
            : 'Thank you. I will review your details and email you within one business day to discuss your project.'}
        </p>
        <button type="button" onClick={reset} className="meta mt-10 min-h-11 text-faint underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-accent">
          Send another request
        </button>
      </div>
    )
  }

  const submitting = status.state === 'submitting'

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
      <Field id={id('name')} label="Full name" error={shown('name')} required>
        <input {...control('name')} type="text" autoComplete="name" required />
      </Field>
      <Field id={id('email')} label="Email" error={shown('email')} required>
        <input {...control('email')} type="email" autoComplete="email" required />
      </Field>
      <Field id={id('company')} label="Company (optional)" wide>
        <input {...control('company')} type="text" autoComplete="organization" />
      </Field>
      <Field id={id('topic')} label="What type of project?" wide>
        <select {...control('topic')} className={cn(control('topic').className, 'appearance-none pr-8')}>
          {topics.map((topic) => (
            <option key={topic} value={topic} className="bg-canvas">
              {topic}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-0 bottom-4 size-4 text-faint" aria-hidden="true" />
      </Field>
      <Field id={id('timeline')} label="Project timeline (optional)" wide>
        <input {...control('timeline')} type="text" placeholder="e.g. 8–12 weeks" />
      </Field>
      <Field id={id('message')} label="Project details (optional)" error={shown('message')} wide>
        <textarea {...control('message')} rows={3} className={cn(control('message').className, 'resize-y leading-relaxed')} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, visible to bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
        </label>
      </div>

      {status.state === 'failed' && (
        <p role="alert" className="border-l-2 border-accent bg-accent/10 px-4 py-3 text-sm leading-relaxed sm:col-span-2">
          Your request could not be sent. It is still in the form: try again, or reach out on{' '}
          <a href={site.links.github} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            GitHub
          </a>
          .
        </p>
      )}

      <label htmlFor={`${uid}-consent`} className="flex items-start gap-3 text-sm leading-6 text-muted sm:col-span-2">
        <input
          ref={consentRef}
          id={`${uid}-consent`}
          name="consent"
          type="checkbox"
          required
          checked={consentAccepted}
          onChange={(event) => {
            setConsentAccepted(event.target.checked)
            if (status.state === 'failed') setStatus({ state: 'idle' })
          }}
          className="mt-1 size-4 shrink-0 accent-accent"
        />
        <span>
          <span aria-hidden="true" className="mr-1 text-xs text-accent">
            *
          </span>
          I agree that my contact and project details may be used to respond to this inquiry. I will not include
          passwords or other sensitive credentials.
        </span>
      </label>

      <Button
        type="submit"
        variant="accent"
        disabled={submitting || !consentAccepted}
        aria-busy={submitting}
        className="mt-2 min-h-14 sm:col-span-2"
      >
        {submitting ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          <>
            Start a project
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  )
}
