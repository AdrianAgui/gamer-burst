export interface CartGame {
  id: number
  name: string
  price: number
  quantity: number
  /** Missing in carts saved before images were stored. */
  image?: string
}

export type CartProduct = Omit<CartGame, 'quantity'>
