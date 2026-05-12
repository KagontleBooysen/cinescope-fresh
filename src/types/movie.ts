export interface Movie {
  id: number
  title: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  release_date: string
  vote_average: number
  vote_count: number
  genre_ids: number[]
  popularity: number
}

export interface MovieDetail extends Movie {
  tagline: string
  runtime: number
  genres: { id: number; name: string }[]
  videos: { results: Video[] }
  credits: { cast: CastMember[] }
  budget: number
  revenue: number
  status: string
  homepage: string
}

export interface Video {
  id: string
  key: string
  name: string
  site: string
  type: string
}

export interface CastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
}
