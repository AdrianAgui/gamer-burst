import { Outlet, ScrollRestoration, useNavigation } from 'react-router'
import Loader from './components/Loader/Loader'
import Navbar from './components/Navbar/Navbar'

export default function App() {
  const { state } = useNavigation()

  return (
    <>
      <Navbar />
      <main className='mt-[64px]'>{state === 'loading' ? <Loader /> : <Outlet />}</main>
      <ScrollRestoration />
    </>
  )
}
