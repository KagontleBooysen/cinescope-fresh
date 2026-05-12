import { Link, useLocation } from 'react-router-dom'
import { Search, Heart, Clapperboard } from 'lucide-react'
import { useFavorites } from '@/hooks/useFavorites'

export default function Header() {
  const location = useLocation()
  const { favorites } = useFavorites()
  const isActive = (path: string) => location.pathname === path

  const navItem = (label: string, path: string) => (
    <Link
      key={path}
      to={path}
      className="px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg"
      style={{
        color: isActive(path) ? '#f59e0b' : '#9ca3af',
        backgroundColor: isActive(path) ? 'rgba(245,158,11,0.08)' : 'transparent',
      }}
    >
      {label}
    </Link>
  )

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6"
      style={{
        height: 64,
        backgroundColor: 'rgba(10,10,15,0.9)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(62,77,100,0.3)',
      }}
    >
      <Link to="/" className="flex items-center gap-2.5">
        <Clapperboard size={24} style={{ color: '#f59e0b' }} />
        <span
          style={{
            fontFamily: "'Outfit',sans-serif",
            fontSize: 22,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.02em',
          }}
        >
          CINESCOPE
        </span>
      </Link>

      <nav className="hidden md:flex items-center gap-1">
        {navItem('Home', '/')}
        {navItem('Search', '/search')}
        {navItem('Favorites', '/favorites')}
      </nav>

      <div className="flex items-center gap-3">
        <Link
          to="/search"
          className="flex items-center justify-center"
          style={{
            width: 38,
            height: 38,
            borderRadius: 8,
            backgroundColor: 'rgba(255,255,255,0.05)',
            color: '#9ca3af',
          }}
        >
          <Search size={18} />
        </Link>
        <Link
          to="/favorites"
          className="flex items-center justify-center relative"
          style={{
            width: 38,
            height: 38,
            borderRadius: 8,
            backgroundColor: isActive('/favorites')
              ? 'rgba(225,29,72,0.12)'
              : 'rgba(255,255,255,0.05)',
            color: isActive('/favorites') ? '#e11d48' : '#9ca3af',
          }}
        >
          <Heart size={18} />
          {favorites.length > 0 && (
            <span
              className="absolute -top-1 -right-1 flex items-center justify-center rounded-full"
              style={{
                width: 18,
                height: 18,
                backgroundColor: '#e11d48',
                color: '#fff',
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              {favorites.length}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}
