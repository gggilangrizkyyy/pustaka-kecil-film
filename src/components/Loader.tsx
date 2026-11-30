interface LoaderProps {
  label?: string
  variant?: 'grid' | 'detail' | 'inline'
  count?: number
}

/**
 * SKELETON LOADER: bentuk kerangka yang menyerupai konten asli,
 * jadi tata letak tidak melompat saat data selesai dimuat.
 */
function Loader({ label = 'Memuat data…', variant = 'grid', count = 6 }: LoaderProps) {
  if (variant === 'inline') {
    return (
      <div className="loader loader--inline" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <span>{label}</span>
      </div>
    )
  }

  if (variant === 'detail') {
    return (
      <div className="loader" role="status" aria-live="polite">
        <span className="sr-only">{label}</span>
        <div className="detail-grid" aria-hidden="true">
          <div className="poster-block poster-block--large skeleton-shimmer" />
          <div className="detail-placeholder">
            <div className="line line--title skeleton-shimmer" />
            <div className="line skeleton-shimmer" />
            <div className="line skeleton-shimmer" />
            <div className="line line--short skeleton-shimmer" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div className="movie-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <article className="placeholder-card" key={index}>
            <div className="poster-block skeleton-shimmer" />
            <div className="line line--title skeleton-shimmer" />
            <div className="line line--short skeleton-shimmer" />
          </article>
        ))}
      </div>
    </div>
  )
}

export default Loader
