import { useState, type ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import { useMovieDetail } from '../hooks/useMovieDetail'
import { useWatchlist } from '../hooks/useWatchlist'
import { formatCount, formatDate, formatRating, formatRuntime, truncate } from '../utils/format'
import { backdropUrl, posterUrl } from '../utils/image'

const OVERVIEW_PREVIEW_LENGTH = 320

/**
 * Kerangka halaman detail untuk state memuat, gagal, dan data tidak valid:
 * latar polos dengan tombol kembali, tanpa backdrop film.
 */
function DetailShell({ children }: { children: ReactNode }) {
  return (
    <section className="page page--detail">
      <div className="detail-hero detail-hero--plain">
        <div className="detail-hero__scrim" aria-hidden="true" />

        <div className="container">
          <div className="detail-header">
            <Button to="/film" variant="ghost">
              ← Kembali ke daftar film
            </Button>
          </div>

          {children}
        </div>
      </div>
    </section>
  )
}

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
      <DetailShell>
        <EmptyState
          title="ID film tidak valid"
          description="Alamat yang Anda buka tidak memuat nomor film yang bisa dibaca."
          action={<Button to="/film">Cari film lain</Button>}
        />
      </DetailShell>
    )
  }

  if (isLoading) {
    return (
      <DetailShell>
        <Loader variant="detail" label="Memuat detail film…" />
      </DetailShell>
    )
  }

  if (error) {
    return (
      <DetailShell>
        <ErrorMessage message={error} onRetry={retry} />
      </DetailShell>
    )
  }

  if (!movie) {
    return (
      <DetailShell>
        <EmptyState
          title="Film tidak ditemukan"
          description="Data film ini tidak tersedia di TMDB."
          action={<Button to="/film">Kembali ke katalog</Button>}
        />
      </DetailShell>
    )
  }

  const savedItem = getItem(movie.id)
  const isSaved = Boolean(savedItem)
  const poster = posterUrl(movie.posterPath, 'w500')
  const backdrop = backdropUrl(movie.backdropPath, 'w1280')
  const overview = movie.overview || 'Sinopsis belum tersedia untuk film ini.'
  const canCollapse = overview.length > OVERVIEW_PREVIEW_LENGTH
  const visibleOverview =
    canCollapse && !isOverviewExpanded
      ? truncate(overview, OVERVIEW_PREVIEW_LENGTH)
      : overview

  // Judul dibuat uppercase oleh CSS; satu kata terakhir ditebalkan.
  const titleWords = movie.title.trim().split(/\s+/)
  const lastWord = titleWords[titleWords.length - 1]
  const leadWords = titleWords.slice(0, -1).join(' ')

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
    <section className="page page--detail">
      <div className="detail-hero">
        <div className="detail-hero__backdrop" aria-hidden="true">
          {backdrop && <img src={backdrop} alt="" />}
        </div>
        <div className="detail-hero__scrim" aria-hidden="true" />

        <div className="container">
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
              <h1>
                {leadWords} <strong>{lastWord}</strong>
              </h1>
              {movie.tagline && <p className="detail-tagline">“{movie.tagline}”</p>}

              <ul className="detail-facts">
                <li>{formatDate(movie.releaseDate)}</li>
                <li>{formatRuntime(movie.runtime)}</li>
                {movie.voteCount > 0 && (
                  <li className="is-rating">★ {formatRating(movie.voteAverage)} / 10</li>
                )}
                {movie.voteCount > 0 && <li>{formatCount(movie.voteCount)} ulasan</li>}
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
                    className="button button--ghost detail-overview__toggle"
                    type="button"
                    aria-expanded={isOverviewExpanded}
                    onClick={() => setIsOverviewExpanded((expanded) => !expanded)}
                  >
                    {isOverviewExpanded ? 'Ringkas sinopsis' : 'Selengkapnya'}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={isOverviewExpanded ? 'm18 15-6-6-6 6' : 'm6 9 6 6 6-6'} />
                    </svg>
                  </button>
                )}
              </div>

              <div className="button-row detail-actions">
                <button
                  className={isSaved ? 'button button--secondary' : 'button button--primary'}
                  type="button"
                  aria-pressed={isSaved}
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
        </div>
      </div>
    </section>
  )
}

export default MovieDetail
