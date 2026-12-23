import { Game } from '@/models/game.model'
import { thumbnail } from '@/utils/image'
import { formatPrice } from '@/utils/price'
import StarIcon from '@mui/icons-material/StarRounded'
import { Link } from 'react-router'
import UnitSelector from '../UnitSelector/UnitSelector'

interface Props {
  game: Game
}

export default function GameCard({ game }: Props) {
  const { id, name, slug, price, rating } = game

  return (
    <article className='group overflow-hidden rounded-xl border border-line bg-surface transition duration-200 focus-within:border-primary hover:-translate-y-1 hover:border-primary hover:shadow-lg motion-reduce:transform-none'>
      <Link to={`/game/${slug}/${id}`} className='block outline-none'>
        <div className='relative aspect-video overflow-hidden bg-line'>
          <img
            src={thumbnail(game.background_image)}
            alt=''
            loading='lazy'
            className='size-full object-cover object-top transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none'
          />
          <span className='absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/70 py-1 pr-2.5 pl-1.5 text-sm font-semibold text-white'>
            <StarIcon className='text-lg! text-accent' />
            <span className='sr-only'>Rating: </span>
            {rating}
          </span>
        </div>
        <h2 title={name} className='truncate px-4 pt-4 text-lg font-semibold group-hover:text-primary'>
          {name}
        </h2>
      </Link>
      <div className='flex items-center justify-between px-4 pt-2 pb-4'>
        <span className='text-xl font-bold tabular-nums'>{formatPrice(price)}</span>
        <UnitSelector game={{ id, name, price }} />
      </div>
    </article>
  )
}
