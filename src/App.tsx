import Fade from '@mui/material/Fade'
import LinearProgress from '@mui/material/LinearProgress'
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router'
import Navbar from './components/Navbar/Navbar'
import CartFeedbackProvider from './context/cartFeedback/CartFeedbackProvider'

export default function App() {
  const isLoading = useNavigation().state === 'loading'
  const { pathname } = useLocation()

  return (
    <CartFeedbackProvider>
      <Navbar />
      <Fade in={isLoading} unmountOnExit>
        <LinearProgress color='secondary' aria-label='Loading' className='fixed! inset-x-0 top-16 z-[1200]' />
      </Fade>
      <main
        aria-busy={isLoading}
        className={`mx-auto max-w-[1440px] px-4 pt-24 pb-16 transition-opacity sm:px-8 ${isLoading ? 'opacity-50' : ''}`}
      >
        <Fade key={pathname} in timeout={350}>
          <div>
            <Outlet />
          </div>
        </Fade>
      </main>
      <ScrollRestoration />
    </CartFeedbackProvider>
  )
}
