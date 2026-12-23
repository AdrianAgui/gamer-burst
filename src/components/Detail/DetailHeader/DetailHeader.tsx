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
    <header className='flex flex-col lg:flex-row justify-between items-center'>
      <div className='flex flex-col'>
        <Typography
          component='h1'
          sx={{ fontSize: 32, fontWeight: 'bold', lineHeight: 1 }}
          className='text-center lg:text-start'
        >
          {name}
        </Typography>
        {released && (
          <Typography sx={{ mt: 2, fontSize: 18, fontWeight: 'bold' }}>
            Launched in <time dateTime={released}>{new Date(released).toLocaleDateString('es-ES')}</time>
          </Typography>
        )}
      </div>

      <div className='flex flex-col xs:flex-row justify-between lg:justify-end items-center mt-4 lg:mt-0'>
        <div className='flex items-center'>
          <Typography component='span' sx={{ fontSize: 24, fontWeight: 'bold' }} className='hidden sm:block'>
            {rating}
          </Typography>
          <Rating className='ml-3 mr-8' value={rating} precision={0.5} size='large' readOnly />
        </div>
        <div className='flex items-center mr-5 gap-x-1 mt-3 xs:mt-0'>
          <Platforms platforms={platforms} />
        </div>
      </div>
    </header>
  )
}
