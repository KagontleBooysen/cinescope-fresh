import { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search as SearchIcon, X, Film } from 'lucide-react'
import { tmdbAPI } from '@/services/tmdb'
import MovieCard from '@/components/MovieCard'
import type { Movie } from '@/types/movie'

export default function Search() {
  const [sp, setSP] = useSearchParams()
  const initialQuery = sp.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(!!initialQuery)
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null)

  const performSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setMovies([])
      setHasSearched(false)
      return
    }
    setLoading(true)
    setHasSearched(true)
    try {
      const res = await tmdbAPI.searchMovies(q.trim())
      setMovies(res.results)
    } catch {
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      if (query) {
        setSP({ q: query })
        performSearch(query)
      } else {
        setSP({})
        setMovies([])
        setHasSearched(false)
      }
    }, 300)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query, performSearch, setSP])

  useEffect(() => {
    if (initialQuery) performSearch(initialQuery)
  }, [initialQuery, performSearch])

  return (
    <div className="px-6 pt-24 pb-12">
      <div className="max-w-2xl mx-auto mb-10">
        <div
          className="flex items-center gap-3 px-5"
          style={{
            height: 56,
            borderRadius: 12,
            backgroundColor: '#1e1e28',
            border: '1px solid #27272a',
          }}
        >
          <SearchIcon size={20} style={{ color: '#4b5563', flexShrink: 0 }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies..."
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 16, color: '#fff' }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ color: '#4b5563' }}>
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div
            className="animate-spin rounded-full border-2 border-t-transparent"
            style={{ width: 36, height: 36, borderColor: '#27272a', borderTopColor: '#f59e0b' }}
          />
        </div>
      ) : !hasSearched ? (
        <EmptyState
          icon={<Film size={36} style={{ color: '#f59e0b', opacity: 0.5 }} />}
          title="Start Typing to Discover"
          desc="Search for movies by title, actor, or genre."
        />
      ) : movies.length === 0 ? (
        <EmptyState
          title="No Results Found"
          desc="Try a different search term or check your spelling."
        />
      ) : (
        <div>
          <p className="mb-5" style={{ fontSize: 14, color: '#9ca3af' }}>
            Found {movies.length} results for &quot;{query}&quot;
          </p>
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))' }}
          >
            {movies.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function EmptyState({
  icon,
  title,
  desc,
}: {
  icon?: React.ReactNode
  title: string
  desc: string
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {icon && (
        <div
          className="flex items-center justify-center mb-6"
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            backgroundColor: 'rgba(245,158,11,0.08)',
          }}
        >
          {icon}
        </div>
      )}
      <h3
        style={{
          fontFamily: "'Outfit',sans-serif",
          fontSize: 22,
          fontWeight: 600,
          color: '#fff',
          marginBottom: 8,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 14,
          color: '#4b5563',
          maxWidth: 300,
          textAlign: 'center',
        }}
      >
        {desc}
      </p>
    </div>
  )
}
