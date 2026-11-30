import { useMemo } from 'react'
import { discoverMovies, searchMovies, sortMovies } from '../services/movieService'
import type { Movie, MovieListParams } from '../types/movie'
import { useDebounce } from './useDebounce'
import { useFetch } from './useFetch'

export interface MovieListResult {
  movies: Movie[]
  page: number
  totalPages: number
  totalResults: number
  isLoading: boolean
  error: string | null
  retry: () => void
  isSearchMode: boolean
  filtersAppliedClientSide: boolean
}

/**
 * CUSTOM HOOK: menyatukan pencarian, filter genre, sorting, dan pagination.
 * - Tanpa kata kunci -> /discover/movie (genre & sorting dikerjakan server).
 * - Dengan kata kunci -> /search/movie, lalu genre & sorting disaring di browser
 *   karena endpoint pencarian TMDB tidak menerima parameter tersebut.
 */
export function useMovies({
  query,
  genreId,
  sortBy,
  page,
}: MovieListParams): MovieListResult {
  const debouncedQuery = useDebounce(query.trim(), 400)
  const isSearchMode = debouncedQuery.length > 0

  const state = useFetch(
    (signal) =>
      isSearchMode
        ? searchMovies(debouncedQuery, page, signal)
        : discoverMovies({ page, genreId, sortBy }, signal),
    [debouncedQuery, isSearchMode, genreId, sortBy, page],
  )

  const filtersAppliedClientSide = isSearchMode && (genreId !== null || sortBy !== 'popularity.desc')

  const data = state.data

  const movies = useMemo(() => {
    if (!data) return []
    if (!isSearchMode) return data.results

    const filtered = genreId === null
      ? data.results
      : data.results.filter((movie) => movie.genreIds.includes(genreId))

    return sortMovies(filtered, sortBy)
  }, [data, genreId, isSearchMode, sortBy])

  return {
    movies,
    page: data?.page ?? page,
    totalPages: data?.totalPages ?? 0,
    totalResults: data?.totalResults ?? 0,
    isLoading: state.isLoading,
    error: state.error,
    retry: state.retry,
    isSearchMode,
    filtersAppliedClientSide,
  }
}
