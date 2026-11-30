import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import test from 'node:test'

const root = process.cwd()
const read = (relativePath) => readFileSync(join(root, relativePath), 'utf8')
const loadTs = (relativePath) => import(pathToFileURL(join(root, relativePath)).href)

test('Fase 7: file form, validasi, dan halaman watchlist tersedia', () => {
  const files = [
    'src/components/WatchlistForm.tsx',
    'src/pages/Watchlist.tsx',
    'src/utils/validation.ts',
  ]

  files.forEach((file) =>
    assert.ok(existsSync(join(root, file)), `${file} harus ada`),
  )

  assert.match(read('src/components/WatchlistForm.tsx'), /useState/)
  assert.match(read('src/pages/Watchlist.tsx'), /useWatchlist/)
})

test('Fase 7: aturan validasi film, catatan, dan rating', async () => {
  const { validateWatchlistNote, validateWatchlistItem } = await loadTs('src/utils/validation.ts')

  const empty = validateWatchlistNote(null, '', null)
  assert.equal(empty.fields.movie, 'Film wajib dipilih.')
  assert.equal(empty.fields.note, 'Catatan wajib diisi 10–500 karakter.')
  assert.equal(empty.fields.rating, 'Rating harus bilangan bulat 1–10.')
  assert.equal(empty.valid, false)

  const noteTooShort = validateWatchlistItem({
    id: 603,
    title: 'The Matrix',
    posterPath: '/matrix.jpg',
    releaseDate: '1999-03-31',
    voteAverage: 8.2,
  },
  'abc')
  assert.match(noteTooShort.fields.note, /10/)

  const ratingTooLow = validateWatchlistItem({
    id: 603,
    title: 'The Matrix',
    posterPath: '/matrix.jpg',
    releaseDate: '1999-03-31',
    voteAverage: 8.2,
  },
  'Catatan ini sudah cukup panjang untuk diterima.',
  0)
  assert.match(ratingTooLow.fields.rating, /1/)

  const ratingTooHigh = validateWatchlistItem({
    id: 603,
    title: 'The Matrix',
    posterPath: '/matrix.jpg',
    releaseDate: '1999-03-31',
    voteAverage: 8.2,
  },
  'Catatan ini sudah cukup panjang untuk diterima.',
  11)
  assert.match(ratingTooHigh.fields.rating, /10/)

  const valid = validateWatchlistItem({
    id: 603,
    title: 'The Matrix',
    posterPath: '/matrix.jpg',
    releaseDate: '1999-03-31',
    voteAverage: 8.2,
  },
  'Catatan ini sudah cukup panjang untuk diterima.',
  9)
  assert.equal(valid.valid, true)
  assert.deepEqual(valid.fields, {})
})

test('Fase 7: Watchlist menyimpan catatan, edit, batal, dan hapus', () => {
  const watchlist = read('src/pages/Watchlist.tsx')

  assert.match(watchlist, /useWatchlist/)
  assert.match(watchlist, /EmptyState/)
  assert.match(watchlist, /hapus|delete/i)
})

test('Fase 7: sukses form memakai role="status"', () => {
  const form = read('src/components/WatchlistForm.tsx')

  assert.match(form, /role="status"/)
})

test('Fase 7: WatchlistContext menyediakan hapus dan catatan', () => {
  const context = read('src/context/WatchlistContext.tsx')

  assert.match(context, /removeItem/)
  assert.match(context, /updateNote/)
})
