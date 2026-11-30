import { getGenres } from '../services/movieService'
import type { Genre } from '../types/movie'
import { useFetch } from './useFetch'

/**
 * CUSTOM HOOK: daftar genre TMDB untuk isi dropdown filter.
 * Daftarnya jarang berubah, jadi cukup diambil sekali per pemasangan komponen.
 */
export function useGenres() {
  const state = useFetch<Genre[]>((signal) => getGenres(signal), [])

  return {
    genres: state.data ?? [],
    isLoading: state.isLoading,
    error: state.error,
    retry: state.retry,
  }
}
