import type { CartItemInput } from './cart-state.ts'

/**
 * SAMPLE DATA, NOT REAL PRODUCTS. Lets the cart be tried before the catalog
 * is merged. Names and prices are placeholders. Once product pages can add
 * to the cart, set SHOW_SAMPLE_PRODUCTS to false (or delete this file).
 */
export const SHOW_SAMPLE_PRODUCTS = true

export const sampleProducts: CartItemInput[] = [
  {
    productId: 'sample-the-last-window',
    variantId: '50ml',
    name: 'The Last Window',
    variantLabel: '50 ml',
    priceIdr: 3_850_000,
    image: '/img/window.jpg',
  },
  {
    productId: 'sample-the-house-after-rain',
    variantId: '100ml',
    name: 'The House After Rain',
    variantLabel: '100 ml',
    priceIdr: 5_400_000,
    image: '/img/house.jpg',
  },
  {
    productId: 'sample-after-the-bell',
    variantId: '50ml',
    name: 'After the Bell',
    variantLabel: '50 ml',
    priceIdr: 4_250_000,
    image: '/img/bell.jpg',
  },
]
