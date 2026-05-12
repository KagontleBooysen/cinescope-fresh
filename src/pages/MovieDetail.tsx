import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Star,
  Heart,
  Clock,
  Calendar,
  ExternalLink,
  ChevronLeft,
  Users,
} from 'lucide-react'
import { tmdbAPI, tmdbImage } from '@/services/tmdb'
import { useFavorites } from '@/hooks/useFavorites'
import type { MovieDetail as MD } from '@/types/movie'

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>()
  const [movie, setMovie] = useState<MD | null>(null)
  const [loading, setLoading] = useState(true)
  const { isFavorite, toggleFavorite } = useFavorites()

  useEffect(() => {
    if (!id) return
    setLoading(true)
    tmdbAPI
      .getMovieDetails(Number(id))
      .then((d) => {
        setMovie(d)
        setLoading(false)
      })
      .catch(() => setLoading(false))
    window.scrollTo(0, 0)
  }, [id])

  if (loading)
    return (
      <div className="flex items-center justify-center" style={{ height: '80vh' }}>
        <div
          className="animate-spin rounded-full border-2 border-t-transparent"
          style={{ width: 40, height: 40, borderColor: '#27272a', borderTopColor: '#f59e0b' }}
        />
      </div>
    )

  if (!movie)
    return (
      <div className="flex flex-col items-center justify-center" style={{ height: '80vh' }}>
        <p style={{ fontSize: 18, color: '#9ca3af' }}>Movie not found</p>
        <Link to="/" className="mt-4 text-sm" style={{ color: '#f59e0b' }}>
          Go back home
        </Link>
      </div>
    )

  const fav = isFavorite(movie.id)
  const trailer = movie.videos?.results?.find(
    (v) => v.type === 'Trailer' && v.site === 'YouTube'
  )
  const trailerUrl = trailer
    ? `https://www.youtube.com/watch?v=${trailer.key}`
    : null
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : 'N/A'
  const hours = Math.floor(movie.runtime / 60)
  const mins = movie.runtime % 60

  return (
    <div>
      <div className="relative" style={{ height: '70vh', minHeight: 450 }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${tmdbImage.backdrop(movie.backdrop_path)})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #0a0a0f 0%, rgba(10,10,15,0.7) 50%, rgba(10,10,15,0.4) 100%), linear-gradient(to right, rgba(10,10,15,0.8) 0%, transparent 55%)',
          }}
        />
        <div className="relative px-6 pt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium"
            style={{
              borderRadius: 8,
              backgroundColor: 'rgba(255,255,255,0.08)',
              color: '#9ca3af',
            }}
          >
            <ChevronLeft size={16} />
            Back
          </Link>
        </div>
        <div
          className="relative flex flex-col md:flex-row items-start gap-6 md:gap-10 px-6"
          style={{ marginTop: 'auto', paddingBottom: 32 }}
        >
          <div
            className="hidden md:block flex-shrink-0"
            style={{
              width: 200,
              borderRadius: 12,
              overflow: 'hidden',
              boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
            }}
          >
            <img
              src={tmdbImage.poster(movie.poster_path)}
              alt={movie.title}
              className="w-full"
              style={{ aspectRatio: '2/3', objectFit: 'cover' }}
            />
          </div>
          <div className="flex-1" style={{ maxWidth: 600 }}>
            <h1
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: 700,
                color: '#fff',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                marginBottom: 8,
              }}
            >
              {movie.title}
            </h1>
            {movie.tagline && (
              <p
                style={{
                  fontSize: 15,
                  fontStyle: 'italic',
                  color: '#9ca3af',
                  marginBottom: 12,
                }}
              >
                &quot;{movie.tagline}&quot;
              </p>
            )}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <div className="flex items-center gap-1.5">
                <Star size={18} fill="#f59e0b" stroke="#f59e0b" />
                <span style={{ fontSize: 16, fontWeight: 700, color: '#f59e0b' }}>
                  {movie.vote_average.toFixed(1)}
                </span>
                <span style={{ fontSize: 13, color: '#4b5563' }}>
                  ({movie.vote_count.toLocaleString()} votes)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={14} style={{ color: '#4b5563' }} />
                <span style={{ fontSize: 13, color: '#9ca3af' }}>{year}</span>
              </div>
              {movie.runtime > 0 && (
                <div className="flex items-center gap-1.5">
                  <Clock size={14} style={{ color: '#4b5563' }} />
                  <span style={{ fontSize: 13, color: '#9ca3af' }}>
                    {hours}h {mins}m
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
              {movie.genres?.map((g) => (
                <span
                  key={g.id}
                  className="px-3 py-1 text-xs font-medium"
                  style={{
                    borderRadius: 9999,
                    backgroundColor: 'rgba(245,158,11,0.1)',
                    color: '#f59e0b',
                    border: '1px solid rgba(245,158,11,0.2)',
                  }}
                >
                  {g.name}
                </span>
              ))}
            </div>
            <p
              style={{
                fontSize: 15,
                color: '#9ca3af',
                lineHeight: 1.7,
                marginBottom: 24,
              }}
            >
              {movie.overview}
            </p>
            <div className="flex items-center gap-3">
              {trailerUrl && (
                <a
                  href={trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                  style={{
                    borderRadius: 8,
                    backgroundColor: '#f59e0b',
                    color: '#0a0a0f',
                  }}
                >
                  <ExternalLink size={16} />
                  Watch Trailer
                </a>
              )}
              <button
                onClick={() => toggleFavorite(movie)}
                className="flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                style={{
                  borderRadius: 8,
                  backgroundColor: fav
                    ? 'rgba(225,29,72,0.15)'
                    : 'rgba(255,255,255,0.08)',
                  color: fav ? '#e11d48' : '#fff',
                  border: fav
                    ? '1px solid rgba(225,29,72,0.3)'
                    : '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <Heart
                  size={16}
                  fill={fav ? '#e11d48' : 'none'}
                  stroke={fav ? '#e11d48' : 'currentColor'}
                />
                {fav ? 'Remove from Favorites' : 'Add to Favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {movie.credits?.cast && movie.credits.cast.length > 0 && (
        <div className="px-6 py-10">
          <div className="flex items-center gap-2 mb-6">
            <Users size={20} style={{ color: '#f59e0b' }} />
            <h2
              style={{
                fontFamily: "'Outfit',sans-serif",
                fontSize: 24,
                fontWeight: 700,
                color: '#fff',
              }}
            >
              Cast
            </h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {movie.credits.cast.slice(0, 12).map((actor) => (
              <div key={actor.id} className="flex-shrink-0" style={{ width: 120 }}>
                <div
                  className="overflow-hidden mb-2"
                  style={{
                    borderRadius: 10,
                    aspectRatio: '2/3',
                    backgroundColor: '#1e1e28',
                  }}
                >
                  <img
                    src={tmdbImage.profile(actor.profile_path)}
                    alt={actor.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#fff',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {actor.name}
                </p>
                <p
                  style={{
                    fontSize: 12,
                    color: '#4b5563',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {actor.character}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
