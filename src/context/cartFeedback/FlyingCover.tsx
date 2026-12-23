import Box from '@mui/material/Box'
import Portal from '@mui/material/Portal'
import { keyframes } from '@mui/material/styles'

const DURATION_MS = 650
const LANDING_SIZE = 28

export interface Flight {
  key: number
  image: string
  from: DOMRect
  to: DOMRect
}

const flyAcross = keyframes({
  to: { transform: 'translateX(var(--fly-x))' },
})

const flyUp = keyframes({
  '70%': { opacity: 1 },
  to: { transform: 'translateY(var(--fly-y)) scale(var(--fly-scale))', opacity: 0.2 },
})

interface Props {
  flight: Flight
  onLanded: () => void
}

/** Each axis has its own easing, which bends the path into an arc. */
export default function FlyingCover({ flight: { image, from, to }, onLanded }: Props) {
  const path = {
    '--fly-x': `${to.x + to.width / 2 - (from.x + from.width / 2)}px`,
    '--fly-y': `${to.y + to.height / 2 - (from.y + from.height / 2)}px`,
    '--fly-scale': LANDING_SIZE / from.width,
  }

  return (
    <Portal>
      <Box
        aria-hidden
        onAnimationEnd={(event) => event.target === event.currentTarget && onLanded()}
        style={{ left: from.x, top: from.y, width: from.width, height: from.height, ...path }}
        sx={{
          position: 'fixed',
          zIndex: 'tooltip',
          pointerEvents: 'none',
          animation: `${flyAcross} ${DURATION_MS}ms cubic-bezier(0.3, 0, 0.7, 1) forwards`,
        }}
      >
        <Box
          component='img'
          src={image}
          alt=''
          sx={{
            width: 1,
            height: 1,
            objectFit: 'cover',
            objectPosition: 'top',
            borderRadius: 4,
            boxShadow: 12,
            animation: `${flyUp} ${DURATION_MS}ms cubic-bezier(0.5, 0, 0.9, 0.7) forwards`,
          }}
        />
      </Box>
    </Portal>
  )
}
