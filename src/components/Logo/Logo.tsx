import logo from '@/assets/logo-white.svg'
import { Link } from 'react-router'

export default function Logo() {
  return (
    <Link to='/' className='shrink-0 rounded-lg transition-transform hover:scale-105'>
      <img src={logo} alt='Gamer Burst, home' className='size-16 sm:size-20' />
    </Link>
  )
}
