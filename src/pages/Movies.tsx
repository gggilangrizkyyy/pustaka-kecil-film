import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import GenreFilter from '../components/GenreFilter'
import Loader from '../components/Loader'
import MovieGrid from '../components/MovieGrid'
import Pagination from '../components/Pagination'
import SearchBar from '../components/SearchBar'
import SortSelect from '../components/SortSelect'
import { useGenres } from '../hooks/useGenres'
import { useMovies } from '../hooks/useMovies'
import { SORT_OPTIONS } from '../services/movieService'
import type { SortOption } from '../types/movie'

const DEFAULT_SORT: SortOption = 'popularity.desc'

const isSortOption = (value: string | null): value is SortOption =>
  SORT_OPTIONS.some((option) => option.value === value)

type ParamPatch = Record<string, string | number | null>

function Movies() {
  // URL STATE: q, genre, sort, dan page disimpan di alamat sehingga bisa
  // di-refresh, dibagikan, dan dilacak oleh tombol back/forward browser.
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') ?? ''

  const genreParam = Number(searchParams.get('genre'))
  const genreId = Number.isInteger(genreParam) && genreParam > 0 ? genreParam : null

  const sortParam = searchParams.get('sort')
  const sortBy = isSortOption(sortParam) ? sortParam : DEFAULT_SORT

  const pageParam = Number(searchParams.get('page'))
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1

  const updateParams = useCallback(
    (patch: ParamPatch, options: { replace?: boolean } = {}) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)

          for (const [key, value] of Object.entries(patch)) {
            if (value === null || value === '') next.delete(key)
            else next.set(key, String(value))
          }

          return next
        },
        { replace: options.replace ?? false },
      )
    },
    [setSearchParams],
  )

  const { genres, isLoading: isGenresLoading } = useGenres()
  const {
    movies,
    totalPages,
    totalResults,
    isLoading,
    error,
    retry,
    isSearchMode,
    filtersAppliedClientSide,
  } = useMovies({ query, genreId, sortBy, page })

  // Setiap perubahan filter mengembalikan pengguna ke halaman pertama.
  const handleQueryChange = (value: string) =>
    updateParams({ q: value, page: null }, { replace: true })
  const handleGenreChange = (value: number | null) =>
    updateParams({ genre: value, page: null })
  const handleSortChange = (value: SortOption) =>
    updateParams({ sort: value === DEFAULT_SORT ? null : value, page: null })
  const handlePageChange = (value: number) =>
    updateParams({ page: value <= 1 ? null : value })

  const hasActiveFilters =
    query !== '' || genreId !== null || sortBy !== DEFAULT_SORT || page !== 1

  return (
    <section className="page container">
      <div className="page-header">
        <p className="eyebrow">Katalog film</p>
        <h1>
          Daftar <strong>Film</strong>
        </h1>
        <p className="page-description">
          Cari film, saring berdasarkan genre, urutkan sesuai keinginan, lalu
          pindah halaman. Semua filter tersimpan di URL.
        </p>
      </div>

      <div className="panel movie-toolbar">
        <SearchBar value={query} onChange={handleQueryChange} />
        <GenreFilter
          genres={genres}
          value={genreId}
          onChange={handleGenreChange}
          isLoading={isGenresLoading}
        />
        <SortSelect value={sortBy} onChange={handleSortChange} />
        <button
          className="button button--ghost toolbar-reset"
          type="button"
          disabled={!hasActiveFilters}
          onClick={() => setSearchParams(new URLSearchParams())}
        >
          Reset filter
        </button>
      </div>

      <div className="result-summary" role="status" aria-live="polite">
        <p className="result-summary__count">
          {isLoading ? (
            'Memuat film…'
          ) : (
            <>
              <strong>{totalResults.toLocaleString('id-ID')}</strong> film ditemukan
              {isSearchMode ? ` untuk “${query.trim()}”` : ''}.
            </>
          )}
        </p>
        {filtersAppliedClientSide && (
          <p className="result-note">
            Endpoint pencarian TMDB tidak menerapkan genre dan urutan, jadi
            keduanya disaring di browser pada hasil halaman ini.
          </p>
        )}
      </div>

      <h2 className="sr-only">Hasil daftar film</h2>

      {isLoading && <Loader label="Memuat daftar film…" />}

      {!isLoading && error && <ErrorMessage message={error} onRetry={retry} />}

      {!isLoading && !error && movies.length === 0 && (
        <EmptyState
          title="Tidak ada film yang cocok"
          description="Coba kata kunci lain, longgarkan filter genre, atau kembali ke halaman pertama."
          action={
            <button
              className="button button--secondary"
              type="button"
              onClick={() => setSearchParams(new URLSearchParams())}
            >
              Bersihkan filter
            </button>
          }
        />
      )}

      {!isLoading && !error && movies.length > 0 && (
        <>
          <MovieGrid movies={movies} />
          <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </>
      )}
    </section>
  )
}

export default Movies
