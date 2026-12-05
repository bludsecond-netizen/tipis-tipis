import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  addItem,
  cartCount,
  cartSubtotal,
  emptyCart,
  parseCart,
  removeLine,
  setQty,
  type CartItemInput,
  type CartState,
} from './cart-state.ts'

/** Bump the suffix if the stored shape ever changes incompatibly. */
const STORAGE_KEY = 'eremoir:cart:v1'

type CartValue = {
  cart: CartState
  count: number
  subtotal: number
  add: (item: CartItemInput, qty?: number) => void
  setQuantity: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
}

const CartContext = createContext<CartValue | null>(null)

function readStored(): CartState {
  try {
    return parseCart(localStorage.getItem(STORAGE_KEY))
  } catch {
    return emptyCart
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(readStored)

  useEffect(() => {
    try {
      if (cart.lines.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Storage full or blocked (private mode): the cart still works for this visit.
    }
  }, [cart])

  // Keep several open tabs in step.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) setCart(readStored())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((item: CartItemInput, qty = 1) => setCart((s) => addItem(s, item, qty)), [])
  const setQuantity = useCallback((key: string, qty: number) => setCart((s) => setQty(s, key, qty)), [])
  const remove = useCallback((key: string) => setCart((s) => removeLine(s, key)), [])
  const clear = useCallback(() => setCart(emptyCart), [])

  const value = useMemo(
    () => ({
      cart,
      count: cartCount(cart),
      subtotal: cartSubtotal(cart),
      add,
      setQuantity,
      remove,
      clear,
    }),
    [cart, add, setQuantity, remove, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
