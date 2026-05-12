import { Link } from 'react-router-dom'
import { Heart, Film } from 'lucide-react'
import { useFavorites } from '@/hooks/useFavorites'
import MovieCard from '@/components/MovieCard'

export default function Favorites() {
  const { favorites } = useFavorites()

  if (favorites.length === 0) {
    return (
      <div className="px-6 pt-28 pb-12">
        <h1
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontSize: 32,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.02em',
            marginBottom: 32,
          }}
        >
          My Favorites
        </h1>
        <div className="flex flex-col items-center justify-center py-20">
          <div
            className="flex items-center justify-center mb-6"
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              backgroundColor: 'rgba(225,29,72,0.08)',
            }}
          >
            <Heart size={36} style={{ color: '#e11d48', opacity: 0.4 }} />
          </div>
          <h3
            style={{
              fontFamily: "'Outfit',sans-serif",
              fontSize: 22,
              fontWeight: 600,
              color: '#fff',
              marginBottom: 8,
            }}
          >
            No Favorites Yet
          </h3>
          <p
            style={{
              fontSize: 14,
              color: '#4b5563',
              maxWidth: 300,
              textAlign: 'center',
              marginBottom: 24,
            }}
          >
            Start exploring and heart your favorite movies to see them here.
          </p>
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold"
            style={{ borderRadius: 8, backgroundColor: '#f59e0b', color: '#0a0a0f' }}
          >
            <Film size={16} />
            Browse Movies
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="px-6 pt-28 pb-12">
      <div className="flex items-center gap-3 mb-8">
        <Heart size={28} fill="#e11d48" stroke="#e11d48" />
        <h1
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontSize: 32,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.02em',
          }}
        >
          My Favorites
        </h1>
        <span
          className="px-2.5 py-0.5 text-sm font-semibold"
          style={{
            borderRadius: 9999,
            backgroundColor: 'rgba(245,158,11,0.15)',
            color: '#f59e0b',
          }}
        >
          {favorites.length}
        </span>
      </div>
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))' }}
      >
        {favorites.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  )
}
