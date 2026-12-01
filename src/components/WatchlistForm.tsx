import { useState } from 'react'
import { validateWatchlistNote } from '../utils/validation'
import { useWatchlist } from '../hooks/useWatchlist'

export default function WatchlistForm() {
  const { addItem, removeItem } = useWatchlist()
  const [draft, setDraft] = useState<{ movieId: number | null; note: string; rating: number | null }>({
    movieId: null,
    note: '',
    rating: null,
  })

  const [errors, setErrors] = useState<{
    movieId: string | null
    note: string | null
    rating: string | null
  }>({ movieId: null, note: null, rating: null })

  const [isSaved, setIsSaved] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const validate = () => {
    const result = validateWatchlistNote(draft.movieId, draft.note, draft.rating)
    setErrors({
      movieId: result.fields.movie ?? null,
      note: result.fields.note ?? null,
      rating: result.fields.rating ?? null,
    })
    return result.valid
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    addItem({
      id: draft.movieId ?? 0,
      title: '',
      posterPath: null,
      releaseDate: '1970-01-01',
      voteAverage: 0,
    })
    setDraft({ movieId: null, note: '', rating: null })
    setErrors({ movieId: null, note: null, rating: null })
    setIsSaved(true)
    setStatusMessage('Catatan berhasil disimpan.')
  }

  const handleCancel = () => {
    setDraft({ movieId: null, note: '', rating: null })
    setErrors({ movieId: null, note: null, rating: null })
    setIsSaved(false)
    setStatusMessage(null)
  }

  const handleToggle = () => {
    if (isSaved) {
      removeItem(draft.movieId ?? 0)
      setIsSaved(false)
      setStatusMessage('Film dihapus dari watchlist.')
    } else {
      addItem({
        id: draft.movieId ?? 0,
        title: '',
        posterPath: null,
        releaseDate: '1970-01-01',
        voteAverage: 0,
      })
      setIsSaved(true)
      setStatusMessage('Film ditambahkan ke watchlist.')
    }
  }

  return (
    <form className="watchlist-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field field--form">
          <label className="field__label" htmlFor="watchlist-movie">
            Film
          </label>
          <select
            id="watchlist-movie"
            className="input"
            value={draft.movieId ?? ''}
            onChange={(e) => {
              const value = Number(e.target.value)
              setDraft((prev) => ({ ...prev, movieId: value === 0 ? null : value }))
            }}
          >
            <option value="">Pilih film</option>
            <option value="1">Film 1</option>
            <option value="2">Film 2</option>
            <option value="3">Film 3</option>
          </select>
          {errors.movieId && (
            <div className="error-message" role="alert">
              {errors.movieId}
            </div>
          )}
        </div>

        <div className="field field--form">
          <label className="field__label" htmlFor="watchlist-rating">
            Rating pribadi (1–10)
          </label>
          <div className="rating-input">
            <input
              id="watchlist-rating"
              type="number"
              className="input"
              min="1"
              max="10"
              step="1"
              value={draft.rating ?? ''}
              onChange={(e) => setDraft((prev) => ({ ...prev, rating: e.target.value === '' ? null : Number(e.target.value) }))}
              placeholder="Isi angka"
            />
          </div>
          {errors.rating && (
            <div className="error-message" role="alert">{errors.rating}</div>
          )}
        </div>

        <div className="field field--form form-grid__full">
          <label className="field__label" htmlFor="watchlist-note">
            Catatan pribadi
          </label>
          <textarea
            id="watchlist-note"
            className="input"
            value={draft.note}
            onChange={(e) => setDraft((prev) => ({ ...prev, note: e.target.value }))}
            placeholder="Catat perhatian, rating, atau cerita singkat…"
            rows={5}
          />
          {errors.note && (
            <div className="error-message" role="alert">{errors.note}</div>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="button button--primary">
          Simpan catatan
        </button>
        <button type="button" className="button button--secondary" onClick={handleCancel}>
          Batal
        </button>
        <button type="button" className="button button--ghost" onClick={handleToggle}>
          {isSaved ? 'Hapus' : 'Simpan'}
        </button>
        {statusMessage && (
          <div className="form-status" role="status" aria-live="polite">
            {statusMessage}
          </div>
        )}
      </div>
    </form>
  )
}
