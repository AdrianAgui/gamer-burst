import DetailContent from '@/components/Detail/DetailContent/DetailContent'
import DetailHeader from '@/components/Detail/DetailHeader/DetailHeader'
import Tags from '@/components/Detail/Tags/Tags'
import { detailLoader } from '@/loaders'
import { useLoaderData } from 'react-router'

export default function Detail() {
  const { game, screenshots } = useLoaderData<typeof detailLoader>()

  return (
    // The key resets the gallery and the description when the game changes.
    <article key={game.id} className='flex flex-col gap-8'>
      <DetailHeader
        name={game.name}
        released={game.released}
        rating={game.rating}
        platforms={game.parent_platforms.map(({ platform }) => platform.slug)}
      />
      <DetailContent game={game} screenshots={screenshots} />
      <Tags tags={game.tags} />
    </article>
  )
}
