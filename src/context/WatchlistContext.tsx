import { useCallback, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type {
  WatchlistDraft,
  WatchlistItem,
  WatchlistNoteInput,
} from '../types/watchlist'
import {
  WATCHLIST_STORAGE_KEY,
  createWatchlistItem,
  readWatchlist,
  removeWatchlistItem,
  updateWatchlistNote,
  upsertWatchlistItem,
} from '../utils/watchlist'
import { WatchlistContext, type WatchlistContextValue } from './watchlist-context'

interface WatchlistProviderProps {
  children: ReactNode
}

/**
 * GLOBAL STATE: satu sumber kebenaran untuk watchlist.
 * Navbar, halaman detail, dan halaman watchlist membaca data yang sama,
 * dan semuanya ikut berubah saat satu bagian memperbaruinya.
 */
export function WatchlistProvider({ children }: WatchlistProviderProps) {
  const [items, setItems] = useLocalStorage<WatchlistItem[]>(
    WATCHLIST_STORAGE_KEY,
    [],
    { deserialize: readWatchlist },
  )

  const addItem = useCallback(
    (draft: WatchlistDraft) => {
      setItems((current) => upsertWatchlistItem(current, createWatchlistItem(draft)))
    },
    [setItems],
  )

  const removeItem = useCallback(
    (id: number) => {
      setItems((current) => removeWatchlistItem(current, id))
    },
    [setItems],
  )

  const updateNote = useCallback(
    (id: number, input: WatchlistNoteInput) => {
      setItems((current) => updateWatchlistNote(current, id, input))
    },
    [setItems],
  )

  const value = useMemo<WatchlistContextValue>(
    () => ({
      items,
      count: items.length,
      isInWatchlist: (id) => items.some((item) => item.id === id),
      getItem: (id) => items.find((item) => item.id === id),
      addItem,
      removeItem,
      updateNote,
    }),
    [items, addItem, removeItem, updateNote],
  )

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>
}
