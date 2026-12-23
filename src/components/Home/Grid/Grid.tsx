import { Game } from '@/models/game.model'
import Grow from '@mui/material/Grow'
import GameCard from '../GameCard/GameCard'
import { gridClassName } from './gridClassName'

const STAGGER_MS = 45
/** The cards below the first screen do not need to wait longer. */
const MAX_STAGGERED = 10

interface Props {
  games: Game[]
}

export default function Grid({ games }: Props) {
  return (
    <ul className={gridClassName}>
      {games.map((game, index) => (
        <Grow
          key={game.id}
          in
          timeout={450}
          style={{ transitionDelay: `${Math.min(index, MAX_STAGGERED) * STAGGER_MS}ms` }}
        >
          <li>
            <GameCard game={game} />
          </li>
        </Grow>
      ))}
    </ul>
  )
}
