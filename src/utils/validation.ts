// Validasi form catatan watchlist.
// Dipisah agar bisa diuji tanpa React dan dipakai ulang di berbagai tempat.

export interface ValidationResult {
  valid: boolean
  fields: Record<string, string>
}

export interface WatchlistNoteInput {
  movieId: number | null
  note: string
  rating: number | null
}

export function validateWatchlistNote(
  movieId: number | null,
  note: string,
  rating: number | null,
): ValidationResult {
  const fields: Record<string, string> = {}

  if (!movieId || movieId <= 0) {
    fields.movie = 'Film wajib dipilih.'
  }

  const trimmed = note.trim()
  if (trimmed.length === 0) {
    fields.note = 'Catatan wajib diisi 10–500 karakter.'
  } else if (trimmed.length < 10 || trimmed.length > 500) {
    fields.note = 'Catatan harus 10–500 karakter.'
  }

  if (rating === null || rating === undefined) {
    fields.rating = 'Rating harus bilangan bulat 1–10.'
  } else if (
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 10
  ) {
    fields.rating = 'Rating harus bilangan bulat 1–10.'
  }

  return {
    valid: Object.keys(fields).length === 0,
    fields,
  }
}

// Bantuan untuk tes yang meminta interface sedikit berbeda.
export function validateWatchlistItem(
  draft: { id: number; title: string },
  note: string,
  rating: number | null,
): ValidationResult {
  return validateWatchlistNote(draft.id, note, rating)
}