import { useEffect, useState } from 'react'

/**
 * CUSTOM HOOK: menunda nilai selama beberapa milidetik.
 * Dipakai supaya setiap ketikan di kolom pencarian tidak langsung
 * memicu satu request TMDB.
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delay)

    return () => clearTimeout(timeout)
  }, [value, delay])

  return debounced
}
