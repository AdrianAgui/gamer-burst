import { Tag } from '@/models/game.model'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import Chip from '@mui/material/Chip'
import Tooltip from '@mui/material/Tooltip'

interface Props {
  tags: Tag[]
}

export default function Tags({ tags }: Props) {
  if (tags.length === 0) return null

  return (
    <ul aria-label='Tags' className='mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4'>
      {tags.map(({ id, name }) => (
        <li key={id}>
          <Tooltip title={name} arrow>
            <Chip icon={<LocalOfferIcon />} label={name} />
          </Tooltip>
        </li>
      ))}
    </ul>
  )
}
