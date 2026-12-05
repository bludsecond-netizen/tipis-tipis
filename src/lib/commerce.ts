import { normalizeWhatsAppNumber } from './whatsapp.ts'

/**
 * The shop's WhatsApp number, set at build time:
 *   VITE_WHATSAPP_NUMBER=6281234567890   (in .env.local or the host's env settings)
 * Until it is set, checkout stays visibly disabled instead of sending orders
 * to a made-up number.
 */
export const shopWhatsApp = normalizeWhatsAppNumber(import.meta.env.VITE_WHATSAPP_NUMBER ?? '')
