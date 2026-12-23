import Button from '@mui/material/Button'
import Slide from '@mui/material/Slide'
import Snackbar from '@mui/material/Snackbar'
import useMediaQuery from '@mui/material/useMediaQuery'
import { ReactNode, useState } from 'react'
import { CartFeedbackContext, CartFeedbackValue } from './CartFeedbackContext'
import FlyingCover, { Flight } from './FlyingCover'

interface Props {
  children: ReactNode
}

export default function CartFeedbackProvider({ children }: Props) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [cartButton, setCartButton] = useState<HTMLButtonElement | null>(null)

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [flights, setFlights] = useState<Flight[]>([])
  const [landings, setLandings] = useState(0)
  const [added, setAdded] = useState({ key: 0, name: '', open: false })

  const hideMessage = () => setAdded((current) => ({ ...current, open: false }))

  const land = (key: number) => {
    setFlights((current) => current.filter((flight) => flight.key !== key))
    setLandings((current) => current + 1)
  }

  const feedback: CartFeedbackValue = {
    isCartOpen,
    openCart: () => {
      hideMessage()
      setIsCartOpen(true)
    },
    closeCart: () => setIsCartOpen(false),
    setCartButton,
    landings,
    flyToCart: ({ image }, source) => {
      const from = source?.getBoundingClientRect()
      const to = cartButton?.getBoundingClientRect()
      if (prefersReducedMotion || !image || !from || !to) return

      setFlights((current) => [...current, { key: (current.at(-1)?.key ?? 0) + 1, image, from, to }])
    },
    announceAdded: (name) => setAdded(({ key }) => ({ key: key + 1, name, open: true })),
  }

  return (
    <CartFeedbackContext value={feedback}>
      {children}

      {flights.map((flight) => (
        <FlyingCover key={flight.key} flight={flight} onLanded={() => land(flight.key)} />
      ))}

      <Snackbar
        key={added.key}
        open={added.open}
        autoHideDuration={3500}
        onClose={(_, reason) => reason !== 'clickaway' && hideMessage()}
        message={`${added.name} is in your cart`}
        action={
          <Button size='small' onClick={feedback.openCart}>
            View cart
          </Button>
        }
        slots={{ transition: Slide }}
      />
    </CartFeedbackContext>
  )
}
