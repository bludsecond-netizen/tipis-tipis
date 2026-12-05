/**
 * WhatsApp checkout: builds the order text and a wa.me link.
 * Nothing is sent by the site itself; the customer's WhatsApp opens with the
 * message filled in and they press send.
 */
import { cartSubtotal, lineTotal, type CartState } from './cart-state.ts'
import { formatIdr } from './money.ts'

export type CheckoutDetails = {
  name: string
  phone: string
  city: string
  address: string
  note: string
}

/**
 * Normalises an Indonesian number to the international digits wa.me expects:
 * "0812-3456-7890" / "+62 812 3456 7890" → "6281234567890". Returns '' when it
 * does not look like a phone number.
 */
export function normalizeWhatsAppNumber(input: string): string {
  let digits = input.replace(/\D/g, '')
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`
  else if (digits.startsWith('8')) digits = `62${digits}`
  return /^\d{9,15}$/.test(digits) ? digits : ''
}

/** Short reference the shop can quote back, e.g. "ERM-261205-K7Q2". */
export function makeOrderRef(date = new Date(), random = Math.random): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  const ymd = `${String(date.getFullYear()).slice(2)}${pad(date.getMonth() + 1)}${pad(date.getDate())}`
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let tail = ''
  for (let i = 0; i < 4; i += 1) tail += alphabet[Math.floor(random() * alphabet.length)]
  return `ERM-${ymd}-${tail}`
}

export type OrderLabels = {
  greeting: string
  orderRef: string
  items: string
  subtotal: string
  shippingNote: string
  customer: string
  name: string
  phone: string
  city: string
  address: string
  note: string
  closing: string
}

export function buildOrderMessage(
  cart: CartState,
  details: CheckoutDetails,
  ref: string,
  labels: OrderLabels,
): string {
  const lines: string[] = []
  lines.push(labels.greeting, '', `${labels.orderRef}: ${ref}`, '', `*${labels.items}*`)
  cart.lines.forEach((line, index) => {
    const variant = line.variantLabel ? ` (${line.variantLabel})` : ''
    lines.push(
      `${index + 1}. ${line.name}${variant}`,
      `   ${line.qty} × ${formatIdr(line.priceIdr)} = ${formatIdr(lineTotal(line))}`,
    )
  })
  lines.push('', `*${labels.subtotal}: ${formatIdr(cartSubtotal(cart))}*`, labels.shippingNote, '')
  lines.push(`*${labels.customer}*`)
  lines.push(`${labels.name}: ${details.name.trim()}`)
  lines.push(`${labels.phone}: ${details.phone.trim()}`)
  lines.push(`${labels.city}: ${details.city.trim()}`)
  lines.push(`${labels.address}: ${details.address.trim()}`)
  if (details.note.trim()) lines.push(`${labels.note}: ${details.note.trim()}`)
  lines.push('', labels.closing)
  return lines.join('\n')
}

export function buildWhatsAppUrl(shopNumber: string, message: string): string {
  return `https://wa.me/${shopNumber}?text=${encodeURIComponent(message)}`
}
