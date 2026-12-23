import LinearProgress from '@mui/material/LinearProgress'
import { Outlet, ScrollRestoration, useNavigation } from 'react-router'
import Navbar from './components/Navbar/Navbar'

export default function App() {
  const isLoading = useNavigation().state === 'loading'

  return (
    <>
      <Navbar />
      {isLoading && (
        <LinearProgress color='secondary' aria-label='Loading' className='fixed! inset-x-0 top-16 z-[1200]' />
      )}
      <main
        aria-busy={isLoading}
        className={`mx-auto max-w-[1440px] px-4 pt-24 pb-16 transition-opacity sm:px-8 ${isLoading ? 'opacity-50' : ''}`}
      >
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
