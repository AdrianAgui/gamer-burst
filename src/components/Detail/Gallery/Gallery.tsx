import { largeImage, thumbnail } from '@/utils/image'
import ButtonBase from '@mui/material/ButtonBase'
import Fade from '@mui/material/Fade'
import { useState } from 'react'
import { TransitionGroup } from 'react-transition-group'

interface Props {
  name: string
  images: string[]
}

export default function Gallery({ name, images }: Props) {
  const [selected, setSelected] = useState(0)

  if (images.length === 0) return null

  const image = images[selected]

  return (
    <>
      <TransitionGroup className='relative aspect-video overflow-hidden rounded-2xl bg-line'>
        <Fade key={image} timeout={400}>
          <img
            src={largeImage(image)}
            alt={`${name}, image ${selected + 1} of ${images.length}`}
            // The thumbnail is already loaded, so it covers the wait for the large image.
            style={{ backgroundImage: `url("${thumbnail(image)}")` }}
            className='absolute inset-0 size-full bg-cover bg-center object-cover'
          />
        </Fade>
      </TransitionGroup>
      <ul className='mt-3 grid grid-cols-4 gap-3 sm:grid-cols-8 lg:grid-cols-4 xl:grid-cols-8'>
        {images.map((thumb, index) => (
          <li key={thumb}>
            <ButtonBase
              aria-label={`Show image ${index + 1}`}
              aria-current={index === selected}
              onClick={() => setSelected(index)}
              className='w-full overflow-hidden rounded-lg opacity-60 ring-primary transition duration-200 hover:opacity-100 focus-visible:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:ring-2 motion-safe:hover:scale-105'
            >
              <img src={thumbnail(thumb)} alt='' className='aspect-video w-full object-cover' />
            </ButtonBase>
          </li>
        ))}
      </ul>
    </>
  )
}
