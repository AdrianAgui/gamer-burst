import useCart from '@/context/cart/useCart'
import { CartGame } from '@/models/cart.model'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import IconButton from '@mui/material/IconButton'
import TextField from '@mui/material/TextField'
import { ChangeEvent, useState } from 'react'

const MAX_UNITS = 99

interface Props {
  game: Omit<CartGame, 'quantity'>
}

export default function UnitSelector({ game }: Props) {
  const { getQuantity, setQuantity } = useCart()
  const quantity = getQuantity(game.id)
  // Holds the raw text while the field is being edited, so it can be empty for a moment.
  const [draft, setDraft] = useState<string | null>(null)

  const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const units = Number(target.value)
    if (!Number.isInteger(units) || units < 0 || units > MAX_UNITS) return

    setDraft(target.value)
    if (target.value) setQuantity(game, units)
  }

  return (
    <div className='units-selector flex justify-center items-center gap-2'>
      <IconButton
        color='inherit'
        aria-label={`Remove one ${game.name}`}
        disabled={quantity === 0}
        onClick={() => setQuantity(game, quantity - 1)}
      >
        <RemoveCircleIcon />
      </IconButton>

      <TextField
        type='number'
        size='small'
        value={draft ?? quantity}
        slotProps={{ htmlInput: { min: 0, max: MAX_UNITS, 'aria-label': `Units of ${game.name}` } }}
        onChange={handleChange}
        onFocus={(event) => event.target.select()}
        onBlur={() => setDraft(null)}
      />

      <IconButton
        color='inherit'
        aria-label={`Add one ${game.name}`}
        disabled={quantity === MAX_UNITS}
        onClick={() => setQuantity(game, quantity + 1)}
      >
        <AddCircleIcon />
      </IconButton>
    </div>
  )
}
