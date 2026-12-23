import { Game } from '@/models/game.model'
import { thumbnail } from '@/utils/image'
import { formatPrice } from '@/utils/price'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import UnitSelector from '../UnitSelector/UnitSelector'

interface Props {
  game: Game
}

export default function GameCard({ game }: Props) {
  const { id, name, slug, price, rating } = game

  return (
    <Card className='w-[380px]'>
      <CardActionArea component={Link} to={`/game/${slug}/${id}`}>
        <CardMedia
          component='img'
          image={thumbnail(game.background_image)}
          alt=''
          className='h-[150px] object-cover object-top'
          loading='lazy'
        />
        <Typography variant='h5' component='h2' className='px-4 pt-4 truncate hover:underline'>
          {name}
        </Typography>
      </CardActionArea>
      <div className='flex justify-between items-center p-4 pb-6'>
        <span>{rating}⭐</span>
        <UnitSelector game={{ id, name, price }} />
        <Typography variant='h5' component='span' sx={{ fontWeight: 'bold' }}>
          {formatPrice(price)}
        </Typography>
      </div>
    </Card>
  )
}
