import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import test from 'node:test'

const root = process.cwd()
const read = (relativePath) => readFileSync(join(root, relativePath), 'utf8')
const loadTs = (relativePath) => import(pathToFileURL(join(root, relativePath)).href)

test('Fase 6: global state watchlist memakai Context dan custom hook', () => {
  const context = read('src/context/WatchlistContext.tsx')

  assert.match(context, /useLocalStorage/)
  assert.match(context, /WatchlistContext\.Provider/)
  assert.ok(existsSync(join(root, 'src/context/watchlist-context.ts')))
  assert.match(read('src/context/watchlist-context.ts'), /createContext/)
  assert.match(read('src/utils/watchlist.ts'), /movie-explorer-watchlist-v1/)
  assert.ok(existsSync(join(root, 'src/hooks/useWatchlist.ts')))
  assert.match(read('src/hooks/useWatchlist.ts'), /useContext/)
  assert.match(read('src/hooks/useLocalStorage.ts'), /localStorage/)
})

test('Fase 6: provider dipasang di main.tsx dan Navbar menampilkan counter', () => {
  assert.match(read('src/main.tsx'), /WatchlistProvider/)
  assert.match(read('src/components/Navbar.tsx'), /useWatchlist/)
  assert.match(read('src/components/Navbar.tsx'), /watchlist-badge/)
})

test('Fase 6: MovieDetail memakai dynamic route, hook detail, dan watchlist', () => {
  const detail = read('src/pages/MovieDetail.tsx')

  assert.match(detail, /useParams/)
  assert.match(detail, /useMovieDetail/)
  assert.match(detail, /useWatchlist/)
  assert.match(detail, /useState/)
  assert.match(detail, /expand|collapse|selengkapnya|ringkas/i)
})

test('Fase 6: logika watchlist murni berfungsi', async () => {
  const { createWatchlistItem, upsertWatchlistItem, removeWatchlistItem, updateWatchlistNote, readWatchlist } =
    await loadTs('src/utils/watchlist.ts')

  const draft = {
    id: 603,
    title: 'The Matrix',
    posterPath: '/matrix.jpg',
    releaseDate: '1999-03-31',
    voteAverage: 8.2,
  }

  const item = createWatchlistItem(draft, '2026-01-01T00:00:00.000Z')

  assert.equal(item.id, 603)
  assert.equal(item.note, '')
  assert.equal(item.rating, null)
  assert.equal(item.addedAt, '2026-01-01T00:00:00.000Z')

  const added = upsertWatchlistItem([], item)
  assert.equal(added.length, 1)

  const duplicated = upsertWatchlistItem(added, createWatchlistItem(draft, '2026-02-02T00:00:00.000Z'))
  assert.equal(duplicated.length, 1, 'film yang sama tidak boleh dobel')

  const noted = updateWatchlistNote(duplicated, 603, { note: 'Wajib tonton ulang.', rating: 9 }, '2026-03-03T00:00:00.000Z')
  assert.equal(noted[0].note, 'Wajib tonton ulang.')
  assert.equal(noted[0].rating, 9)
  assert.equal(noted[0].updatedAt, '2026-03-03T00:00:00.000Z')

  assert.equal(removeWatchlistItem(noted, 603).length, 0)

  assert.deepEqual(readWatchlist('bukan json'), [])
  assert.deepEqual(readWatchlist(null), [])
  assert.equal(readWatchlist(JSON.stringify(added)).length, 1)
  assert.deepEqual(readWatchlist(JSON.stringify({ nope: true })), [])
})
