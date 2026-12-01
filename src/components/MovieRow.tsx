import { Link } from 'react-router-dom'
import type { Movie } from '../types/movie'
import EmptyState from './EmptyState'
import ErrorMessage from './ErrorMessage'
import Loader from './Loader'
import MovieCard from './MovieCard'

interface MovieRowProps {
  title: string
  eyebrow?: string
  movies: Movie[]
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  viewAllTo?: string
  skeletonCount?: number
}

function MovieRow({
  title,
  eyebrow,
  movies,
  isLoading = false,
  error = null,
  onRetry,
  viewAllTo,
  skeletonCount = 6,
}: MovieRowProps) {
  return (
    <section className="home-row" aria-label={title}>
      <div className="row-heading">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
        </div>

        {viewAllTo && (
          <Link className="row-link" to={viewAllTo}>
            Lihat semua
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        )}
      </div>

      {isLoading && <Loader variant="row" count={skeletonCount} label={`Memuat ${title}…`} />}

      {!isLoading && error && <ErrorMessage message={error} onRetry={onRetry} />}

      {!isLoading && !error && movies.length === 0 && (
        <EmptyState
          title="Belum ada film di bagian ini"
          description="Coba muat ulang halaman beberapa saat lagi."
        />
      )}

      {!isLoading && !error && movies.length > 0 && (
        <div className="row-track">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  )
}

export default MovieRow
