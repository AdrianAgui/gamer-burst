import Rating from '@mui/material/Rating'
import Typography from '@mui/material/Typography'
import Platforms from '../Platforms/Platforms'

interface Props {
  name: string
  released: string | null
  rating: number
  platforms: string[]
}

export default function DetailHeader({ name, released, rating, platforms }: Props) {
  return (
    <header className='flex flex-col justify-between gap-4 lg:flex-row lg:items-end'>
      <div>
        <Typography variant='h1' className='text-balance'>
          {name}
        </Typography>
        {released && (
          <p className='mt-2 text-muted'>
            Launched in <time dateTime={released}>{new Date(released).toLocaleDateString('es-ES')}</time>
          </p>
        )}
      </div>

      <div className='flex flex-wrap items-center gap-x-6 gap-y-3'>
        <div className='flex items-center gap-2'>
          <span className='text-2xl font-bold tabular-nums'>{rating}</span>
          <Rating value={rating} precision={0.5} size='large' readOnly className='text-accent' />
        </div>
        <div className='flex items-center gap-2'>
          <Platforms platforms={platforms} />
        </div>
      </div>
    </header>
  )
}
