import Grid from '@/components/Home/Grid/Grid'
import { homeLoader } from '@/loaders'
import { useLoaderData } from 'react-router'

export default function Home() {
  const { games, query } = useLoaderData<typeof homeLoader>()

  return (
    <section>
      <h1 className='mb-6 text-2xl font-bold tracking-tight sm:text-3xl'>
        {query ? `Results for “${query}”` : 'Popular games'}
      </h1>
      {games.length > 0 ? (
        <Grid games={games} />
      ) : (
        <p className='rounded-xl border border-dashed border-line py-20 text-center text-muted'>
          No games have been found
        </p>
      )}
    </section>
  )
}
