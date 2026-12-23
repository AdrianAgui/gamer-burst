import { Game, GameDetail, GameResponse, ListResponse, Screenshot } from '@/models/game.model'
import { priceFromName } from '@/utils/price'

const API_URL = 'https://api.rawg.io/api'
// Any key used from the browser ships in the bundle, so this one is public by design.
const API_KEY = 'da10a141f8d0480aa81560708559dea0'

const CATALOG_SIZE = 40
const SEARCH_SIZE = 10

async function get<T>(path: string, params: Record<string, string>, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${API_URL}${path}?${new URLSearchParams({ key: API_KEY, ...params })}`, { signal })

  if (!response.ok) {
    const statusText = response.status === 404 ? 'Game not found' : 'The game catalog is not available right now'
    throw new Response(null, { status: response.status, statusText })
  }

  return response.json()
}

const isListable = (game: GameResponse): game is GameResponse & { background_image: string } =>
  Boolean(game.background_image && game.rating)

export async function getGames(query: string, signal: AbortSignal): Promise<Game[]> {
  const params: Record<string, string> = query
    ? { search: query, page_size: `${SEARCH_SIZE}` }
    : { page_size: `${CATALOG_SIZE}` }
  const { results } = await get<ListResponse<GameResponse>>('/games', params, signal)

  return results.filter(isListable).map((game) => ({ ...game, price: priceFromName(game.name) }))
}

export const getGame = (id: string, signal: AbortSignal) =>
  get<GameDetail>(`/games/${encodeURIComponent(id)}`, {}, signal)

export async function getScreenshots(id: string, signal: AbortSignal): Promise<Screenshot[]> {
  const { results } = await get<ListResponse<Screenshot>>(`/games/${encodeURIComponent(id)}/screenshots`, {}, signal)
  return results
}
