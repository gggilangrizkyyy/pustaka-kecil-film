# Penjelasan Konsep React - Pustaka Kecil Film

Dokumen ini merangkum implementasi konsep React yang dipakai dalam aplikasi **Pustaka Kecil Film** (tugas Pengembangan Aplikasi Web Pertemuan 8).

---

## 1. Routing

| Route | Komponen | Keterangan |
|-------|----------|------------|
| `/` | `Home` | Beranda dengan hero & film populer |
| `/film` | `Movies` | Index katalog (nested di Layout) |
| `/film/:id` | `MovieDetail` | **Dynamic route** — id diambil via `useParams()` |
| `/watchlist` | `Watchlist` | Halaman daftar watchlist |
| `/tentang` | `About` | Info aplikasi & tim |
| `*` | `NotFound` | 404 catch-all |

**Nested Layout** (`src/App.tsx` + `src/layouts/Layout.tsx`):

```tsx
// App.tsx — NESTED ROUTE
<Routes>
  <Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="film">
      <Route index element={<Movies />} />
      <Route path=":id" element={<MovieDetail />} />
    </Route>
    <Route path="watchlist" element={<Watchlist />} />
    <Route path="tentang" element={<About />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes>
```

```tsx
// Layout.tsx — NESTED ROUTE
<Navbar />
<main className="site-main"><Outlet /></main>
<Footer />
```

**NavLink aktif tanpa reload** (`Navbar.tsx`):

```tsx
<NavLink
  to={link.to}
  end={link.to === '/'}
  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
>
  {link.label}
</NavLink>
```

**vercel.json** (SPA rewrite):

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## 2. State Management — 5 Jenis

| Jenis | Contoh Kode | Lokasi |
|-------|-------------|--------|
| **Local** | `const [isMenuOpen, setIsMenuOpen] = useState(false)` | `Navbar.tsx` (mobile menu) |
| **Global** | `WatchlistContext` + `useWatchlist()` | `context/WatchlistContext.tsx`, `hooks/useWatchlist.ts` |
| **Server** | `useFetch` + `AbortController` (retry, race-condition safe) | `hooks/useFetch.ts` |
| **URL** | `useSearchParams` → `q`, `genre`, `sort`, `page` | `Movies.tsx` |
| **Form** | `WatchlistForm` — controlled `<select>`, `<textarea>`, `<input type="number">` | `components/WatchlistForm.tsx` |

**Global State (WatchlistContext):**

```tsx
// context/watchlist-context.ts
export const WatchlistContext = createContext<WatchlistContextValue | null>(null);
```

```tsx
// context/WatchlistContext.tsx
export function WatchlistProvider({ children }) {
  const [items, setItems] = useLocalStorage(WATCHLIST_KEY, [], { deserialize: readWatchlist });
  const addItem = useCallback((draft) => setItems((c) => upsertWatchlistItem(c, createWatchlistItem(draft))), [setItems]);
  const removeItem = useCallback((id) => setItems((c) => removeWatchlistItem(c, id)), [setItems]);
  const updateNote = useCallback((id, input) => setItems((c) => updateWatchlistNote(c, id, input)), [setItems]);
  // …
  return <WatchlistContext.Provider value={{ items, count: items.length, addItem, removeItem, updateNote, ... }}>{children}</WatchlistContext.Provider>;
}
```

**localStorage key:** `movie-explorer-watchlist-v1` (`utils/watchlist.ts`).

---

## 3. API — TMDB

**Endpoint yang dipakai** (`services/movieService.ts`):

| Fungsi | Endpoint TMDB | Catatan |
|--------|---------------|---------|
| `getTrending()` | `/trending/movie/week` | Film populer mingguan (Home) |
| `discoverMovies()` | `/discover/movie` | Server-side genre + sort + pagination |
| `searchMovies()` | `/search/movie` | Hanya `query` + `page`; genre & sort **client-side** |
| `getMovieDetail()` | `/movie/{id}` | Detail lengkap (runtime, tagline, genres, …) |
| `getGenres()` | `/genre/movie/list` | Dropdown filter genre |

**Loading / Error / Empty State:**

- `Loader` (skeleton shimmer)
- `ErrorMessage` — tombol **Coba lagi** (`role="alert"`)
- `EmptyState` — ilustrasi + deskripsi + aksi

**Batasan `/search/movie`:**
TMDB tidak mendukung parameter `with_genres` dan `sort_by` pada endpoint pencarian → genre & sort difilter **di browser** (`useMovies.ts`):

```ts
const filtered = genreId === null ? data.results : data.results.filter(m => m.genreIds.includes(genreId));
return sortMovies(filtered, sortBy); // client-side
```

UI menampilkan catatan: *“Endpoint pencarian TMDB tidak menerapkan genre dan urutan, jadi keduanya disaring di browser pada halaman ini.”*

---

## 4. Custom Hooks (7 hook)

| Hook | Fungsi | Alasan Dibuat |
|------|--------|---------------|
| `useFetch` | Server state umum: `data`, `isLoading`, `error`, `retry`; pakai `AbortController` | Hindari race condition, DRY untuk semua fetch |
| `useDebounce` | Tunda nilai `delay` ms | Search tidak memicu request tiap ketikan |
| `useMovies` | Gabungkan search/discover + debounce + client-side filter/sort + pagination | Logika katalog terpusat, reusable |
| `useMovieDetail` | Fetch detail film by `id` dari URL | Validasi `id` positif sebelum request |
| `useGenres` | Ambil daftar genre sekali per mount | Dropdown filter genre |
| `useWatchlist` | Jalan pintas `useContext(WatchlistContext)` | Akses global state watchlist di mana saja |
| `useLocalStorage` | Sinkronkan state ke `localStorage` (try/catch) | Persist watchlist tanpa boilerplate |

---

## 5. Struktur Folder & Separation of Concerns

```
src/
├── components/       # Presentational UI (Button, Navbar, MovieCard, Loader, ErrorMessage, EmptyState, WatchlistForm, …)
├── context/          # Global state (WatchlistContext + watchlist-context.ts)
├── hooks/            # Custom hooks (useFetch, useDebounce, useMovies, useMovieDetail, useGenres, useWatchlist, useLocalStorage)
├── layouts/          # Layout utama (Navbar + Outlet + Footer)
├── pages/            # Halaman routable (Home, Movies, MovieDetail, Watchlist, About, NotFound)
├── services/         # API layer (api.ts, movieService.ts) — **satu-satunya tempat fetch**
├── types/            # TypeScript interfaces (movie.ts, watchlist.ts)
├── utils/            # Fungsi murni (format.ts, image.ts, validation.ts, watchlist.ts)
└── index.css         # Tema navy, responsive grid, skeleton, error, empty state
```

**Prinsip:**
- **Services** → hanya tempat `fetch` (TMDB).
- **Hooks** → logika stateful & side-effect.
- **Components** → hanya render, terima props, emit event.
- **Context** → global state watchlist.
- **Utils** → fungsi murni (tanpa React) → mudah diuji & dipakai ulang.

---

## 6. Dokumentasi Visual

Semua tangkapan layar diambil dari aplikasi produksi (`https://movie-explorer-paw.vercel.app`) memakai Chrome headless melalui `scripts/capture-screenshots.mjs`. Ulangi dengan `node scripts/capture-screenshots.mjs`.

### Beranda (desktop)

![Beranda Pustaka Kecil Film - nama dan NIM di footer](docs/screenshots/01-beranda-desktop.png)

### Katalog film — search, filter genre, sorting, pagination

![Katalog film dengan search, filter, sorting, dan pagination](docs/screenshots/02-katalog-desktop.png)

### Detail film (`/film/:id`)

![Halaman detail Fight Club](docs/screenshots/03-detail-desktop.png)

### Watchlist berisi data

![Watchlist dengan dua film, catatan, dan rating](docs/screenshots/04-watchlist-desktop.png)

### Form watchlist — pesan validasi

![Validasi form: film wajib, catatan 10–500 karakter, rating 1–10](docs/screenshots/05-validasi-form.png)

### Mobile (390 px)

![Katalog film pada layar mobile](docs/screenshots/06-katalog-mobile.png)

### Empty state — ID film tidak valid

![Empty state untuk ID film tidak valid](docs/screenshots/07-empty-state.png)

---

## 7. Checklist Pengumpulan

- [x] **Link portofolio** menautkan aplikasi (`portofolio-gilang/index.html` → section `tugas-8`, live di https://portofolio-gilang-iota.vercel.app/#tugas-8)
- [x] **Link repo GitHub** — 13 commit di `main`, sudah di-merge via PR #1 (`feature/movie-explorer` → `main`)
- [x] **Aplikasi live** di Vercel dengan `VITE_TMDB_API_KEY` terisi di dashboard (production & preview); data TMDB tampil di produksi
- [x] **Refresh `/film/:id` tidak 404** — `vercel.json` rewrite + nested routing; `/film/550` merespons 200 saat dibuka langsung
- [x] `npm run lint` lolos (0 error), `npm run build` lolos, `npm test` 22/22
- [x] **Console browser 0 error** (dicek via Chrome headless: tidak ada error runtime di halaman utama)
- [x] **Screenshot lengkap** (desktop & mobile) — lihat bagian 6 di atas:
  - Beranda (nama + NIM) → `01-beranda-desktop.png`
  - Detail film → `03-detail-desktop.png`
  - Search/filter/sort/pagination → `02-katalog-desktop.png`
  - Form + validasi → `05-validasi-form.png`
  - Watchlist → `04-watchlist-desktop.png`
  - Empty/error state → `07-empty-state.png`; mobile → `06-katalog-mobile.png`
- [x] **PENJELASAN.md** selesai (dokumen ini)

---

## Link Penting

- **Aplikasi (Vercel):** https://movie-explorer-paw.vercel.app
- **Repo GitHub:** https://github.com/gggilangrizkyyy/pustaka-kecil-film (branch `main`, hasil merge PR #1)
- **Portofolio:** https://portofolio-gilang-iota.vercel.app/#tugas-8

---

*Disusun untuk Pengumpulan Tugas Pengembangan Aplikasi Web — Pertemuan 8.*