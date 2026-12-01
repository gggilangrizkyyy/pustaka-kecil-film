import Button from './Button'
import { useWatchlist } from '../hooks/useWatchlist'
import type { Movie } from '../types/movie'
import { formatCount, formatRating, truncate } from '../utils/format'
import { backdropUrl, posterUrl } from '../utils/image'

interface HeroBannerProps {
  movie: Movie | null
  isLoading?: boolean
}

const FALLBACK_OVERVIEW =
  'Jelajahi katalog film, simpan tontonan ke watchlist, dan tulis catatan pribadi — semuanya dalam satu tempat.'

function HeroBanner({ movie, isLoading = false }: HeroBannerProps) {
  // GLOBAL STATE: film unggulan bisa langsung disimpan ke watchlist.
  const { isInWatchlist, addItem, removeItem } = useWatchlist()
  const isSaved = movie ? isInWatchlist(movie.id) : false

  const toggleWatchlist = () => {
    if (!movie) return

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

  const backdrop = movie
    ? (backdropUrl(movie.backdropPath, 'w1280') ?? posterUrl(movie.posterPath, 'w500'))
    : null

  // Satu kata terakhir ditebalkan agar judul punya aksen tegas.
  const titleWords = movie ? movie.title.trim().split(/\s+/) : []
  const lastWord = titleWords.length > 0 ? titleWords[titleWords.length - 1] : ''
  const leadWords = titleWords.slice(0, -1).join(' ')

  const year = movie?.releaseDate ? movie.releaseDate.slice(0, 4) : ''
  const overview = movie?.overview?.trim()
    ? truncate(movie.overview, 220)
    : FALLBACK_OVERVIEW

  return (
    <section className="hero-banner" aria-label="Film pilihan minggu ini">
      <div className="hero-banner__backdrop" aria-hidden="true">
        {backdrop && <img src={backdrop} alt="" />}
      </div>
      <div className="hero-banner__scrim" aria-hidden="true" />

      <div className="container hero-banner__inner">
        <div className="hero-banner__content">
          {isLoading ? (
            <div className="hero-skeleton" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          ) : (
            <>
              <p className="eyebrow">Pilihan minggu ini</p>

              {movie ? (
                <h1 className="hero-banner__title">
                  {leadWords} <strong>{lastWord}</strong>
                </h1>
              ) : (
                <h1 className="hero-banner__title">
                  Temukan film <strong>berikutnya</strong>
                </h1>
              )}

              <p className="hero-banner__overview">{overview}</p>

              {movie && (
                <ul className="hero-banner__facts">
                  {year && <li>{year}</li>}
                  {movie.voteCount > 0 && (
                    <li className="is-rating">★ {formatRating(movie.voteAverage)}</li>
                  )}
                  {movie.voteCount > 0 && <li>{formatCount(movie.voteCount)} ulasan</li>}
                </ul>
              )}

              <div className="button-row">
                {movie ? (
                  <>
                    <Button to={`/film/${movie.id}`}>Lihat detail</Button>
                    <button
                      className="button button--secondary"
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
                      {isSaved ? 'Tersimpan di watchlist' : 'Tambah ke watchlist'}
                    </button>
                  </>
                ) : (
                  <>
                    <Button to="/film">Jelajahi katalog</Button>
                    <Button to="/watchlist" variant="secondary">
                      Buka watchlist
                    </Button>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
