// Semua endpoint film TMDB dikumpulkan di sini.
// Komponen dan hook tidak pernah memanggil fetch langsung.

import type {
  Genre,
  Movie,
  MovieDetail,
  MovieQuery,
  PaginatedResponse,
  SortOption,
} from '../types/movie'
import { tmdbRequest } from './api'

interface RawMovie {
  id: number
  title: string
  original_title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  popularity: number
  genre_ids: number[]
}

interface RawMoviePage {
  page: number
  results: RawMovie[]
  total_pages: number
  total_results: number
}

interface RawMovieDetail extends RawMovie {
  runtime: number | null
  tagline: string
  status: string
  homepage: string | null
  genres: Genre[]
}

interface RawGenreList {
  genres: Genre[]
}

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popularity.desc', label: 'Paling populer' },
  { value: 'vote_average.desc', label: 'Rating tertinggi' },
  { value: 'vote_count.desc', label: 'Paling banyak diulas' },
  { value: 'primary_release_date.desc', label: 'Rilis terbaru' },
]

const mapMovie = (raw: RawMovie): Movie => ({
  id: raw.id,
  title: raw.title,
  originalTitle: raw.original_title,
  overview: raw.overview,
  posterPath: raw.poster_path,
  backdropPath: raw.backdrop_path,
  releaseDate: raw.release_date,
  voteAverage: raw.vote_average,
  voteCount: raw.vote_count,
  popularity: raw.popularity,
  genreIds: raw.genre_ids,
})

const mapPage = (raw: RawMoviePage): PaginatedResponse<Movie> => ({
  page: raw.page,
  results: raw.results.map(mapMovie),
  totalPages: raw.total_pages,
  totalResults: raw.total_results,
})

export async function getTrending(signal?: AbortSignal): Promise<Movie[]> {
  const data = await tmdbRequest<RawMoviePage>('/trending/movie/week', {}, signal)
  return data.results.map(mapMovie)
}

export async function getUpcoming(signal?: AbortSignal): Promise<Movie[]> {
  const data = await tmdbRequest<RawMoviePage>(
    '/movie/upcoming',
    { region: 'ID' },
    signal,
  )
  return data.results.map(mapMovie)
}

export async function discoverMovies(
  query: MovieQuery = {},
  signal?: AbortSignal,
): Promise<PaginatedResponse<Movie>> {
  const sortBy = query.sortBy ?? 'popularity.desc'

  const data = await tmdbRequest<RawMoviePage>(
    '/discover/movie',
    {
      page: query.page ?? 1,
      sort_by: sortBy,
      include_adult: false,
      with_genres: query.genreId,
      // Urutan rating tanpa ambang batas akan memunculkan film sepi ulasan.
      'vote_count.gte': sortBy === 'vote_average.desc' ? 300 : undefined,
    },
    signal,
  )

  return mapPage(data)
}

export async function searchMovies(
  text: string,
  page = 1,
  signal?: AbortSignal,
): Promise<PaginatedResponse<Movie>> {
  const data = await tmdbRequest<RawMoviePage>(
    '/search/movie',
    {
      query: text,
      page,
      include_adult: false,
    },
    signal,
  )

  return mapPage(data)
}

export async function getMovieDetail(
  id: number,
  signal?: AbortSignal,
): Promise<MovieDetail> {
  const data = await tmdbRequest<RawMovieDetail>(`/movie/${id}`, {}, signal)

  return {
    ...mapMovie(data),
    runtime: data.runtime,
    tagline: data.tagline,
    status: data.status,
    homepage: data.homepage,
    genres: data.genres,
  }
}

export async function getGenres(signal?: AbortSignal): Promise<Genre[]> {
  const data = await tmdbRequest<RawGenreList>('/genre/movie/list', {}, signal)
  return data.genres
}

// TMDB tidak bisa menerapkan genre & sorting client-side pada hasil /search/movie,
// jadi dua hal itu diurutkan ulang di browser.
export function sortMovies(movies: Movie[], sortBy: SortOption): Movie[] {
  const sorted = [...movies]

  switch (sortBy) {
    case 'vote_average.desc':
      return sorted.sort(
        (a, b) => b.voteAverage - a.voteAverage || b.voteCount - a.voteCount,
      )
    case 'vote_count.desc':
      return sorted.sort((a, b) => b.voteCount - a.voteCount)
    case 'primary_release_date.desc':
      return sorted.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
    case 'popularity.desc':
    default:
      return sorted.sort((a, b) => b.popularity - a.popularity)
  }
}
