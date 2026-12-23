import useCart from '@/context/cart/useCart'
import useCartFeedback from '@/context/cartFeedback/useCartFeedback'
import { formatPrice } from '@/utils/price'
import CloseIcon from '@mui/icons-material/CloseRounded'
import DeleteIcon from '@mui/icons-material/DeleteOutlineRounded'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartRounded'
import Avatar from '@mui/material/Avatar'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Collapse from '@mui/material/Collapse'
import Drawer from '@mui/material/Drawer'
import Fade from '@mui/material/Fade'
import IconButton from '@mui/material/IconButton'
import { keyframes } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { TransitionGroup } from 'react-transition-group'

const catchCover = keyframes({
  '30%': { transform: 'scale(1.35) rotate(-10deg)' },
  '60%': { transform: 'scale(0.92) rotate(6deg)' },
  to: { transform: 'none' },
})

export default function CartDrawer() {
  const { games, totalItems, totalAmount, remove } = useCart()
  const { setCartButton, landings, isCartOpen, openCart, closeCart } = useCartFeedback()

  return (
    <>
      <Tooltip title='Cart' describeChild>
        <IconButton
          ref={setCartButton}
          color='inherit'
          aria-label={`Open cart, ${totalItems} items`}
          onClick={openCart}
        >
          {/* The key restarts the animation each time a cover lands. */}
          <Box
            key={landings}
            component='span'
            sx={{ display: 'flex', animation: landings ? `${catchCover} 450ms ease-out` : 'none' }}
          >
            <Badge badgeContent={totalItems} color='secondary' showZero>
              <ShoppingCartIcon />
            </Badge>
          </Box>
        </IconButton>
      </Tooltip>

      <Drawer anchor='right' open={isCartOpen} onClose={closeCart} slotProps={{ paper: { 'aria-label': 'Cart' } }}>
        <div className='flex h-full w-[400px] max-w-[100vw] flex-col'>
          <header className='flex h-16 shrink-0 items-center gap-2 border-b border-line pr-2 pl-5'>
            <ShoppingCartIcon color='primary' />
            <Typography variant='h2' className='grow'>
              Cart
            </Typography>
            <IconButton onClick={closeCart} aria-label='Close cart'>
              <CloseIcon />
            </IconButton>
          </header>

          <div className='relative grow overflow-y-auto'>
            <TransitionGroup component='ul'>
              {games.map(({ id, name, price, quantity, image }) => (
                <Collapse key={id} component='li'>
                  <div className='flex items-center gap-3 border-b border-line py-3 pr-2 pl-5'>
                    <Avatar
                      variant='rounded'
                      src={image}
                      alt=''
                      sx={(theme) => ({
                        width: 64,
                        height: 44,
                        fontWeight: 700,
                        color: 'primary.main',
                        backgroundColor: theme.alpha(theme.vars.palette.primary.main, 0.14),
                      })}
                    >
                      {name[0]}
                    </Avatar>
                    <div className='min-w-0 grow'>
                      <Typography noWrap sx={{ fontWeight: 600 }}>
                        {name}
                      </Typography>
                      <Typography variant='body2' color='textSecondary' className='tabular-nums'>
                        {quantity} × {formatPrice(price)}
                      </Typography>
                    </div>
                    <span className='font-semibold tabular-nums'>{formatPrice(price * quantity)}</span>
                    <IconButton aria-label={`Remove ${name}`} onClick={() => remove(id)}>
                      <DeleteIcon fontSize='small' />
                    </IconButton>
                  </div>
                </Collapse>
              ))}
            </TransitionGroup>

            <Fade in={games.length === 0} timeout={500} unmountOnExit>
              <div className='absolute inset-0 grid place-content-center justify-items-center gap-3 text-muted'>
                <ShoppingCartIcon sx={{ fontSize: 56, opacity: 0.35 }} />
                <p>Your cart is empty</p>
              </div>
            </Fade>
          </div>

          <footer className='flex shrink-0 items-baseline justify-between border-t border-line p-5'>
            <span className='text-muted'>Total amount</span>
            <Fade key={totalAmount} in timeout={400}>
              <span className='text-2xl font-bold tabular-nums'>{formatPrice(totalAmount)}</span>
            </Fade>
          </footer>
        </div>
      </Drawer>
    </>
  )
}
