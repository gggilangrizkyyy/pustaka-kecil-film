// Objek Context dipisah dari komponen Provider agar React Fast Refresh tetap
// bekerja (file komponen hanya mengekspor komponen).
import { createContext } from 'react'
import type { WatchlistDraft, WatchlistItem, WatchlistNoteInput } from '../types/watchlist'

export interface WatchlistContextValue {
  items: WatchlistItem[]
  count: number
  isInWatchlist: (id: number) => boolean
  getItem: (id: number) => WatchlistItem | undefined
  addItem: (draft: WatchlistDraft) => void
  removeItem: (id: number) => void
  updateNote: (id: number, input: WatchlistNoteInput) => void
}

export const WatchlistContext = createContext<WatchlistContextValue | null>(null)
