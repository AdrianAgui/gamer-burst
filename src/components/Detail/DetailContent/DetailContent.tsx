import { GameDetail, Screenshot } from '@/models/game.model'
import { largeImage } from '@/utils/image'
import Typography from '@mui/material/Typography'
import Screenshots from '../Screenshots/Screenshots'

interface Props {
  game: GameDetail
  screenshots: Screenshot[]
}

export default function DetailContent({ game, screenshots }: Props) {
  const images = [game.background_image, game.background_image_additional].filter((image) => image !== null)

  return (
    <div className='flex flex-col lg:flex-row gap-5 w-full mt-4 sm:mt-10'>
      <section className='w-full lg:w-7/12'>
        <Screenshots name={game.name} screenshots={screenshots} />
      </section>

      <section className='flex flex-col items-center w-full lg:w-5/12'>
        {images.map((image) => (
          <img key={image} src={largeImage(image)} alt='' className='h-[200px] w-[550px] object-cover' />
        ))}
        <div tabIndex={0} className='overflow-auto h-[200px] mt-4 p-1'>
          <Typography className='whitespace-pre-line'>{game.description_raw}</Typography>
        </div>
      </section>
    </div>
  )
}
