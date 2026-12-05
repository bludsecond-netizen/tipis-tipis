import { normalizeWhatsAppNumber } from './whatsapp.ts'

/**
 * The shop's WhatsApp number for checkout orders (public business number,
 * not a secret). A host can override it at build time with
 *   VITE_WHATSAPP_NUMBER=62...
 * If the value is ever invalid, checkout stays visibly disabled instead of
 * sending orders to a wrong number.
 */
export const SHOP_WHATSAPP_DEFAULT = '6281325361130' // +62 813-2536-1130

export const shopWhatsApp = normalizeWhatsAppNumber(
  import.meta.env.VITE_WHATSAPP_NUMBER || SHOP_WHATSAPP_DEFAULT,
)
