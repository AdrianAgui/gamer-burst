import useCart from '@/context/cart/useCart'
import { CartGame } from '@/models/cart.model'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import IconButton from '@mui/material/IconButton'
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
    <div className='flex items-center rounded-full border border-line'>
      <IconButton
        size='small'
        color='primary'
        aria-label={`Remove one ${game.name}`}
        disabled={quantity === 0}
        onClick={() => setQuantity(game, quantity - 1)}
      >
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
        onBlur={() => setDraft(null)}
        className='units-input w-8 rounded text-center font-semibold tabular-nums'
      />

      <IconButton
        size='small'
        color='primary'
        aria-label={`Add one ${game.name}`}
        disabled={quantity === MAX_UNITS}
        onClick={() => setQuantity(game, quantity + 1)}
      >
        <AddIcon />
      </IconButton>
    </div>
  )
}
