import { CartProduct } from '@/models/cart.model'
import { createContext } from 'react'

export interface CartFeedbackValue {
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
  /** Ref for the cart button, where the covers fly to. */
  setCartButton: (button: HTMLButtonElement | null) => void
  /** Grows each time a cover reaches the cart. */
  landings: number
  /** Flies the cover of the game from its image to the cart. */
  flyToCart: (game: CartProduct, from: HTMLElement | null) => void
  announceAdded: (name: string) => void
}

export const CartFeedbackContext = createContext<CartFeedbackValue | null>(null)
