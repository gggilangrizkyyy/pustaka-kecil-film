import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import { useMovies } from '../hooks/useMovies'

function Movies() {
  const { movies, isLoading, error, retry } = useMovies({
    query: '',
    genreId: null,
    sortBy: 'popularity.desc',
    page: 1,
  })

  return (
    <section className="page container">
      <div className="page-header">
        <p className="eyebrow">Katalog film</p>
        <h1>Daftar Film</h1>
        <p className="page-description">
          Jelajahi film populer dari TMDB. Pencarian, filter genre, sorting, dan
          pagination akan tersimpan di URL.
        </p>
      </div>

      {isLoading && <Loader label="Memuat daftar film…" />}

      {!isLoading && error && <ErrorMessage message={error} onRetry={retry} />}

      {!isLoading && !error && movies.length === 0 && (
        <EmptyState
          title="Tidak ada film untuk ditampilkan"
          description="Coba ubah kata kunci atau filter genre."
        />
      )}

      {!isLoading && !error && movies.length > 0 && (
        <div className="movie-grid">
          {movies.map((movie) => (
            <article className="placeholder-card" key={movie.id}>
              <div className="poster-block" />
              <p className="movie-card__title">{movie.title}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Movies
