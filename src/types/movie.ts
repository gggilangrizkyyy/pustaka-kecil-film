// Tipe data film yang dipakai seluruh aplikasi.
// Bentuknya camelCase agar komponen tidak bergantung pada format balasan TMDB.

export interface Movie {
  id: number
  title: string
  originalTitle: string
  overview: string
  posterPath: string | null
  backdropPath: string | null
  releaseDate: string
  voteAverage: number
  voteCount: number
  popularity: number
  genreIds: number[]
}

export interface Genre {
  id: number
  name: string
}

export interface MovieDetail extends Movie {
  runtime: number | null
  tagline: string
  status: string
  homepage: string | null
  genres: Genre[]
}

export interface PaginatedResponse<T> {
  page: number
  results: T[]
  totalPages: number
  totalResults: number
}

export type SortOption =
  | 'popularity.desc'
  | 'vote_average.desc'
  | 'vote_count.desc'
  | 'primary_release_date.desc'

// Parameter pencarian yang dikirim ke layer service.
export interface MovieQuery {
  page?: number
  genreId?: number | null
  sortBy?: SortOption
  query?: string
}

// Nilai filter yang dibaca halaman dari URL.
export interface MovieListParams {
  query: string
  genreId: number | null
  sortBy: SortOption
  page: number
}
