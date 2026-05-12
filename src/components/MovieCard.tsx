import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'
import { tmdbImage } from '@/services/tmdb'
import { useFavorites } from '@/hooks/useFavorites'
import type { Movie } from '@/types/movie'

export default function MovieCard({ movie }: { movie: Movie }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const fav = isFavorite(movie.id)
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : 'N/A'

  return (
    <div className="group relative">
      <Link to={`/movie/${movie.id}`} className="block">
        <div
          className="relative overflow-hidden transition-all duration-250"
          style={{
            borderRadius: 8,
            aspectRatio: '2/3',
            backgroundColor: '#1e1e28',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.04)'
            e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.6)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.4)'
          }}
        >
          <img
            src={tmdbImage.poster(movie.poster_path)}
            alt={movie.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1"
            style={{
              borderRadius: 6,
              backgroundColor: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(4px)',
            }}
          >
            <Star size={12} fill="#f59e0b" stroke="#f59e0b" />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#f59e0b' }}>
              {movie.vote_average.toFixed(1)}
            </span>
          </div>
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-end p-3 transition-opacity duration-250"
            style={{
              background:
                'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)',
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#9ca3af',
                  marginBottom: 2,
                }}
              >
                {year}
              </p>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#fff',
                  lineHeight: 1.3,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {movie.title}
              </p>
            </div>
          </div>
        </div>
      </Link>
      <button
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          toggleFavorite(movie)
        }}
        className="absolute bottom-2 right-2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          backgroundColor: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(4px)',
        }}
      >
        <Heart
          size={16}
          fill={fav ? '#e11d48' : 'none'}
          stroke={fav ? '#e11d48' : '#fff'}
        />
      </button>
    </div>
  )
}
