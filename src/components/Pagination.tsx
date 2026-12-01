interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

const WINDOW_SIZE = 5

function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  // TMDB membatasi hasil discover/search maksimal 500 halaman.
  const lastPage = Math.min(Math.max(totalPages, 1), 500)

  if (lastPage <= 1) return null

  const start = Math.max(1, Math.min(page - Math.floor(WINDOW_SIZE / 2), lastPage - WINDOW_SIZE + 1))
  const end = Math.min(lastPage, start + WINDOW_SIZE - 1)
  const pages: number[] = []

  for (let current = start; current <= end; current += 1) {
    pages.push(current)
  }

  return (
    <nav className="pagination" aria-label="Navigasi halaman">
      <span className="sr-only" aria-live="polite">
        Halaman {page} dari {lastPage}
      </span>

      <button
        className="button button--secondary pagination__nav"
        type="button"
        aria-label="Halaman sebelumnya"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <span aria-hidden="true">←</span>
        <span className="pagination__label">Sebelumnya</span>
      </button>

      {start > 1 && <span className="pagination__gap">…</span>}

      {pages.map((number) => (
        <button
          key={number}
          className={number === page ? 'pagination__page is-active' : 'pagination__page'}
          type="button"
          aria-label={`Halaman ${number}`}
          aria-current={number === page ? 'page' : undefined}
          onClick={() => onPageChange(number)}
        >
          {number}
        </button>
      ))}

      {end < lastPage && <span className="pagination__gap">…</span>}

      <button
        className="button button--secondary pagination__nav"
        type="button"
        aria-label="Halaman berikutnya"
        disabled={page >= lastPage}
        onClick={() => onPageChange(page + 1)}
      >
        <span className="pagination__label">Berikutnya</span>
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  )
}

export default Pagination
