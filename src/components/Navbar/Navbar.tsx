import AppBar from '@mui/material/AppBar'
import useScrollTrigger from '@mui/material/useScrollTrigger'
import CartDrawer from '../CartDrawer/CartDrawer'
import ColorModeToggle from '../ColorModeToggle/ColorModeToggle'
import Logo from '../Logo/Logo'
import SearchBox from '../SearchBox/SearchBox'

export default function Navbar() {
  const isScrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 })

  return (
    <AppBar position='fixed' sx={{ boxShadow: isScrolled ? 6 : 0 }}>
      <div className='mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8'>
        <Logo />
        <SearchBox />
        <div className='flex shrink-0 items-center sm:gap-2'>
          <ColorModeToggle />
          <CartDrawer />
        </div>
      </div>
    </AppBar>
  )
}
