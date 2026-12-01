import type { Genre } from '../types/movie'

interface GenreFilterProps {
  genres: Genre[]
  value: number | null
  onChange: (genreId: number | null) => void
  isLoading?: boolean
}

function GenreFilter({ genres, value, onChange, isLoading = false }: GenreFilterProps) {
  return (
    <div className="field genre-filter">
      <span className="field__label" aria-hidden="true">
        Genre
      </span>

      {/* Chip untuk layar lebar; scroll horizontal agar toolbar tetap ringkas. */}
      <div className="genre-chips--filter" role="group" aria-label="Filter genre">
        <button
          className={value === null ? 'chip is-active' : 'chip'}
          type="button"
          aria-pressed={value === null}
          onClick={() => onChange(null)}
        >
          Semua
        </button>
        {genres.map((genre) => (
          <button
            key={genre.id}
            className={value === genre.id ? 'chip is-active' : 'chip'}
            type="button"
            aria-pressed={value === genre.id}
            onClick={() => onChange(genre.id)}
          >
            {genre.name}
          </button>
        ))}
        {isLoading && <span className="chip chip--loading">Memuat genre…</span>}
      </div>

      {/* Select tetap ada untuk layar sempit dan pembaca layar kecil. */}
      <div className="genre-filter__select">
        <select
          id="genre-filter"
          className="input"
          value={value ?? ''}
          disabled={isLoading}
          aria-label="Filter genre"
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
    </div>
  )
}

export default GenreFilter
