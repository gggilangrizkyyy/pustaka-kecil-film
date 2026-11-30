import { useCallback, useEffect, useRef, useState } from 'react'

export interface FetchState<T> {
  data: T | null
  isLoading: boolean
  error: string | null
  retry: () => void
}

interface UseFetchOptions {
  enabled?: boolean
}

/**
 * SERVER STATE: satu hook untuk membaca data async.
 * - AbortController membatalkan request lama sehingga respons terlambat
 *   tidak menimpa hasil terbaru (race condition).
 * - retry memaksa effect berjalan ulang tanpa mengubah filter.
 */
export function useFetch<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: unknown[],
  options: UseFetchOptions = {},
): FetchState<T> {
  const { enabled = true } = options
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(enabled)
  const [attempt, setAttempt] = useState(0)

  // Fetcher disimpan di ref agar effect tidak bergantung pada identitas fungsi
  // (arrow function dari pemanggil selalu baru setiap render).
  const fetcherRef = useRef(fetcher)
  useEffect(() => {
    fetcherRef.current = fetcher
  })

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()
    let isCurrent = true

    // oxlint-disable-next-line react/set-state-in-effect -- tandai request baru sedang berjalan
    setIsLoading(true)
    // oxlint-disable-next-line react/set-state-in-effect -- bersihkan error request sebelumnya
    setError(null)

    fetcherRef
      .current(controller.signal)
      .then((result) => {
        if (!isCurrent) return
        setData(result)
      })
      .catch((cause: unknown) => {
        if (!isCurrent) return
        if (cause instanceof DOMException && cause.name === 'AbortError') return
        setError(
          cause instanceof Error
            ? cause.message
            : 'Terjadi kesalahan tak terduga saat memuat data.',
        )
      })
      .finally(() => {
        if (!isCurrent) return
        setIsLoading(false)
      })

    return () => {
      isCurrent = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt, enabled])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  if (!enabled) {
    return { data: null, isLoading: false, error: null, retry }
  }

  return { data, isLoading, error, retry }
}
