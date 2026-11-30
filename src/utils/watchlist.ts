// Logika watchlist murni (tanpa React) agar mudah diuji dan dipakai ulang.
import type {
  WatchlistDraft,
  WatchlistItem,
  WatchlistNoteInput,
} from '../types/watchlist'

export const WATCHLIST_STORAGE_KEY = 'movie-explorer-watchlist-v1'

export function createWatchlistItem(
  draft: WatchlistDraft,
  now: string = new Date().toISOString(),
): WatchlistItem {
  return {
    id: draft.id,
    title: draft.title,
    posterPath: draft.posterPath,
    releaseDate: draft.releaseDate,
    voteAverage: draft.voteAverage,
    note: '',
    rating: null,
    addedAt: now,
    updatedAt: now,
  }
}

export function upsertWatchlistItem(
  items: WatchlistItem[],
  item: WatchlistItem,
): WatchlistItem[] {
  const exists = items.some((current) => current.id === item.id)

  if (!exists) return [item, ...items]

  // Film yang sama tidak boleh dobel; metadata diperbarui, catatan dipertahankan.
  return items.map((current) =>
    current.id === item.id
      ? {
          ...current,
          title: item.title,
          posterPath: item.posterPath,
          releaseDate: item.releaseDate,
          voteAverage: item.voteAverage,
        }
      : current,
  )
}

export function removeWatchlistItem(
  items: WatchlistItem[],
  id: number,
): WatchlistItem[] {
  return items.filter((item) => item.id !== id)
}

export function updateWatchlistNote(
  items: WatchlistItem[],
  id: number,
  input: WatchlistNoteInput,
  now: string = new Date().toISOString(),
): WatchlistItem[] {
  return items.map((item) =>
    item.id === id
      ? { ...item, note: input.note, rating: input.rating, updatedAt: now }
      : item,
  )
}

const isWatchlistItem = (value: unknown): value is WatchlistItem => {
  if (typeof value !== 'object' || value === null) return false

  const candidate = value as Partial<WatchlistItem>

  return typeof candidate.id === 'number' && typeof candidate.title === 'string'
}

export function readWatchlist(raw: string | null): WatchlistItem[] {
  if (!raw) return []

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(isWatchlistItem).map((item) => ({
      id: item.id,
      title: item.title,
      posterPath: item.posterPath ?? null,
      releaseDate: item.releaseDate ?? '',
      voteAverage: typeof item.voteAverage === 'number' ? item.voteAverage : 0,
      note: typeof item.note === 'string' ? item.note : '',
      rating: typeof item.rating === 'number' ? item.rating : null,
      addedAt: item.addedAt ?? new Date().toISOString(),
      updatedAt: item.updatedAt ?? item.addedAt ?? new Date().toISOString(),
    }))
  } catch {
    return []
  }
}
