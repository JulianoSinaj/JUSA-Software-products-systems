import { site } from '../data/site'
import type { Copy } from '../i18n'
import { en } from '../i18n/en'

export type TopicId = keyof Copy['form']['topics']

export interface ContactValues {
  name: string
  email: string
  company: string
  topic: TopicId
  timeline: string
  message: string
}

export type ContactField = keyof ContactValues
export type ContactErrors = Partial<Record<ContactField, keyof Copy['form']['errors']>>

export const topics: TopicId[] = ['mvp', 'platform', 'scaling', 'support', 'security', 'other']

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

/** Returns error keys, not sentences, so a shown error follows the language. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'nameRequired'
  else if (name.length < 2) errors.name = 'nameShort'

  if (!email) errors.email = 'emailRequired'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'emailInvalid'

  if (message.length > MESSAGE_MAX) errors.message = 'messageLong'

  return errors
}

export type DeliveryResult = { via: 'endpoint' } | { via: 'mail-client' }

/** Thrown when no delivery channel is configured or the request fails. */
export class DeliveryError extends Error {}

/**
 * Delivers an inquiry.
 *  1. VITE_CONTACT_ENDPOINT set → JSON POST to that endpoint. The topic is
 *     always sent in English, so inquiries read the same from any language.
 *  2. Otherwise, `site.email` set → hand off to the visitor's mail client,
 *     written in the language of the page.
 *  3. Neither → DeliveryError, and the form points to the direct channels.
 */
export async function deliverContact(values: ContactValues, copy: Copy['form']): Promise<DeliveryResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

  if (endpoint) {
    let response: Response
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, topic: en.form.topics[values.topic] }),
      })
    } catch {
      throw new DeliveryError('network')
    }
    if (!response.ok) throw new DeliveryError(`status ${response.status}`)
    return { via: 'endpoint' }
  }

  if (site.email) {
    const subject = copy.mail.subject(copy.topics[values.topic])
    const company = values.company.trim()
    const timeline = values.timeline.trim()
    const body = [
      values.message.trim(),
      timeline && `${copy.mail.timeline}: ${timeline}`,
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
