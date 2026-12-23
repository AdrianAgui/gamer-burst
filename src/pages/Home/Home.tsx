import Grid from '@/components/Home/Grid/Grid'
import { homeLoader } from '@/loaders'
import Typography from '@mui/material/Typography'
import { useLoaderData } from 'react-router'

export default function Home() {
  const { games, query } = useLoaderData<typeof homeLoader>()

  return (
    <section>
      <Typography variant='h1' className='mb-6'>
        {query ? `Results for “${query}”` : 'Popular games'}
      </Typography>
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
