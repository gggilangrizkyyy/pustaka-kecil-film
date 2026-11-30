import { useState } from 'react'
import { useParams } from 'react-router-dom'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import { useMovieDetail } from '../hooks/useMovieDetail'
import { useWatchlist } from '../hooks/useWatchlist'
import { formatCount, formatDate, formatRating, formatRuntime, truncate } from '../utils/format'
import { posterUrl } from '../utils/image'

const OVERVIEW_PREVIEW_LENGTH = 320

function MovieDetail() {
  // DYNAMIC ROUTE: id dibaca dari URL /film/:id.
  const { id } = useParams()
  const { movie, isLoading, error, retry, isValidId } = useMovieDetail(id)

  // GLOBAL STATE: status simpan dan aksi watchlist berasal dari Context.
  const { addItem, removeItem, getItem } = useWatchlist()

  // LOCAL STATE: membuka/menutup sinopsis panjang.
  const [isOverviewExpanded, setIsOverviewExpanded] = useState(false)

  if (!isValidId) {
    return (
      <section className="page container">
        <div className="detail-header">
          <Button to="/film" variant="ghost">
            ← Kembali ke daftar film
          </Button>
        </div>
        <EmptyState
          title="ID film tidak valid"
          description="Alamat yang Anda buka tidak memuat nomor film yang bisa dibaca."
          action={<Button to="/film">Cari film lain</Button>}
        />
      </section>
    )
  }

  if (isLoading) {
    return (
      <section className="page container">
        <div className="detail-header">
          <Button to="/film" variant="ghost">
            ← Kembali ke daftar film
          </Button>
        </div>
        <Loader variant="detail" label="Memuat detail film…" />
      </section>
    )
  }

  if (error) {
    return (
      <section className="page container">
        <div className="detail-header">
          <Button to="/film" variant="ghost">
            ← Kembali ke daftar film
          </Button>
        </div>
        <ErrorMessage message={error} onRetry={retry} />
      </section>
    )
  }

  if (!movie) {
    return (
      <section className="page container">
        <EmptyState
          title="Film tidak ditemukan"
          description="Data film ini tidak tersedia di TMDB."
          action={<Button to="/film">Kembali ke katalog</Button>}
        />
      </section>
    )
  }

  const savedItem = getItem(movie.id)
  const isSaved = Boolean(savedItem)
  const poster = posterUrl(movie.posterPath, 'w500')
  const overview = movie.overview || 'Sinopsis belum tersedia untuk film ini.'
  const canCollapse = overview.length > OVERVIEW_PREVIEW_LENGTH
  const visibleOverview =
    canCollapse && !isOverviewExpanded
      ? truncate(overview, OVERVIEW_PREVIEW_LENGTH)
      : overview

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

  return (
    <section className="page container">
      <div className="detail-header">
        <Button to="/film" variant="ghost">
          ← Kembali ke daftar film
        </Button>
      </div>

      <article className="detail-layout">
        <div className="poster-block poster-block--large">
          {poster ? (
            <img src={poster} alt={`Poster ${movie.title}`} />
          ) : (
            <span className="poster-fallback">ME</span>
          )}
        </div>

        <div className="detail-content">
          <p className="eyebrow">{movie.status || 'Detail film'}</p>
          <h1>{movie.title}</h1>
          {movie.tagline && <p className="detail-tagline">“{movie.tagline}”</p>}

          <ul className="detail-facts">
            <li>{formatDate(movie.releaseDate)}</li>
            <li>{formatRuntime(movie.runtime)}</li>
            <li>★ {formatRating(movie.voteAverage)} dari 10</li>
            <li>{formatCount(movie.voteCount)} ulasan</li>
          </ul>

          <ul className="genre-chips" aria-label="Genre film">
            {movie.genres.map((genre) => (
              <li key={genre.id}>{genre.name}</li>
            ))}
          </ul>

          <div className="detail-overview">
            <h2>Sinopsis</h2>
            <p>{visibleOverview}</p>
            {canCollapse && (
              <button
                className="button button--ghost"
                type="button"
                aria-expanded={isOverviewExpanded}
                onClick={() => setIsOverviewExpanded((expanded) => !expanded)}
              >
                {isOverviewExpanded ? 'Ringkas sinopsis' : 'Selengkapnya'}
              </button>
            )}
          </div>

          <div className="button-row">
            <button
              className={isSaved ? 'button button--secondary' : 'button button--primary'}
              type="button"
              aria-pressed={isSaved}
              onClick={toggleWatchlist}
            >
              {isSaved ? 'Hapus dari watchlist' : 'Tambah ke watchlist'}
            </button>
            {isSaved && (
              <Button to="/watchlist" variant="ghost">
                Tulis catatan
              </Button>
            )}
            {movie.homepage && (
              <Button href={movie.homepage} variant="ghost">
                Situs resmi
              </Button>
            )}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {isSaved
              ? `${movie.title} ada di watchlist.`
              : `${movie.title} tidak ada di watchlist.`}
          </p>

          {savedItem && (savedItem.note || savedItem.rating !== null) && (
            <div className="note-preview">
              <p className="note-preview__title">Catatan saya</p>
              {savedItem.rating !== null && (
                <p className="note-preview__rating">Rating pribadi: {savedItem.rating}/10</p>
              )}
              {savedItem.note && <p>{savedItem.note}</p>}
            </div>
          )}
        </div>
      </article>
    </section>
  )
}

export default MovieDetail
