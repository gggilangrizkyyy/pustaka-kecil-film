import { useCallback, useEffect, useState } from 'react'

interface UseLocalStorageOptions<T> {
  deserialize?: (raw: string | null) => T
}

/**
 * CUSTOM HOOK: menyimpan state ke localStorage dan membacanya kembali saat
 * halaman dimuat. Semua akses storage dibungkus try/catch supaya mode privat
 * atau kuota penuh tidak membuat aplikasi crash.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: UseLocalStorageOptions<T> = {},
) {
  const { deserialize } = options

  const [value, setValue] = useState<T>(() => {
    if (typeof localStorage === 'undefined') return initialValue

    try {
      const raw = localStorage.getItem(key)
      if (deserialize) return deserialize(raw)
      if (raw === null) return initialValue
      return JSON.parse(raw) as T
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    if (typeof localStorage === 'undefined') return

    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Penyimpanan penuh atau diblokir: data tetap hidup di memori.
    }
  }, [key, value])

  const setStoredValue = useCallback((next: T | ((previous: T) => T)) => {
    setValue((previous) =>
      typeof next === 'function' ? (next as (current: T) => T)(previous) : next,
    )
  }, [])

  return [value, setStoredValue] as const
}
