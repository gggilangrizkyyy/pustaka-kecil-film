import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import MovieGrid from '../components/MovieGrid'
import { useFetch } from '../hooks/useFetch'
import { getTrending } from '../services/movieService'
import type { Movie } from '../types/movie'

function Home() {
  // SERVER STATE: data film populer diambil lewat hook useFetch.
  const { data, isLoading, error, retry } = useFetch<Movie[]>(
    (signal) => getTrending(signal),
    [],
  )

  const movies = data ?? []

  return (
    <section className="page container">
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Pengembangan Aplikasi Web — Pertemuan 8</p>
          <h1 className="hero-title">
            Jelajahi film favoritmu dalam satu tempat.
          </h1>
          <p className="hero-subtitle">
            Halo, saya <strong>Gilang Rizky Ramadhan</strong> (NIM 1247050049).
            Aplikasi ini memakai React Router, Context, dan data TMDB untuk
            mencari film, menyusun watchlist, serta menyimpan catatan pribadi.
          </p>
          <div className="button-row">
            <Button to="/film">Mulai jelajahi</Button>
            <Button to="/tentang" variant="secondary">
              Tentang aplikasi
            </Button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="poster-stack">
            <span className="poster poster--one" />
            <span className="poster poster--two" />
            <span className="poster poster--three" />
          </div>
          <p className="visual-caption">Film populer akan tampil di sini.</p>
        </div>
      </div>

      <section className="home-section">
        <header className="section-heading">
          <div>
            <p className="eyebrow">Sedang tayang</p>
            <h2>Film populer minggu ini</h2>
          </div>
          <Button to="/film" variant="ghost">
            Lihat semua film
          </Button>
        </header>

        {isLoading && <Loader label="Memuat film populer…" />}

        {!isLoading && error && <ErrorMessage message={error} onRetry={retry} />}

        {!isLoading && !error && movies.length === 0 && (
          <EmptyState
            title="Belum ada film populer"
            description="Coba muat ulang halaman beberapa saat lagi."
          />
        )}

        {!isLoading && !error && movies.length > 0 && (
          <MovieGrid movies={movies.slice(0, 8)} />
        )}
      </section>
    </section>
  )
}

export default Home
