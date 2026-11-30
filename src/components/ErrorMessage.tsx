interface ErrorMessageProps {
  message: string
  onRetry?: () => void
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="error-card" role="alert">
      <div>
        <p className="error-card__title">Gagal memuat data</p>
        <p className="error-card__body">{message}</p>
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
