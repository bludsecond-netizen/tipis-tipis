/**
 * Contact channels — the ONE place the owner fills in real contact details.
 *
 * Leave a value as `null` until it is real. Every page reads from here:
 * a `null` channel is shown as "not configured yet" instead of a broken or
 * invented link, so nothing fake is ever published.
 *
 * OWNER TO FILL — either set build-time env vars (no code change needed):
 *   VITE_WHATSAPP_NUMBER=6281234567890
 *   VITE_CONTACT_EMAIL=concierge@yourdomain.com
 * or edit the values below. Fields:
 *   whatsapp — business number in international format, digits only,
 *              no "+", spaces, dashes or leading zero. Example: '6281234567890'
 *              (https://faq.whatsapp.com/5913398998672934)
 *   email    — a monitored inbox, e.g. 'concierge@yourdomain.com'
 *   hours    — when replies can be expected, in both languages
 */

import type { Localized } from './brand'

export type ContactConfig = {
  whatsapp: string | null
  email: string | null
  hours: Localized | null
}

const env = (value: string | undefined) => (value && value.trim() ? value.trim() : null)

/** Shop WhatsApp confirmed by the owner (Dec 2026). VITE_WHATSAPP_NUMBER overrides it. */
const SHOP_WHATSAPP = '6281325361130'

export const contact: ContactConfig = {
  whatsapp: env(import.meta.env.VITE_WHATSAPP_NUMBER) ?? SHOP_WHATSAPP,
  email: env(import.meta.env.VITE_CONTACT_EMAIL),
  hours: null,
}

const WHATSAPP_DIGITS = /^[1-9]\d{7,14}$/
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Digits-only number if it is a valid wa.me number, otherwise null. */
export function whatsappNumber(config: ContactConfig = contact): string | null {
  const digits = config.whatsapp?.replace(/\D/g, '') ?? ''
  return WHATSAPP_DIGITS.test(digits) ? digits : null
}

export function contactEmail(config: ContactConfig = contact): string | null {
  const email = config.email?.trim() ?? ''
  return EMAIL_SHAPE.test(email) ? email : null
}

/** https://wa.me/<number>?text=<message>, or null when no number is configured. */
export function whatsappLink(text?: string, config: ContactConfig = contact): string | null {
  const number = whatsappNumber(config)
  if (!number) return null
  const query = text ? `?text=${encodeURIComponent(text)}` : ''
  return `https://wa.me/${number}${query}`
}

/** mailto: link with subject/body, or null when no email is configured. */
export function mailtoLink(
  subject?: string,
  body?: string,
  config: ContactConfig = contact,
): string | null {
  const email = contactEmail(config)
  if (!email) return null
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  const query = params.toString().replace(/\+/g, '%20')
  return `mailto:${email}${query ? `?${query}` : ''}`
}

/** "+62 812-3456-7890"-style display for Indonesian numbers, raw "+digits" otherwise. */
export function formatWhatsapp(number: string): string {
  if (number.startsWith('62') && number.length >= 10) {
    const rest = number.slice(2)
    return `+62 ${rest.slice(0, 3)}-${rest.slice(3, 7)}-${rest.slice(7)}`
  }
  return `+${number}`
}
