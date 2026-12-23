import { Tag } from '@/models/game.model'
import LocalOfferIcon from '@mui/icons-material/LocalOfferOutlined'
import Chip from '@mui/material/Chip'

interface Props {
  tags: Tag[]
}

export default function Tags({ tags }: Props) {
  if (tags.length === 0) return null

  return (
    <section>
      <h2 className='mb-3 text-xl font-bold'>Tags</h2>
      <ul className='flex flex-wrap gap-2'>
        {tags.map(({ id, name }) => (
          <li key={id}>
            <Chip icon={<LocalOfferIcon />} label={name} variant='outlined' className='bg-surface px-1' />
          </li>
        ))}
      </ul>
    </section>
  )
}
