// Lapisan paling bawah untuk bicara dengan TMDB.
// Semua request lewat satu pintu supaya API key, bahasa, dan error konsisten.

const TMDB_BASE_URL = 'https://api.themoviedb.org/3'

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

type QueryValue = string | number | boolean | null | undefined

export async function tmdbRequest<T>(
  path: string,
  params: Record<string, QueryValue> = {},
  signal?: AbortSignal,
): Promise<T> {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY

  if (!apiKey) {
    throw new ApiError(
      'VITE_TMDB_API_KEY belum diisi. Salin .env.example menjadi .env lalu isi API key TMDB.',
    )
  }

  const url = new URL(`${TMDB_BASE_URL}${path}`)
  url.searchParams.set('api_key', apiKey)
  url.searchParams.set('language', 'id-ID')

  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === '') continue
    url.searchParams.set(key, String(value))
  }

  // AbortSignal dipakai hook agar request lama dibatalkan saat filter berubah.
  const response = await fetch(url, { signal })

  if (!response.ok) {
    const message =
      response.status === 401
        ? 'API key TMDB tidak valid. Periksa kembali isi VITE_TMDB_API_KEY.'
        : `Permintaan ke TMDB gagal (${response.status} ${response.statusText}).`
    throw new ApiError(message, response.status)
  }

  return (await response.json()) as T
}
