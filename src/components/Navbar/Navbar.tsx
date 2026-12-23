import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import CartDrawer from '../CartDrawer/CartDrawer'
import ColorModeToggle from '../ColorModeToggle/ColorModeToggle'
import Logo from '../Logo/Logo'
import SearchBox from '../SearchBox/SearchBox'

export default function Navbar() {
  return (
    <AppBar position='fixed'>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Logo />
        <SearchBox />
        <div className='flex items-center'>
          <ColorModeToggle />
          <CartDrawer />
        </div>
      </Toolbar>
    </AppBar>
  )
}
