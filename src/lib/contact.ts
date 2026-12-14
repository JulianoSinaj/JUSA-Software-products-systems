import { site } from '../data/site'

export interface ContactValues {
  name: string
  email: string
  company: string
  topic: string
  timeline: string
  message: string
}

export type ContactField = keyof ContactValues
export type ContactErrors = Partial<Record<ContactField, string>>

export const topics = [
  'MVP development',
  'Full-scale platform',
  'Optimization and scaling',
  'Ongoing team support',
  'Security and infrastructure',
]

export const emptyContact: ContactValues = {
  name: '',
  email: '',
  company: '',
  topic: topics[0],
  timeline: '',
  message: '',
}

export const MESSAGE_MAX = 2000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Enter your name.'
  else if (name.length < 2) errors.name = 'Enter at least 2 characters.'

  if (!email) errors.email = 'Enter your email address.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email, like name@company.com.'

  if (message.length > MESSAGE_MAX) errors.message = `Keep the message under ${MESSAGE_MAX} characters.`

  return errors
}

export type DeliveryResult = { via: 'endpoint' } | { via: 'mail-client' }

/** Thrown when no delivery channel is configured or the request fails. */
export class DeliveryError extends Error {}

/**
 * Delivers an inquiry.
 *  1. VITE_CONTACT_ENDPOINT set → JSON POST to that endpoint.
 *  2. Otherwise, `site.email` set → hand off to the visitor's mail client.
 *  3. Neither → DeliveryError, and the form points to the direct channels.
 */
export async function deliverContact(values: ContactValues): Promise<DeliveryResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

  if (endpoint) {
    let response: Response
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
    } catch {
      throw new DeliveryError('network')
    }
    if (!response.ok) throw new DeliveryError(`status ${response.status}`)
    return { via: 'endpoint' }
  }

  if (site.email) {
    const subject = `${site.studio} inquiry — ${values.topic}`
    const company = values.company.trim()
    const timeline = values.timeline.trim()
    const body = [
      values.message.trim(),
      timeline && `Timeline: ${timeline}`,
      `— ${values.name.trim()}${company ? `, ${company}` : ''}`,
      values.email.trim(),
    ]
      .filter(Boolean)
      .join('\n\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    return { via: 'mail-client' }
  }

  throw new DeliveryError('not configured')
}
