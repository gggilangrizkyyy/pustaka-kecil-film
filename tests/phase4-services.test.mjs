import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const root = process.cwd()
const read = (relativePath) => readFileSync(join(root, relativePath), 'utf8')
const expectFile = (relativePath) =>
  assert.ok(existsSync(join(root, relativePath)), `${relativePath} harus ada`)

test('Fase 4: tipe API lengkap dan generic', () => {
  const types = read('src/types/movie.ts')

  assert.match(types, /interface\s+Movie/)
  assert.match(types, /interface\s+MovieDetail\s+extends\s+Movie/)
  assert.match(types, /interface\s+Genre/)
  assert.match(types, /interface\s+PaginatedResponse</)
  assert.match(types, /type\s+SortOption/)
})

test('Fase 4: layer service memakai request TMDB + AbortSignal + atribusi bahasa', () => {
  const api = read('src/services/api.ts')
  const movieService = read('src/services/movieService.ts')

  assert.match(api, /api\.themoviedb\.org\/3/)
  assert.match(api, /searchParams\.set\('api_key'/)
  assert.match(api, /searchParams\.set\('language',\s*'id-ID'\)/)
  assert.match(api, /signal\??:\s*AbortSignal/)

  for (const endpoint of [
    '/trending/movie/week',
    '/discover/movie',
    '/search/movie',
    '/movie/',
    '/genre/movie/list',
  ]) {
    assert.ok(movieService.includes(endpoint), `${endpoint} harus ada`)
  }

  assert.match(movieService, /sort_by/)
  assert.match(movieService, /vote_count\.gte/)
})

test('Fase 4: hook server state memakai AbortController, debounce, retry', () => {
  const useFetch = read('src/hooks/useFetch.ts')
  const useDebounce = read('src/hooks/useDebounce.ts')

  assert.match(useFetch, /AbortController/)
  assert.match(useFetch, /AbortError/)
  assert.match(useFetch, /isLoading/)
  assert.match(useFetch, /retry/)
  assert.match(useDebounce, /setTimeout/)
})

test('Fase 4: file hook, utilitas, dan komponen status tersedia', () => {
  const files = [
    'src/types/watchlist.ts',
    'src/hooks/useMovies.ts',
    'src/hooks/useMovieDetail.ts',
    'src/hooks/useGenres.ts',
    'src/utils/format.ts',
    'src/utils/image.ts',
    'src/components/Loader.tsx',
    'src/components/ErrorMessage.tsx',
    'src/components/EmptyState.tsx',
  ]

  files.forEach(expectFile)

  assert.match(read('src/components/ErrorMessage.tsx'), /Coba lagi/)
  assert.match(read('src/utils/image.ts'), /image\.tmdb\.org/)
})

test('Fase 4: halaman data memakai hook fetching dan komponen status', () => {
  for (const page of ['Movies', 'MovieDetail']) {
    const source = read(`src/pages/${page}.tsx`)

    assert.match(source, /useFetch|useMovies|useMovieDetail/)
    assert.match(source, /Loader/)
    assert.match(source, /ErrorMessage/)
    assert.match(source, /EmptyState/)
  }

  // Beranda dipecah menjadi HeroBanner + MovieRow; komponen status yang sama
  // dipakai MovieRow untuk memuat, gagal, dan kosong.
  const home = read('src/pages/Home.tsx')
  const row = read('src/components/MovieRow.tsx')

  assert.match(home, /useFetch/)
  assert.match(home, /MovieRow/)
  assert.match(row, /Loader/)
  assert.match(row, /ErrorMessage/)
  assert.match(row, /EmptyState/)
})
