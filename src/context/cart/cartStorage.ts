import { CartGame } from '@/models/cart.model'

const STORAGE_KEY = 'cart'

export function loadCart(): CartGame[] {
  try {
    const cart = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    return Array.isArray(cart?.games) ? cart.games : []
  } catch {
    return []
  }
}

export function saveCart(games: CartGame[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ games }))
  } catch {
    // Storage can be full or blocked. The cart still works for this visit.
  }
}
