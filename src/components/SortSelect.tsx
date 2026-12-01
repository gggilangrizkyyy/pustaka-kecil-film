import { SORT_OPTIONS } from '../services/movieService'
import type { SortOption } from '../types/movie'

interface SortSelectProps {
  value: SortOption
  onChange: (sortBy: SortOption) => void
}

function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="field field--sort">
      <label className="field__label" htmlFor="sort-select">
        Urutkan
      </label>
      <select
        id="sort-select"
        className="input"
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SortSelect
