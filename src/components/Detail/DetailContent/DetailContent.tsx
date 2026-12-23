import { GameDetail, Screenshot } from '@/models/game.model'
import Description from '../Description/Description'
import Gallery from '../Gallery/Gallery'

interface Props {
  game: GameDetail
  screenshots: Screenshot[]
}

export default function DetailContent({ game, screenshots }: Props) {
  const images = new Set(
    [game.background_image, game.background_image_additional, ...screenshots.map(({ image }) => image)].filter(
      (image) => image !== null,
    ),
  )

  return (
    <div className='grid gap-8 lg:grid-cols-12'>
      <div className='min-w-0 lg:col-span-7'>
        <Gallery name={game.name} images={[...images]} />
      </div>
      <div className='lg:col-span-5'>
        <Description text={game.description_raw} />
      </div>
    </div>
  )
}
