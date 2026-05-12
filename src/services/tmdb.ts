import type { Movie, MovieDetail } from '@/types/movie'

const API_KEY = 'fb7bb23f03b6994dafc674c074d01761'
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE = 'https://image.tmdb.org/t/p'

export const tmdbImage = {
  poster: (path: string | null, size = 'w500') =>
    path ? `${IMAGE_BASE}/${size}${path}` : '',
  backdrop: (path: string | null, size = 'original') =>
    path ? `${IMAGE_BASE}/${size}${path}` : '',
  profile: (path: string | null, size = 'w200') =>
    path ? `${IMAGE_BASE}/${size}${path}` : '',
}

async function fetchTMDB<T>(endpoint: string): Promise<T> {
  const url = `${BASE_URL}${endpoint}${endpoint.includes('?') ? '&' : '?'}api_key=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`TMDB Error: ${res.status}`)
  return res.json()
}

export const tmdbAPI = {
  getTrending: () => fetchTMDB<{ results: Movie[] }>('/trending/movie/week'),
  getPopular: (page = 1) => fetchTMDB<{ results: Movie[] }>(`/movie/popular?page=${page}`),
  getTopRated: (page = 1) => fetchTMDB<{ results: Movie[] }>(`/movie/top_rated?page=${page}`),
  searchMovies: (query: string, page = 1) =>
    fetchTMDB<{ results: Movie[] }>(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`),
  getMovieDetails: (id: number) =>
    fetchTMDB<MovieDetail>(`/movie/${id}?append_to_response=videos,credits`),
}
