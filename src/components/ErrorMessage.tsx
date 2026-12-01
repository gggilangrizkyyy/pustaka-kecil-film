interface ErrorMessageProps {
  message: string
  onRetry?: () => void
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="error-card" role="alert">
      <div className="error-card__main">
        <span className="error-card__icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
            <path d="M10.3 3.9 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          </svg>
        </span>

        <div>
          <p className="error-card__title">Gagal memuat data</p>
          <p className="error-card__body">{message}</p>
        </div>
      </div>

      {onRetry && (
        <button className="button button--secondary" type="button" onClick={onRetry}>
          Coba lagi
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
