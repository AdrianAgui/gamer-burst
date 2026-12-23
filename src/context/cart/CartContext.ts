import { CartGame } from '@/models/cart.model'
import { createContext } from 'react'

export interface CartContextValue {
  games: CartGame[]
  totalItems: number
  totalAmount: number
  getQuantity: (id: number) => number
  /** Adds, updates or, when the quantity is 0, removes the game. */
  setQuantity: (game: Omit<CartGame, 'quantity'>, quantity: number) => void
  remove: (id: number) => void
}

export const CartContext = createContext<CartContextValue | null>(null)
