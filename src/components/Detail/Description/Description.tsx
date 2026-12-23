import Button from '@mui/material/Button'
import { useState } from 'react'

/** Shorter descriptions fit next to the gallery without a toggle. */
const COLLAPSE_FROM = 700

interface Props {
  text: string
}

export default function Description({ text }: Props) {
  const [expanded, setExpanded] = useState(false)
  const isLong = text.length > COLLAPSE_FROM

  if (!text) return null

  return (
    <section>
      <h2 className='mb-3 text-xl font-bold'>About the game</h2>
      <p className={`leading-relaxed whitespace-pre-line text-muted ${isLong && !expanded ? 'line-clamp-12' : ''}`}>
        {text}
      </p>
      {isLong && (
        <Button className='mt-2 -ml-2' aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show less' : 'Read more'}
        </Button>
      )}
    </section>
  )
}
