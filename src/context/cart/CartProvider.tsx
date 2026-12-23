import { CartGame } from '@/models/cart.model'
import { roundPrice } from '@/utils/price'
import { ReactNode, useEffect, useMemo, useState } from 'react'
import { CartContext, CartContextValue } from './CartContext'
import { loadCart, saveCart } from './cartStorage'

interface Props {
  children: ReactNode
}

export default function CartProvider({ children }: Props) {
  const [games, setGames] = useState<CartGame[]>(loadCart)

  useEffect(() => saveCart(games), [games])

  const cart = useMemo<CartContextValue>(() => {
    const remove = (id: number) => setGames((current) => current.filter((game) => game.id !== id))

    return {
      games,
      totalItems: games.reduce((total, game) => total + game.quantity, 0),
      totalAmount: roundPrice(games.reduce((total, game) => total + game.price * game.quantity, 0)),
      getQuantity: (id) => games.find((game) => game.id === id)?.quantity ?? 0,
      setQuantity: (game, quantity) => {
        if (quantity <= 0) return remove(game.id)

        setGames((current) =>
          current.some(({ id }) => id === game.id)
            ? current.map((item) => (item.id === game.id ? { ...game, quantity } : item))
            : [...current, { ...game, quantity }],
        )
      },
      remove,
    }
  }, [games])

  return <CartContext value={cart}>{children}</CartContext>
}
