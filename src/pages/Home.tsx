import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, Heart, ChevronRight, Play } from 'lucide-react'
import { tmdbAPI, tmdbImage } from '@/services/tmdb'
import { useFavorites } from '@/hooks/useFavorites'
import MovieCard from '@/components/MovieCard'
import type { Movie } from '@/types/movie'

export default function Home() {
  const [trending, setTrending] = useState<Movie[]>([])
  const [popular, setPopular] = useState<Movie[]>([])
  const [topRated, setTopRated] = useState<Movie[]>([])
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const { isFavorite, toggleFavorite } = useFavorites()

  useEffect(() => {
    Promise.all([
      tmdbAPI.getTrending(),
      tmdbAPI.getPopular(),
      tmdbAPI.getTopRated(),
    ])
      .then(([t, p, tr]) => {
        setTrending(t.results.slice(0, 12))
        setPopular(p.results.slice(0, 12))
        setTopRated(tr.results.slice(0, 12))
        setHeroMovie(t.results[0])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading)
    return (
      <div className="flex items-center justify-center" style={{ height: '80vh' }}>
        <div
          className="animate-spin rounded-full border-2 border-t-transparent"
          style={{ width: 40, height: 40, borderColor: '#27272a', borderTopColor: '#f59e0b' }}
        />
      </div>
    )

  return (
    <div>
      {heroMovie && (
        <HeroSection
          movie={heroMovie}
          isFav={isFavorite(heroMovie.id)}
          onToggleFav={() => toggleFavorite(heroMovie)}
        />
      )}
      <MovieRow title="Trending This Week" movies={trending} />
      <MovieGrid title="Popular Movies" movies={popular} />
      <MovieGrid title="Top Rated" movies={topRated} />
    </div>
  )
}

function HeroSection({
  movie,
  isFav,
  onToggleFav,
}: {
  movie: Movie
  isFav: boolean
  onToggleFav: () => void
}) {
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : ''

  return (
    <div className="relative" style={{ height: '75vh', minHeight: 500, overflow: 'hidden' }}>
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
            'linear-gradient(to top, #0a0a0f 0%, rgba(10,10,15,0.6) 50%, rgba(10,10,15,0.3) 100%), linear-gradient(to right, rgba(10,10,15,0.7) 0%, transparent 60%)',
        }}
      />
      <div
        className="relative flex flex-col justify-end px-6 pb-16"
        style={{ height: '100%', maxWidth: 700 }}
      >
        <div
          className="flex items-center gap-2 mb-3 px-3 py-1"
          style={{
            borderRadius: 9999,
            backgroundColor: 'rgba(245,158,11,0.15)',
            width: 'fit-content',
          }}
        >
          <Star size={14} fill="#f59e0b" stroke="#f59e0b" />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#f59e0b' }}>
            {movie.vote_average.toFixed(1)}
          </span>
          <span style={{ fontSize: 12, color: '#4b5563' }}>|</span>
          <span style={{ fontSize: 12, color: '#9ca3af' }}>{year}</span>
        </div>
        <h1
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: 12,
          }}
        >
          {movie.title}
        </h1>
        <p
          style={{
            fontSize: 15,
            color: '#9ca3af',
            lineHeight: 1.6,
            marginBottom: 24,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {movie.overview}
        </p>
        <div className="flex items-center gap-3">
          <Link
            to={`/movie/${movie.id}`}
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold"
            style={{ borderRadius: 8, backgroundColor: '#f59e0b', color: '#0a0a0f' }}
          >
            <Play size={16} fill="#0a0a0f" />
            Watch Trailer
          </Link>
          <button
            onClick={onToggleFav}
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold"
            style={{
              borderRadius: 8,
              backgroundColor: 'rgba(255,255,255,0.08)',
              color: isFav ? '#e11d48' : '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <Heart
              size={16}
              fill={isFav ? '#e11d48' : 'none'}
              stroke={isFav ? '#e11d48' : '#fff'}
            />
            {isFav ? 'In Favorites' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
  )
}

function MovieRow({ title, movies }: { title: string; movies: Movie[] }) {
  return (
    <section className="px-6 py-8">
      <div className="flex items-center justify-between mb-5">
        <h2
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontSize: 28,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.01em',
          }}
        >
          {title}
        </h2>
        <span
          className="flex items-center gap-1 text-sm font-medium"
          style={{ color: '#f59e0b' }}
        >
          View All <ChevronRight size={16} />
        </span>
      </div>
      <div
        className="flex gap-4 overflow-x-auto pb-2"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {movies.map((m) => (
          <div key={m.id} style={{ minWidth: 170, scrollSnapAlign: 'start' }}>
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
    </section>
  )
}

function MovieGrid({ title, movies }: { title: string; movies: Movie[] }) {
  return (
    <section className="px-6 py-8">
      <h2
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontSize: 28,
          fontWeight: 700,
          color: '#fff',
          letterSpacing: '-0.01em',
          marginBottom: 20,
        }}
      >
        {title}
      </h2>
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))' }}
      >
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  )
}
