import { useContext } from 'react'
import { WatchlistContext } from '../context/watchlist-context'
import type { WatchlistContextValue } from '../context/watchlist-context'

/**
 * CUSTOM HOOK: jalan pintas untuk membaca global state watchlist.
 * Dipisah dari file Provider agar komponen tidak perlu mengimpor createContext.
 */
export function useWatchlist(): WatchlistContextValue {
  const context = useContext(WatchlistContext)

  if (!context) {
    throw new Error('useWatchlist harus dipakai di dalam <WatchlistProvider>.')
  }

  return context
}
