import { useParams } from 'react-router-dom'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import { useMovieDetail } from '../hooks/useMovieDetail'
import { formatDate, formatRating, formatRuntime, truncate } from '../utils/format'
import { posterUrl } from '../utils/image'

function MovieDetail() {
  // DYNAMIC ROUTE: id diambil dari URL /film/:id.
  const { id } = useParams()
  const { movie, isLoading, error, retry, isValidId } = useMovieDetail(id)

  const poster = movie ? posterUrl(movie.posterPath, 'w500') : null

  return (
    <section className="page container">
      <div className="detail-header">
        <Button to="/film" variant="ghost">
          ← Kembali ke daftar film
        </Button>
      </div>

      {!isValidId && (
        <EmptyState
          title="ID film tidak valid"
          description="Alamat yang Anda buka tidak memuat nomor film yang bisa dibaca."
          action={<Button to="/film">Cari film lain</Button>}
        />
      )}

      {isValidId && isLoading && <Loader variant="detail" label="Memuat detail film…" />}

      {isValidId && !isLoading && error && (
        <ErrorMessage message={error} onRetry={retry} />
      )}

      {isValidId && !isLoading && !error && movie && (
        <>
          <h1>{movie.title}</h1>
          <p className="page-description">{movie.tagline || movie.originalTitle}</p>

          <div className="detail-grid">
            <div className="poster-block poster-block--large">
              {poster ? (
                <img src={poster} alt={`Poster ${movie.title}`} />
              ) : (
                <span className="poster-fallback">ME</span>
              )}
            </div>
            <div className="panel detail-body">
              <ul className="detail-facts">
                <li>Rilis {formatDate(movie.releaseDate)}</li>
                <li>Durasi {formatRuntime(movie.runtime)}</li>
                <li>Rating ★ {formatRating(movie.voteAverage)}</li>
                <li>{movie.genres.map((genre) => genre.name).join(', ')}</li>
              </ul>
              <p>{truncate(movie.overview, 600)}</p>
              <Button to="/watchlist" variant="secondary">
                Buka watchlist
              </Button>
            </div>
          </div>
        </>
      )}

      {isValidId && !isLoading && !error && !movie && (
        <EmptyState
          title="Film tidak ditemukan"
          description="Data film ini tidak tersedia di TMDB."
          action={<Button to="/film">Kembali ke katalog</Button>}
        />
      )}
    </section>
  )
}

export default MovieDetail
