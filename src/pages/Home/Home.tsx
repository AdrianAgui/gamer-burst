import Grid from '@/components/Home/Grid/Grid'
import { homeLoader } from '@/loaders'
import { useLoaderData } from 'react-router'

export default function Home() {
  const { games } = useLoaderData<typeof homeLoader>()

  return (
    <section className='py-6'>
      {games.length > 0 ? <Grid games={games} /> : <p className='text-center'>No games have been found</p>}
    </section>
  )
}
