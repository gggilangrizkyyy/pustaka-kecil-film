import { Link } from 'react-router-dom'
import type { Movie } from '../types/movie'
import { formatDate, formatRating } from '../utils/format'
import { posterUrl } from '../utils/image'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const poster = posterUrl(movie.posterPath, 'w342')

  return (
    <Link className="movie-card" to={`/film/${movie.id}`}>
      <div className="poster-block">
        {poster ? (
          <img src={poster} alt={`Poster ${movie.title}`} loading="lazy" />
        ) : (
          <span className="poster-fallback">ME</span>
        )}
      </div>
      <h3 className="movie-card__title">{movie.title}</h3>
      <p className="movie-card__meta">
        <span>{formatDate(movie.releaseDate)}</span>
        <span aria-label={`Rating ${formatRating(movie.voteAverage)} dari 10`}>
          ★ {formatRating(movie.voteAverage)}
        </span>
      </p>
    </Link>
  )
}

export default MovieCard
