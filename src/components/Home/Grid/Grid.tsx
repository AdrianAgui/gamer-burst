import { Game } from '@/models/game.model'
import GameCard from '../GameCard/GameCard'

interface Props {
  games: Game[]
}

export default function Grid({ games }: Props) {
  return (
    <ul className='grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-5 sm:gap-6'>
      {games.map((game) => (
        <li key={game.id}>
          <GameCard game={game} />
        </li>
      ))}
    </ul>
  )
}
