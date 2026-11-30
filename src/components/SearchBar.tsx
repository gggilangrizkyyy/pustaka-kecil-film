interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="field field--search">
      <label className="field__label" htmlFor="movie-search">
        Cari film
      </label>
      <div className="search-row">
        <input
          id="movie-search"
          className="input"
          type="search"
          value={value}
          placeholder="Ketik judul film…"
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button
            className="button button--ghost"
            type="button"
            onClick={() => onChange('')}
          >
            Hapus
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar
