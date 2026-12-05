/**
 * Pure cart model: no React, no DOM. The cart stores a snapshot of each item
 * (name, variant, price) taken when it was added, so it keeps working
 * whatever shape the catalog data takes.
 */

export const MAX_QTY_PER_LINE = 10

export type CartItemInput = {
  productId: string
  /** e.g. '50ml' or '100ml'; use 'default' when a product has one variant */
  variantId: string
  name: string
  variantLabel: string
  /** whole rupiah, integer */
  priceIdr: number
  image?: string
}

export type CartLine = CartItemInput & {
  key: string
  qty: number
}

export type CartState = { lines: CartLine[] }

export const emptyCart: CartState = { lines: [] }

export const lineKey = (productId: string, variantId: string) => `${productId}::${variantId}`

const clampQty = (qty: number) => Math.max(0, Math.min(MAX_QTY_PER_LINE, Math.floor(qty)))

export function addItem(state: CartState, item: CartItemInput, qty = 1): CartState {
  const key = lineKey(item.productId, item.variantId)
  const existing = state.lines.find((line) => line.key === key)
  if (existing) {
    return setQty(state, key, existing.qty + qty)
  }
  const nextQty = clampQty(qty)
  if (nextQty === 0) return state
  return { lines: [...state.lines, { ...item, key, qty: nextQty }] }
}

/** Setting a quantity of 0 removes the line. */
export function setQty(state: CartState, key: string, qty: number): CartState {
  const nextQty = clampQty(qty)
  if (nextQty === 0) return removeLine(state, key)
  return {
    lines: state.lines.map((line) =>
      line.key === key ? { ...line, qty: nextQty } : line,
    ),
  }
}

export function removeLine(state: CartState, key: string): CartState {
  return { lines: state.lines.filter((line) => line.key !== key) }
}

export const lineTotal = (line: CartLine) => line.priceIdr * line.qty
export const cartCount = (state: CartState) => state.lines.reduce((sum, l) => sum + l.qty, 0)
export const cartSubtotal = (state: CartState) =>
  state.lines.reduce((sum, line) => sum + lineTotal(line), 0)

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0

/**
 * Parses whatever is in storage. Anything malformed is dropped rather than
 * trusted, so a hand-edited or outdated value can never break the page.
 */
export function parseCart(raw: string | null): CartState {
  if (!raw) return emptyCart
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return emptyCart
  }
  if (!data || typeof data !== 'object' || !Array.isArray((data as CartState).lines)) {
    return emptyCart
  }
  let state = emptyCart
  for (const entry of (data as { lines: unknown[] }).lines) {
    if (!entry || typeof entry !== 'object') continue
    const line = entry as Record<string, unknown>
    if (
      !isNonEmptyString(line.productId) ||
      !isNonEmptyString(line.variantId) ||
      !isNonEmptyString(line.name) ||
      typeof line.variantLabel !== 'string' ||
      typeof line.priceIdr !== 'number' ||
      !Number.isSafeInteger(line.priceIdr) ||
      line.priceIdr <= 0 ||
      typeof line.qty !== 'number' ||
      !Number.isFinite(line.qty)
    ) {
      continue
    }
    state = addItem(
      state,
      {
        productId: line.productId,
        variantId: line.variantId,
        name: line.name,
        variantLabel: line.variantLabel,
        priceIdr: line.priceIdr,
        ...(typeof line.image === 'string' ? { image: line.image } : {}),
      },
      line.qty,
    )
  }
  return state
}
