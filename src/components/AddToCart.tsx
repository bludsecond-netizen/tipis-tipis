import { useEffect, useRef, useState } from 'react'
import type { CartItemInput } from '../lib/cart-state'
import { cartCopy } from '../lib/cart-copy'
import { useCart } from '../lib/cart'
import { useI18n } from '../lib/i18n'
import { Link } from '../lib/router'

/** Drop-in purchase button for product pages. */
export default function AddToCart({
  item,
  qty = 1,
  className = '',
  showViewLink = true,
}: {
  item: CartItemInput
  qty?: number
  className?: string
  showViewLink?: boolean
}) {
  const { add } = useCart()
  const { tx } = useI18n()
  const [added, setAdded] = useState(false)
  const timer = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <div className={`add-to-cart ${className}`}>
      <button
        type="button"
        className="btn"
        onClick={() => {
          add(item, qty)
          setAdded(true)
          window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => setAdded(false), 2400)
        }}
      >
        <span>{added ? tx(cartCopy.added) : tx(cartCopy.add)}</span>
        <span className="btn__arrow" aria-hidden="true">
          {added ? '✓' : '+'}
        </span>
      </button>
      <span className="sr-only" role="status">
        {added ? `${item.name} — ${tx(cartCopy.added)}` : ''}
      </span>
      {showViewLink && added ? (
        <Link to="/cart" className="link-arrow add-to-cart__view">
          <span>{tx(cartCopy.viewCart)}</span>
          <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  )
}
