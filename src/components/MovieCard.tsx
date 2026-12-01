import { Link } from 'react-router-dom'
import { useWatchlist } from '../hooks/useWatchlist'
import type { Movie } from '../types/movie'
import { formatDate, formatRating } from '../utils/format'
import { posterUrl } from '../utils/image'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const poster = posterUrl(movie.posterPath, 'w342')

  // GLOBAL STATE: kartu bisa menambah/menghapus film tanpa membuka detail.
  const { isInWatchlist, addItem, removeItem } = useWatchlist()
  const isSaved = isInWatchlist(movie.id)

  const toggleWatchlist = () => {
    if (isSaved) {
      removeItem(movie.id)
      return
    }

    addItem({
      id: movie.id,
      title: movie.title,
      posterPath: movie.posterPath,
      releaseDate: movie.releaseDate,
      voteAverage: movie.voteAverage,
    })
  }

  const initials = movie.title.slice(0, 2).toUpperCase()
  const watchlistLabel = isSaved
    ? `Hapus ${movie.title} dari watchlist`
    : `Tambah ${movie.title} ke watchlist`

  return (
    <article className="movie-card">
      <Link className="movie-card__link" to={`/film/${movie.id}`}>
        <div className="movie-card__poster">
          {poster ? (
            <img src={poster} alt={`Poster ${movie.title}`} loading="lazy" decoding="async" />
          ) : (
            <span className="poster-fallback" aria-hidden="true">
              {initials}
            </span>
          )}

          <span
            className="movie-card__badge"
            aria-label={`Rating ${formatRating(movie.voteAverage)} dari 10`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="m12 3 2.7 5.7 6.3.9-4.6 4.4 1.1 6.2-5.5-3-5.5 3 1.1-6.2L3 9.6l6.3-.9L12 3Z" />
            </svg>
            {formatRating(movie.voteAverage)}
          </span>

          <div className="movie-card__overlay" aria-hidden="true">
            <span className="movie-card__overlay-cta">
              Lihat detail
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>

        <div className="movie-card__info">
          <h3 className="movie-card__title">{movie.title}</h3>
          <p className="movie-card__meta">
            <span className="meta-date">{formatDate(movie.releaseDate)}</span>
          </p>
        </div>
      </Link>

      {/* Tombol sengaja di luar <Link> agar tidak menjadi tautan bersarang. */}
      <button
        className="movie-card__watchlist"
        type="button"
        aria-pressed={isSaved}
        aria-label={watchlistLabel}
        title={watchlistLabel}
        onClick={toggleWatchlist}
      >
        <svg
          viewBox="0 0 24 24"
          fill={isSaved ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6.5 3.75h11a.75.75 0 0 1 .75.75v15.25L12 15.6l-6.25 4.15V4.5a.75.75 0 0 1 .75-.75Z" />
        </svg>
      </button>
    </article>
  )
}

export default MovieCard
