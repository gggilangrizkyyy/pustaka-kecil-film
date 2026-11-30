import { getMovieDetail } from '../services/movieService'
import type { MovieDetail } from '../types/movie'
import { useFetch } from './useFetch'

export interface MovieDetailResult {
  movie: MovieDetail | null
  isLoading: boolean
  error: string | null
  retry: () => void
  isValidId: boolean
}

/**
 * CUSTOM HOOK: membaca detail satu film berdasarkan id dari URL.
 * id yang bukan angka positif tidak dikirim ke TMDB sama sekali.
 */
export function useMovieDetail(id: string | undefined): MovieDetailResult {
  const numericId = Number(id)
  const isValidId = Number.isInteger(numericId) && numericId > 0

  const state = useFetch(
    (signal) => getMovieDetail(numericId, signal),
    [numericId],
    { enabled: isValidId },
  )

  return {
    movie: state.data,
    isLoading: state.isLoading,
    error: state.error,
    retry: state.retry,
    isValidId,
  }
}
