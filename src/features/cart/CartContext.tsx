import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { findProduct, type Product } from '@/features/catalog/data/products'
import { MAX_QUANTITY } from '@/features/checkout/lib/orderInput'

export interface CartLine {
  product: Product
  quantity: number
}

interface Cart {
  lines: CartLine[]
  count: number
  quantityOf: (code: string) => number
  /** 0 removes the item */
  setQuantity: (code: string, quantity: number) => void
  clear: () => void
}

const STORAGE_KEY = 'aaamart-basket'
const CartContext = createContext<Cart | null>(null)

/** Ignores anything damaged, or no longer sold, in the saved basket. */
function loadSaved(): Record<string, number> {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, unknown>
    return Object.fromEntries(
      Object.entries(saved).filter(
        (entry): entry is [string, number] =>
          !!findProduct(entry[0]) && Number.isInteger(entry[1]) && Number(entry[1]) > 0 && Number(entry[1]) <= MAX_QUANTITY,
      ),
    )
  } catch {
    return {}
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [quantities, setQuantities] = useState(loadSaved)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
    } catch {
      // Private browsing: the basket still works until the tab closes
    }
  }, [quantities])

  const cart = useMemo<Cart>(() => {
    const lines = Object.entries(quantities).map(([code, quantity]) => ({ product: findProduct(code)!, quantity }))
    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      quantityOf: (code) => quantities[code] ?? 0,
      setQuantity: (code, quantity) =>
        setQuantities((old) => {
          const next = { ...old, [code]: Math.min(quantity, MAX_QUANTITY) }
          if (quantity <= 0) delete next[code]
          return next
        }),
      clear: () => setQuantities({}),
    }
  }, [quantities])

  return <CartContext value={cart}>{children}</CartContext>
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used inside CartProvider')
  return cart
}
