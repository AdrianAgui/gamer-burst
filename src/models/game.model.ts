/** Subset of the RAWG API that the app uses. See https://api.rawg.io/docs */
interface NamedEntity {
  id: number
  name: string
  slug: string
}

export type Tag = NamedEntity

export interface ParentPlatform {
  platform: NamedEntity
}

export interface GameResponse extends NamedEntity {
  background_image: string | null
  rating: number
}

export interface Game extends GameResponse {
  background_image: string
  price: number
}

export interface GameDetail extends GameResponse {
  background_image_additional: string | null
  description_raw: string
  released: string | null
  parent_platforms: ParentPlatform[]
  tags: Tag[]
}

export interface Screenshot {
  id: number
  image: string
}

export interface ListResponse<T> {
  count: number
  results: T[]
}
