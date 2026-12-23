import { Game } from '@/models/game.model'
import { thumbnail } from '@/utils/image'
import { formatPrice } from '@/utils/price'
import StarIcon from '@mui/icons-material/StarRounded'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { useRef } from 'react'
import { Link } from 'react-router'
import AddToCart from '../AddToCart/AddToCart'

interface Props {
  game: Game
}

export default function GameCard({ game }: Props) {
  const { id, name, slug, price, rating } = game
  const image = thumbnail(game.background_image)
  const coverRef = useRef<HTMLDivElement>(null)

  return (
    <Card component='article'>
      <CardActionArea component={Link} to={`/game/${slug}/${id}`}>
        <div ref={coverRef} className='relative aspect-video overflow-hidden bg-line'>
          <CardMedia
            component='img'
            image={image}
            alt=''
            loading='lazy'
            className='size-full object-cover object-top'
          />
          <span className='absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/60 py-1 pr-2.5 pl-1.5 text-sm font-semibold text-white backdrop-blur-md'>
            <StarIcon className='text-lg! text-accent' />
            <span className='sr-only'>Rating: </span>
            {rating}
          </span>
        </div>
        <Typography variant='h3' component='h2' noWrap title={name} className='px-4 pt-4'>
          {name}
        </Typography>
      </CardActionArea>
      <div className='flex items-center justify-between px-4 pt-2 pb-4'>
        <span className='text-xl font-bold tabular-nums'>{formatPrice(price)}</span>
        <AddToCart game={{ id, name, price, image }} coverRef={coverRef} />
      </div>
    </Card>
  )
}
