import { catalogMeta, catalogUi, type Product, type Size } from '../lib/catalog'
import { useI18n } from '../lib/i18n'

/**
 * The single place where buying happens on a product page.
 *
 * While the catalog holds sample data there is nothing to sell, so the button
 * is rendered disabled with its reason next to it. When the cart exists, swap
 * the disabled button for <AddToCart item={...} />, built from `product` and
 * `size` (productId = product.slug, variantId = size.id, priceIdr = size.priceIdr).
 */
export default function PurchasePanel({ product, size }: { product: Product; size: Size }) {
  const { tx } = useI18n()
  const reasonId = `purchase-reason-${product.slug}`
  const disabled = catalogMeta.sample

  return (
    <div className="purchase" data-product={product.slug} data-variant={size.id}>
      <button type="button" className="btn purchase__btn" disabled={disabled} aria-describedby={reasonId}>
        <span>{tx(catalogUi.purchase)}</span>
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      </button>
      <p className="mono purchase__reason" id={reasonId}>
        {tx(catalogUi.purchaseDisabled)}
      </p>
    </div>
  )
}
