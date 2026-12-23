import { Screenshot } from '@/models/game.model'
import { largeImage, thumbnail } from '@/utils/image'
import { useState } from 'react'

interface Props {
  name: string
  screenshots: Screenshot[]
}

export default function Screenshots({ name, screenshots }: Props) {
  const [selected, setSelected] = useState(0)

  if (screenshots.length === 0) return null

  return (
    <>
      <img
        src={largeImage(screenshots[selected].image)}
        alt={`${name}, screenshot ${selected + 1} of ${screenshots.length}`}
        className='w-full aspect-video object-cover'
      />
      <ul className='grid grid-cols-6 gap-2 mt-2'>
        {screenshots.map(({ id, image }, index) => (
          <li key={id}>
            <button
              type='button'
              aria-label={`Show screenshot ${index + 1}`}
              aria-current={index === selected}
              onClick={() => setSelected(index)}
              className='block w-full cursor-pointer opacity-60 hover:opacity-100 aria-[current=true]:opacity-100'
            >
              <img src={thumbnail(image)} alt='' className='w-full aspect-video object-cover' />
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
