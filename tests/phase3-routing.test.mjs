import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const root = process.cwd()
const read = (relativePath) => readFileSync(join(root, relativePath), 'utf8')

test('Fase 3: konfigurasi route induk, dynamic, dan 404 tersedia', () => {
  const app = read('src/App.tsx')

  assert.match(app, /<Route\s+element=\{<Layout\s*\/>\}>/)
  assert.match(app, /<Route\s+index\s+element=\{<Home\s*\/>\}/)
  assert.match(app, /<Route\s+path="film">/)
  assert.match(app, /<Route\s+path=":id"/)
  assert.match(app, /<Route\s+path="watchlist"/)
  assert.match(app, /<Route\s+path="tentang"/)
  assert.match(app, /<Route\s+path="\*"/)
})

test('Fase 3: Layout merender Outlet dan halaman kerangka tersedia', () => {
  const layout = read('src/layouts/Layout.tsx')

  assert.match(layout, /<Outlet\s*\/>/)

  const pages = [
    'src/pages/Home.tsx',
    'src/pages/Movies.tsx',
    'src/pages/MovieDetail.tsx',
    'src/pages/Watchlist.tsx',
    'src/pages/About.tsx',
    'src/pages/NotFound.tsx',
  ]

  for (const page of pages) {
    assert.ok(existsSync(join(root, page)), `${page} harus ada`)
  }
})

test('Fase 3: Navbar memakai NavLink, local state, dan tautan portofolio', () => {
  const navbar = read('src/components/Navbar.tsx')

  assert.match(navbar, /useState/)
  assert.match(navbar, /NavLink/)
  assert.match(navbar, /portofolio-gilang-iota\.vercel\.app/)
})
