import useCart from '@/context/cart/useCart'
import { formatPrice } from '@/utils/price'
import CloseIcon from '@mui/icons-material/Close'
import DeleteIcon from '@mui/icons-material/Delete'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import Badge from '@mui/material/Badge'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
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
        <div className='w-[350px] max-w-[100vw]'>
          <div className='flex items-center py-3 pl-4 pr-2'>
            <ShoppingCartIcon className='mr-2' />
            <Typography component='h2' sx={{ fontSize: 24, flexGrow: 1 }}>
              Cart
            </Typography>
            <IconButton onClick={close} aria-label='Close cart'>
              <CloseIcon />
            </IconButton>
          </div>

          <Divider />

          <List disablePadding>
            {games.map(({ id, name, quantity }) => (
              <ListItem
                key={id}
                secondaryAction={
                  <IconButton edge='end' aria-label={`Remove ${name}`} onClick={() => remove(id)}>
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={quantity > 1 ? `${name} x${quantity}` : name}
                  slotProps={{ primary: { sx: { fontSize: 14 } } }}
                />
              </ListItem>
            ))}
          </List>

          <Divider />

          <p className='flex items-center justify-end p-4'>
            <span className='mr-2'>Total amount:</span>
            <span className='text-2xl font-bold'>{formatPrice(totalAmount)}</span>
          </p>
        </div>
      </Drawer>
    </>
  )
}
