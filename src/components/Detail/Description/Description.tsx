import Button from '@mui/material/Button'
import Collapse from '@mui/material/Collapse'
import Typography from '@mui/material/Typography'
import { useState } from 'react'

/** Shorter descriptions fit next to the gallery without a toggle. */
const COLLAPSE_FROM = 700
const COLLAPSED_HEIGHT = 300

interface Props {
  text: string
}

export default function Description({ text }: Props) {
  const isLong = text.length > COLLAPSE_FROM
  const [expanded, setExpanded] = useState(!isLong)

  if (!text) return null

  return (
    <section>
      <Typography variant='h2' className='mb-3'>
        About the game
      </Typography>
      <Collapse in={expanded} collapsedSize={isLong ? COLLAPSED_HEIGHT : 0} timeout='auto'>
        <p
          className={`leading-relaxed whitespace-pre-line text-muted ${expanded ? '' : 'mask-b-from-[180px] mask-b-to-[300px]'}`}
        >
          {text}
        </p>
      </Collapse>
      {isLong && (
        <Button className='mt-2 -ml-2' aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show less' : 'Read more'}
        </Button>
      )}
    </section>
  )
}
