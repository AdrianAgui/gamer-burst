import useCart from '@/context/cart/useCart'
import { formatPrice } from '@/utils/price'
import CloseIcon from '@mui/icons-material/Close'
import DeleteIcon from '@mui/icons-material/DeleteOutlined'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import Badge from '@mui/material/Badge'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import { useState } from 'react'

export default function CartDrawer() {
  const { games, totalItems, totalAmount, remove } = useCart()
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <>
      <IconButton color='inherit' aria-label={`Open cart, ${totalItems} items`} onClick={() => setOpen(true)}>
        <Badge badgeContent={totalItems} color='secondary' showZero>
          <ShoppingCartIcon />
        </Badge>
      </IconButton>

      <Drawer anchor='right' open={open} onClose={close} slotProps={{ paper: { 'aria-label': 'Cart' } }}>
        <div className='flex h-full w-[380px] max-w-[100vw] flex-col'>
          <header className='flex h-16 shrink-0 items-center gap-2 border-b border-line pr-2 pl-5'>
            <ShoppingCartIcon className='text-primary' />
            <h2 className='grow text-xl font-bold'>Cart</h2>
            <IconButton onClick={close} aria-label='Close cart'>
              <CloseIcon />
            </IconButton>
          </header>

          {games.length === 0 ? (
            <p className='grid grow place-content-center text-muted'>Your cart is empty</p>
          ) : (
            <ul className='grow divide-y divide-line overflow-y-auto'>
              {games.map(({ id, name, price, quantity }) => (
                <li key={id} className='flex items-center gap-3 py-3 pr-2 pl-5'>
                  <div className='min-w-0 grow'>
                    <p className='truncate font-medium'>{name}</p>
                    <p className='text-sm text-muted tabular-nums'>
                      {quantity} × {formatPrice(price)}
                    </p>
                  </div>
                  <span className='font-semibold tabular-nums'>{formatPrice(price * quantity)}</span>
                  <IconButton aria-label={`Remove ${name}`} onClick={() => remove(id)}>
                    <DeleteIcon fontSize='small' />
                  </IconButton>
                </li>
              ))}
            </ul>
          )}

          <footer className='flex shrink-0 items-baseline justify-between border-t border-line p-5'>
            <span className='text-muted'>Total amount</span>
            <span className='text-2xl font-bold tabular-nums'>{formatPrice(totalAmount)}</span>
          </footer>
        </div>
      </Drawer>
    </>
  )
}
