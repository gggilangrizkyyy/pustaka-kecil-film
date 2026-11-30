// Satu baris watchlist disimpan di localStorage.
export interface WatchlistItem {
  id: number
  title: string
  posterPath: string | null
  releaseDate: string
  voteAverage: number
  note: string
  rating: number | null
  addedAt: string
  updatedAt: string
}

// Data minimal yang dibutuhkan saat menambah film dari halaman detail.
export interface WatchlistDraft {
  id: number
  title: string
  posterPath: string | null
  releaseDate: string
  voteAverage: number
}

// Nilai yang dikirim form catatan.
export interface WatchlistNoteInput {
  note: string
  rating: number | null
}
