import { Tag } from '@/models/game.model'
import LocalOfferIcon from '@mui/icons-material/LocalOfferOutlined'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'

interface Props {
  tags: Tag[]
}

export default function Tags({ tags }: Props) {
  if (tags.length === 0) return null

  return (
    <section>
      <Typography variant='h2' className='mb-3'>
        Tags
      </Typography>
      <ul className='flex flex-wrap gap-2'>
        {tags.map(({ id, name }) => (
          <li key={id}>
            <Chip icon={<LocalOfferIcon />} label={name} className='px-1' />
          </li>
        ))}
      </ul>
    </section>
  )
}
