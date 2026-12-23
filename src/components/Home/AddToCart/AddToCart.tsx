import useCart from '@/context/cart/useCart'
import useCartFeedback from '@/context/cartFeedback/useCartFeedback'
import { CartProduct } from '@/models/cart.model'
import AddIcon from '@mui/icons-material/AddRounded'
import RemoveIcon from '@mui/icons-material/RemoveRounded'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Collapse from '@mui/material/Collapse'
import IconButton from '@mui/material/IconButton'
import { ChangeEvent, RefObject, useRef, useState } from 'react'

const MAX_UNITS = 99

interface Props {
  game: CartProduct
  /** The image that flies to the cart. */
  coverRef: RefObject<HTMLElement | null>
}

/** Starts as an "Add" button and unfolds into a unit selector once the game is in the cart. */
export default function AddToCart({ game, coverRef }: Props) {
  const { getQuantity, setQuantity } = useCart()
  const { flyToCart, announceAdded } = useCartFeedback()
  const quantity = getQuantity(game.id)
  const inCart = quantity > 0

  const addButtonRef = useRef<HTMLButtonElement>(null)
  // Holds the raw text while the field is being edited, so it can be empty for a moment.
  const [draft, setDraft] = useState<string | null>(null)

  const add = () => {
    setQuantity(game, quantity + 1)
    flyToCart(game, coverRef.current)
    if (!inCart) announceAdded(game.name)
  }

  const removeOne = () => {
    setQuantity(game, quantity - 1)
    // The remove button folds away with the last unit, so the focus moves to the one that stays.
    if (quantity === 1) addButtonRef.current?.focus()
  }

  const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const units = Number(target.value)
    if (!Number.isInteger(units) || units < 0 || units > MAX_UNITS) return

    setDraft(target.value)
    if (units > 0) setQuantity(game, units)
  }

  const handleBlur = () => {
    // A zero only counts when the field is left, so the field does not fold away while typing.
    if (draft === '0') setQuantity(game, 0)
    setDraft(null)
  }

  return (
    <Box
      sx={(theme) => ({
        display: 'flex',
        alignItems: 'center',
        borderRadius: 999,
        backgroundColor: theme.alpha(theme.vars.palette.primary.main, inCart ? 0.12 : 0),
        transition: theme.transitions.create('background-color'),
      })}
    >
      <Collapse in={inCart} orientation='horizontal' unmountOnExit>
        <div className='flex items-center'>
          <IconButton size='small' color='primary' aria-label={`Remove one ${game.name}`} onClick={removeOne}>
            <RemoveIcon />
          </IconButton>
          <input
            type='number'
            min={0}
            max={MAX_UNITS}
            value={draft ?? quantity}
            aria-label={`Units of ${game.name}`}
            onChange={handleChange}
            onFocus={(event) => event.target.select()}
            onBlur={handleBlur}
            className='units-input w-8 rounded text-center font-semibold tabular-nums'
          />
        </div>
      </Collapse>

      <Button
        ref={addButtonRef}
        variant='contained'
        size='small'
        aria-label={`Add one ${game.name}`}
        disabled={quantity >= MAX_UNITS}
        onClick={add}
        sx={{ minWidth: 34, height: 34, px: 0.75 }}
      >
        <AddIcon fontSize='small' />
        <Collapse in={!inCart} orientation='horizontal'>
          <span className='pr-1.5 pl-1'>Add</span>
        </Collapse>
      </Button>
    </Box>
  )
}
