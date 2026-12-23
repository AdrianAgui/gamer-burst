import { Game } from '@/models/game.model'
import GameCard from '../GameCard/GameCard'

interface Props {
  games: Game[]
}

export default function Grid({ games }: Props) {
  return (
    <ul className='flex flex-wrap justify-center items-center gap-8'>
      {games.map((game) => (
        <li key={game.id} className='flex flex-col items-center'>
          <GameCard game={game} />
        </li>
      ))}
    </ul>
  )
}
