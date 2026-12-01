import HeroBanner from '../components/HeroBanner'
import MovieRow from '../components/MovieRow'
import { useFetch } from '../hooks/useFetch'
import { discoverMovies, getTrending, getUpcoming } from '../services/movieService'
import type { Movie, PaginatedResponse } from '../types/movie'

function Home() {
  // SERVER STATE: tiga daftar paralel untuk hero dan baris poster.
  const trending = useFetch<Movie[]>((signal) => getTrending(signal), [])
  const topRated = useFetch<PaginatedResponse<Movie>>(
    (signal) => discoverMovies({ sortBy: 'vote_average.desc', page: 1 }, signal),
    [],
  )
  const upcoming = useFetch<Movie[]>((signal) => getUpcoming(signal), [])

  const trendingMovies = trending.data ?? []
  const topRatedMovies = topRated.data?.results ?? []
  const upcomingMovies = upcoming.data ?? []

  // Hero memilih film tren yang punya backdrop dan sudah punya ulasan;
  // film yang belum rilis tidak cocok jadi banner utama.
  const heroMovie =
    trendingMovies.find((movie) => movie.backdropPath && movie.voteCount >= 100) ??
    trendingMovies.find((movie) => movie.backdropPath) ??
    trendingMovies[0] ??
    null

  const rowMovies = (list: Movie[]) => list.slice(0, 12)

  return (
    <div className="home">
      <HeroBanner movie={heroMovie} isLoading={trending.isLoading} />

      <div className="container home-rows">
        <MovieRow
          eyebrow="Sedang tayang"
          title="Tren minggu ini"
          movies={rowMovies(trendingMovies)}
          isLoading={trending.isLoading}
          error={trending.error}
          onRetry={trending.retry}
          viewAllTo="/film"
        />

        <MovieRow
          eyebrow="Pilihan terbaik"
          title="Rating tertinggi"
          movies={rowMovies(topRatedMovies)}
          isLoading={topRated.isLoading}
          error={topRated.error}
          onRetry={topRated.retry}
          viewAllTo="/film?sort=vote_average.desc"
        />

        <MovieRow
          eyebrow="Belum rilis"
          title="Segera tayang"
          movies={rowMovies(upcomingMovies)}
          isLoading={upcoming.isLoading}
          error={upcoming.error}
          onRetry={upcoming.retry}
          viewAllTo="/film"
        />
      </div>
    </div>
  )
}

export default Home
