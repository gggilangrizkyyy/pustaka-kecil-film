# Movie Explorer React

Aplikasi pencarian film berbasis **React + TypeScript + Vite** dengan **React Router**, **Context API**, dan integrasi **TMDB API**.

- **Live:** https://movie-explorer-paw.vercel.app
- **Repo:** https://github.com/gggilangrizkyyy/pustaka-kecil-film
- **Portofolio:** https://portofolio-gilang-iota.vercel.app/#tugas-8

## Fitur Utama

- **Katalog film** (`/film`) — search, filter genre, sorting, pagination; state tersimpan di URL (`useSearchParams`)
- **Detail film** (`/film/:id`) — poster, sinopsis, genre, rating, durasi, tagline, tombol watchlist
- **Watchlist** (`/watchlist`) — simpan film, catatan pribadi (10–500 karakter), rating 1–10; persisten via `localStorage`
- **Tema navy responsif** — grid 2 kolom mobile, 3–4 tablet, 4–6 desktop
- **Loading / error / empty state** — skeleton loader, tombol "Coba lagi", empty state konsisten

## Tangkapan Layar

| Beranda | Katalog film |
|---|---|
| ![Beranda](docs/screenshots/01-beranda-desktop.png) | ![Katalog](docs/screenshots/02-katalog-desktop.png) |

| Detail film | Watchlist |
|---|---|
| ![Detail](docs/screenshots/03-detail-desktop.png) | ![Watchlist](docs/screenshots/04-watchlist-desktop.png) |

![Validasi form watchlist](docs/screenshots/05-validasi-form.png)

Screenshot diambil dari aplikasi live dengan `node scripts/capture-screenshots.mjs`. Dokumentasi lengkap ada di [PENJELASAN.md](PENJELASAN.md).

## Teknologi

- React 19 · TypeScript · Vite 8
- React Router DOM 7
- TMDB API v3
- Oxlint (linting)
- CSS custom properties (navy theme)

## Struktur Proyek

```
src/
├── components/       # UI reusable (Button, Navbar, MovieCard, Loader, ErrorMessage, EmptyState, WatchlistForm, …)
├── context/          # WatchlistContext (global state)
├── hooks/            # Custom hooks (useFetch, useDebounce, useMovies, useMovieDetail, useGenres, useWatchlist, useLocalStorage)
├── layouts/          # Layout utama (Navbar + Outlet + Footer)
├── pages/            # Halaman (Home, Movies, MovieDetail, Watchlist, About, NotFound)
├── services/         # TMDB API layer (api.ts, movieService.ts)
├── types/            # TypeScript interfaces (movie.ts, watchlist.ts)
├── utils/            # Utilitas murni (format.ts, image.ts, validation.ts, watchlist.ts)
└── index.css         # Tema navy & responsive
```

## State Management (5 jenis)

| Jenis       | Contoh                                  |
|-------------|-----------------------------------------|
| Local       | `isMenuOpen` di `Navbar`                |
| Global      | `WatchlistContext` + `useWatchlist()`   |
| Server      | `useFetch` + `AbortController`          |
| URL         | `useSearchParams` (`q`, `genre`, `sort`, `page`) |
| Form        | `WatchlistForm` (controlled components) |

## Menjalankan Lokal

```bash
# 1. Clone & install
git clone https://github.com/gggilangrizkyyy/pustaka-kecil-film.git
cd pustaka-kecil-film
npm install

# 2. Salin .env.example → .env, isi VITE_TMDB_API_KEY
cp .env.example .env
# edit .env

# 3. Dev server
npm run dev
```

## Build & Lint

```bash
npm run lint   # Oxlint
npm run build  # tsc + vite build
npm run preview
```

## Deploy ke Vercel

```bash
npm run build
npx --yes vercel@latest deploy --prod --yes --project movie-explorer-paw --create-if-missing
# Tambahkan VITE_TMDB_API_KEY di dashboard Vercel (production & preview)
npx --yes vercel@latest env add VITE_TMDB_API_KEY production
npx --yes vercel@latest env add VITE_TMDB_API_KEY preview
npx --yes vercel@latest deploy --prod --yes
```

## Lisensi

MIT