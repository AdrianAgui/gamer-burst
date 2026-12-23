import DetailContent from '@/components/Detail/DetailContent/DetailContent'
import DetailHeader from '@/components/Detail/DetailHeader/DetailHeader'
import Tags from '@/components/Detail/Tags/Tags'
import { detailLoader } from '@/loaders'
import Container from '@mui/material/Container'
import { useLoaderData } from 'react-router'

export default function Detail() {
  const { game, screenshots } = useLoaderData<typeof detailLoader>()

  return (
    <article className='p-2 sm:p-8'>
      <Container maxWidth='xl'>
        <DetailHeader
          name={game.name}
          released={game.released}
          rating={game.rating}
          platforms={game.parent_platforms.map(({ platform }) => platform.slug)}
        />
        <DetailContent game={game} screenshots={screenshots} />
        <Tags tags={game.tags} />
      </Container>
    </article>
  )
}
