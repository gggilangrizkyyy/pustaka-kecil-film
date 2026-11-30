import type { Genre } from '../types/movie'

interface GenreFilterProps {
  genres: Genre[]
  value: number | null
  onChange: (genreId: number | null) => void
  isLoading?: boolean
}

function GenreFilter({ genres, value, onChange, isLoading = false }: GenreFilterProps) {
  return (
    <div className="field">
      <label className="field__label" htmlFor="genre-filter">
        Genre
      </label>
      <select
        id="genre-filter"
        className="input"
        value={value ?? ''}
        disabled={isLoading}
        onChange={(event) =>
          onChange(event.target.value === '' ? null : Number(event.target.value))
        }
      >
        <option value="">{isLoading ? 'Memuat genre…' : 'Semua genre'}</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default GenreFilter
