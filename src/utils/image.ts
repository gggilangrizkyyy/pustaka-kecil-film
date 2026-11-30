// Pembentuk URL gambar TMDB. Ukuran dipilih sesuai tempat pemakaian.

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p'

export type PosterSize = 'w185' | 'w342' | 'w500' | 'original'
export type BackdropSize = 'w780' | 'w1280' | 'original'

export function posterUrl(
  path: string | null | undefined,
  size: PosterSize = 'w500',
): string | null {
  if (!path) return null
  return `${TMDB_IMAGE_BASE}/${size}${path}`
}

export function backdropUrl(
  path: string | null | undefined,
  size: BackdropSize = 'w1280',
): string | null {
  if (!path) return null
  return `${TMDB_IMAGE_BASE}/${size}${path}`
}
