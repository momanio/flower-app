import { useEffect, useReducer, type ReactNode } from 'react'
import { CartContext, cartReducer, cartKey, loadCart } from './cartState'
import { byProductId } from '../data/products'
import { writeStored } from '../lib/storage'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)
  useEffect(() => {
    writeStored(cartKey, JSON.stringify(items))
  }, [items])
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce(
    (sum, item) => sum + byProductId.get(item.id)!.price * item.quantity,
    0,
  )
  return (
    <CartContext.Provider value={{ items, count, total, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}
