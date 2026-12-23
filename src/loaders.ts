import { getGame, getGames, getScreenshots } from '@/api/rawg'
import { Screenshot } from '@/models/game.model'
import { LoaderFunctionArgs } from 'react-router'

export async function homeLoader({ request }: LoaderFunctionArgs) {
  const query = new URL(request.url).searchParams.get('q')?.trim() ?? ''
  return { query, games: await getGames(query, request.signal) }
}

export async function detailLoader({ params, request }: LoaderFunctionArgs) {
  const id = params.id ?? ''
  const [game, screenshots] = await Promise.all([
    getGame(id, request.signal),
    // The page is still useful without screenshots.
    getScreenshots(id, request.signal).catch((): Screenshot[] => []),
  ])
  return { game, screenshots }
}

export function notFoundLoader(): never {
  throw new Response(null, { status: 404, statusText: 'Page not found' })
}
