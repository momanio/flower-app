import { createContext, type Dispatch } from 'react'
import { byProductId } from '../data/products'
import { readStored } from '../lib/storage'
import type { CartItem, ProductId } from '../types'

export const cartKey = 'batlah.cart.v1'
export const maxQuantity = 99
export type CartAction =
  { type: 'add' | 'remove'; id: ProductId } | { type: 'quantity'; id: ProductId; quantity: number }
export const CartContext = createContext<{
  items: CartItem[]
  count: number
  total: number
  dispatch: Dispatch<CartAction>
} | null>(null)

export function loadCart(): CartItem[] {
  try {
    const raw: unknown = JSON.parse(readStored(cartKey) ?? '[]')
    if (!Array.isArray(raw)) return []
    const items = new Map<ProductId, number>()
    for (const entry of raw as unknown[]) {
      if (!entry || typeof entry !== 'object' || !('id' in entry) || !('quantity' in entry))
        continue
      const id = entry.id as ProductId
      const qty = entry.quantity
      if (byProductId.has(id) && typeof qty === 'number' && Number.isSafeInteger(qty) && qty > 0) {
        items.set(id, Math.min(maxQuantity, (items.get(id) ?? 0) + qty))
      }
    }
    return Array.from(items, ([id, quantity]) => ({ id, quantity }))
  } catch {
    return []
  }
}
export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  if (action.type === 'remove') return items.filter((item) => item.id !== action.id)
  const existing = items.find((item) => item.id === action.id)
  if (action.type === 'add' && !existing) return [...items, { id: action.id, quantity: 1 }]
  const requested = action.type === 'quantity' ? action.quantity : (existing?.quantity ?? 0) + 1
  if (!Number.isSafeInteger(requested)) return items
  const quantity = Math.min(maxQuantity, Math.max(1, requested))
  return items.map((item) => (item.id === action.id ? { ...item, quantity } : item))
}
