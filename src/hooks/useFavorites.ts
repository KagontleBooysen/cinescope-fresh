import { useState, useCallback, useEffect } from 'react'
import type { Movie } from '@/types/movie'

const STORAGE_KEY = 'cinescope_favorites'

function loadFavorites(): Movie[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function saveFavorites(favs: Movie[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favs))
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Movie[]>(loadFavorites)

  useEffect(() => {
    saveFavorites(favorites)
  }, [favorites])

  const isFavorite = useCallback(
    (id: number) => favorites.some((f) => f.id === id),
    [favorites]
  )

  const toggleFavorite = useCallback((movie: Movie) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === movie.id)
      if (exists) return prev.filter((f) => f.id !== movie.id)
      return [...prev, movie]
    })
  }, [])

  return { favorites, isFavorite, toggleFavorite }
}
