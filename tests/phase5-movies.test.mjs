import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const root = process.cwd()
const read = (relativePath) => readFileSync(join(root, relativePath), 'utf8')
const expectFile = (relativePath) =>
  assert.ok(existsSync(join(root, relativePath)), `${relativePath} harus ada`)

test('Fase 5: Movies menyimpan q, genre, sort, dan page di URL', () => {
  const movies = read('src/pages/Movies.tsx')

  assert.match(movies, /useSearchParams/)
  for (const key of ["'q'", "'genre'", "'sort'", "'page'"]) {
    assert.ok(movies.includes(key), `URL state ${key} harus dipakai`)
  }
  assert.match(movies, /useMovies/)
})

test('Fase 5: mengubah filter mereset halaman ke 1', () => {
  const movies = read('src/pages/Movies.tsx')

  assert.match(movies, /page:\s*null/)
})

test('Fase 5: komponen katalog film tersedia', () => {
  const files = [
    'src/components/MovieGrid.tsx',
    'src/components/MovieCard.tsx',
    'src/components/SearchBar.tsx',
    'src/components/GenreFilter.tsx',
    'src/components/SortSelect.tsx',
    'src/components/Pagination.tsx',
  ]

  files.forEach(expectFile)

  const grid = read('src/components/MovieGrid.tsx')
  assert.match(grid, /MovieCard/)

  const card = read('src/components/MovieCard.tsx')
  assert.match(card, /\/film\/\$\{/)
  assert.match(card, /posterUrl/)

  const pagination = read('src/components/Pagination.tsx')
  assert.match(pagination, /aria-label/)

  assert.match(read('src/components/GenreFilter.tsx'), /<select/)
  assert.match(read('src/components/SortSelect.tsx'), /SORT_OPTIONS/)
  assert.match(read('src/components/SearchBar.tsx'), /<input/)
})

test('Fase 5: Movies memakai debounce, komponen status, dan pagination', () => {
  const movies = read('src/pages/Movies.tsx')

  assert.match(movies, /Loader/)
  assert.match(movies, /ErrorMessage/)
  assert.match(movies, /EmptyState/)
  assert.match(movies, /Pagination/)
  assert.match(movies, /filtersAppliedClientSide|client-side|di browser/i)
})

test('Fase 5: Home memakai grid/baris film yang sama', () => {
  assert.match(read('src/pages/Home.tsx'), /MovieGrid|MovieRow/)
})
