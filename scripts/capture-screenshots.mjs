// Menangkap screenshot aplikasi live untuk dokumentasi tugas.
// Jalankan: node scripts/capture-screenshots.mjs
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const BASE_URL = process.env.APP_URL ?? 'https://movie-explorer-paw.vercel.app'
const OUT_DIR = fileURLToPath(new URL('../docs/screenshots/', import.meta.url))
const CHROME =
  process.env.CHROME_PATH ??
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'

const DESKTOP = { width: 1280, height: 900, deviceScaleFactor: 1 }

await fs.mkdir(OUT_DIR, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
  protocolTimeout: 120_000,
})

const save = async (page, name, fullPage = false) => {
  const path = OUT_DIR + name
  await page.screenshot({ path, fullPage })
  console.log('saved', name)
}

const newPage = async (viewport) => {
  const page = await browser.newPage()
  await page.setViewport(viewport)
  return page
}

const settleImages = async (page) => {
  // Scroll memicu pemuatan gambar lazy, lalu tunggu sebentar dengan batas waktu.
  await page.evaluate(async () => {
    const step = window.innerHeight
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 120))
    }
    window.scrollTo(0, 0)
  })
  await page.evaluate(async () => {
    const images = Array.from(document.images).filter((img) => !img.complete)
    await Promise.race([
      Promise.all(
        images.map(
          (img) =>
            new Promise((resolve) => {
              img.onload = img.onerror = () => resolve()
            }),
        ),
      ),
      new Promise((resolve) => setTimeout(resolve, 3000)),
    ])
  })
}

const goto = async (page, path, selector) => {
  await page.goto(`${BASE_URL}${path}`, {
    waitUntil: 'networkidle2',
    timeout: 60_000,
  })
  if (selector) await page.waitForSelector(selector, { timeout: 30_000 })
  await settleImages(page)
  await new Promise((resolve) => setTimeout(resolve, 400))
}

// 1. Beranda (desktop, satu halaman penuh — memuat nama & NIM di footer)
{
  const page = await newPage(DESKTOP)
  await goto(page, '/', '.hero-banner')
  await save(page, '01-beranda-desktop.png', true)
  await page.close()
}

// 2. Katalog film — search, filter genre, sorting, pagination
{
  const page = await newPage(DESKTOP)
  await goto(page, '/film?q=mars&page=1', '.movie-card')
  await page.type('#movie-search', '', { delay: 0 })
  await save(page, '02-katalog-desktop.png')
  await page.close()
}

// 3. Detail film (dynamic route /film/:id)
{
  const page = await newPage(DESKTOP)
  await goto(page, '/film/550', '.detail-layout h1')
  await save(page, '03-detail-desktop.png')
  await page.close()
}

// 4. Watchlist berisi data (localStorage)
const seed = [
  {
    id: 550,
    title: 'Fight Club',
    posterPath: '/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg',
    releaseDate: '1999-10-15',
    voteAverage: 8.4,
    note: 'Plot twist terbaik yang pernah saya tonton. Wajib tonton ulang.',
    rating: 9,
    addedAt: '2026-11-30T10:00:00.000Z',
    updatedAt: '2026-11-30T10:00:00.000Z',
  },
  {
    id: 1726,
    title: 'Iron Man',
    posterPath: '/78lPtwv72eTNqFW9COBYI0dWDJa.jpg',
    releaseDate: '2008-04-30',
    voteAverage: 7.7,
    note: 'Awal sempurna untuk Marvel Cinematic Universe.',
    rating: 8,
    addedAt: '2026-11-30T09:00:00.000Z',
    updatedAt: '2026-11-30T09:00:00.000Z',
  },
]
{
  const page = await newPage(DESKTOP)
  await page.evaluateOnNewDocument((items) => {
    localStorage.setItem('movie-explorer-watchlist-v1', JSON.stringify(items))
  }, seed)
  await goto(page, '/watchlist', '.watchlist-item, .watchlist-panel')
  await save(page, '04-watchlist-desktop.png')
  await page.close()
}

// 5. Form watchlist — pesan validasi
{
  const page = await newPage(DESKTOP)
  await goto(page, '/watchlist', '#watchlist-note')
  await page.evaluate(() => {
    const form = document.querySelector('form.watchlist-form')
    if (form) {
      form.scrollIntoView({ block: 'center' })
      form.querySelector('button[type="submit"]')?.click()
    }
  })
  await new Promise((resolve) => setTimeout(resolve, 500))
  await save(page, '05-validasi-form.png')
  await page.close()
}

// 6. Mobile — katalog
{
  const page = await newPage({ width: 390, height: 844, deviceScaleFactor: 2 })
  await goto(page, '/film', '.movie-card')
  await save(page, '06-katalog-mobile.png')
  await page.close()
}

// 7. State khusus — ID tidak valid
{
  const page = await newPage(DESKTOP)
  await goto(page, '/film/tidak-ada', '.empty-state')
  await save(page, '07-empty-state.png')
  await page.close()
}

await browser.close()