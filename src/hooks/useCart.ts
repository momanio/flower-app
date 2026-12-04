import { useContext } from 'react'
import { CartContext } from '../context/cartState'

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('CartProvider is required')
  return cart
}
