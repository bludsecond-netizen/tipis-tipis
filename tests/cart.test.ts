import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  addItem,
  cartCount,
  cartSubtotal,
  emptyCart,
  MAX_QTY_PER_LINE,
  parseCart,
  removeLine,
  setQty,
  type CartItemInput,
} from '../src/lib/cart-state.ts'
import { formatIdr } from '../src/lib/money.ts'
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  makeOrderRef,
  normalizeWhatsAppNumber,
} from '../src/lib/whatsapp.ts'
import { orderLabels } from '../src/lib/cart-copy.ts'

const a: CartItemInput = { productId: 'a', variantId: '50ml', name: 'A', variantLabel: '50 ml', priceIdr: 3_850_000 }
const b: CartItemInput = { productId: 'b', variantId: '100ml', name: 'B', variantLabel: '100 ml', priceIdr: 5_400_000 }

test('add merges same product+variant and sums totals', () => {
  let s = addItem(emptyCart, a)
  s = addItem(s, a, 2)
  s = addItem(s, b)
  assert.equal(s.lines.length, 2)
  assert.equal(cartCount(s), 4)
  assert.equal(cartSubtotal(s), 3 * 3_850_000 + 5_400_000)
})

test('different variant of same product is a separate line', () => {
  const s = addItem(addItem(emptyCart, a), { ...a, variantId: '100ml', priceIdr: 5_000_000 })
  assert.equal(s.lines.length, 2)
})

test('quantity is clamped, and 0 removes the line', () => {
  let s = addItem(emptyCart, a, 50)
  assert.equal(s.lines[0].qty, MAX_QTY_PER_LINE)
  s = setQty(s, s.lines[0].key, 0)
  assert.equal(s.lines.length, 0)
  assert.equal(removeLine(addItem(emptyCart, a), 'a::50ml').lines.length, 0)
})

test('parseCart round-trips and drops malformed data', () => {
  const s = addItem(addItem(emptyCart, a, 2), b)
  assert.deepEqual(parseCart(JSON.stringify(s)), s)
  assert.deepEqual(parseCart('not json'), emptyCart)
  assert.deepEqual(parseCart(null), emptyCart)
  const bad = { lines: [{ ...a, qty: 1, priceIdr: -5 }, { ...b, qty: 'x' }, { ...a, qty: 2, key: 'evil' }] }
  const parsed = parseCart(JSON.stringify(bad))
  assert.equal(parsed.lines.length, 1)
  assert.equal(parsed.lines[0].key, 'a::50ml')
})

test('formatIdr uses Indonesian grouping', () => {
  assert.equal(formatIdr(4_250_000), 'Rp 4.250.000')
})

test('normalizeWhatsAppNumber', () => {
  assert.equal(normalizeWhatsAppNumber('0812-3456-7890'), '6281234567890')
  assert.equal(normalizeWhatsAppNumber('+62 812 3456 7890'), '6281234567890')
  assert.equal(normalizeWhatsAppNumber('812 3456 7890'), '6281234567890')
  assert.equal(normalizeWhatsAppNumber('123'), '')
  assert.equal(normalizeWhatsAppNumber(''), '')
})

test('order ref format', () => {
  assert.match(makeOrderRef(new Date(2026, 11, 5), () => 0), /^ERM-261205-AAAA$/)
})

test('order message lists items, subtotal and customer, and URL-encodes', () => {
  const s = addItem(addItem(emptyCart, a, 2), b)
  const msg = buildOrderMessage(
    s,
    { name: 'Sari', phone: '0812', city: 'Jakarta', address: 'Jl. Melati 1', note: '' },
    'ERM-1',
    orderLabels,
  )
  assert.ok(msg.includes('1. A (50 ml)'))
  assert.ok(msg.includes('2 × Rp 3.850.000 = Rp 7.700.000'))
  assert.ok(msg.includes('*Subtotal: Rp 13.100.000*'))
  assert.ok(msg.includes('Nama: Sari'))
  assert.ok(!msg.includes('Catatan:'))
  const url = buildWhatsAppUrl('6281234567890', msg)
  assert.ok(url.startsWith('https://wa.me/6281234567890?text='))
  assert.equal(decodeURIComponent(url.split('text=')[1]), msg)
})
