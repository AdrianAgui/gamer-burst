import { largeImage, thumbnail } from '@/utils/image'
import { useState } from 'react'

interface Props {
  name: string
  images: string[]
}

export default function Gallery({ name, images }: Props) {
  const [selected, setSelected] = useState(0)

  if (images.length === 0) return null

  return (
    <>
      <img
        src={largeImage(images[selected])}
        alt={`${name}, image ${selected + 1} of ${images.length}`}
        className='aspect-video w-full rounded-xl bg-line object-cover'
      />
      <ul className='mt-3 grid grid-cols-4 gap-3 sm:grid-cols-8 lg:grid-cols-4 xl:grid-cols-8'>
        {images.map((image, index) => (
          <li key={image}>
            <button
              type='button'
              aria-label={`Show image ${index + 1}`}
              aria-current={index === selected}
              onClick={() => setSelected(index)}
              className='block w-full cursor-pointer overflow-hidden rounded-lg opacity-60 ring-primary transition hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 aria-[current=true]:opacity-100 aria-[current=true]:ring-2'
            >
              <img src={thumbnail(image)} alt='' className='aspect-video w-full object-cover' />
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
