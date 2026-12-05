/** Rupiah formatting. Prices are stored as whole rupiah integers. */

const idr = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** 4250000 → "Rp 4.250.000" (normal space, safe for WhatsApp text). */
export function formatIdr(amount: number): string {
  return idr.format(Math.round(amount)).replace(/\s/g, ' ')
}
