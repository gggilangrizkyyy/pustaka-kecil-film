import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import WatchlistForm from '../components/WatchlistForm'
import { useWatchlist } from '../hooks/useWatchlist'
import { formatDate } from '../utils/format'
import { posterUrl } from '../utils/image'

function Watchlist() {
  const { items } = useWatchlist()

  return (
    <section className="page container">
      <div className="page-header">
        <p className="eyebrow">Koleksi pribadi</p>
        <h1>
          Watchlist <strong>Saya</strong>
        </h1>
        <p className="page-description">
          Simpan film yang ingin ditonton, tulis catatan pribadi, dan beri rating.
          Semua disimpan di lokal perangkat melalui localStorage.
        </p>
      </div>

      <div className="watchlist-summary">
        <span className="watchlist-summary__count">
          <strong>{items.length}</strong> film tersimpan
        </span>
        <p className="watchlist-hint">
          Gunakan tombol <strong>Hapus</strong> untuk menghapus film dari watchlist.
        </p>
      </div>

      {items.length === 0 && (
        <EmptyState
          title="Watchlist kosong"
          description="Tambahkan film dari halaman katalog, lalu tulis catatan dan rating."
          action={<Button to="/film">Cari film</Button>}
        />
      )}

      {items.length > 0 && (
        <>
          <h2 className="sr-only">Film tersimpan</h2>
          <div className="watchlist-list">
            {items.map((item) => {
              const poster = posterUrl(item.posterPath, 'w185')

              return (
                <article key={item.id} className="watchlist-item">
                  <div className="watchlist-item__poster">
                    {poster ? (
                      <img src={poster} alt={`Poster ${item.title}`} />
                    ) : (
                      <span className="poster-fallback">PK</span>
                    )}
                  </div>

                  <div className="watchlist-item__body">
                    <div className="watchlist-item__head">
                      <h3 className="watchlist-item__title">
                        {item.title || `Film #${item.id}`}
                      </h3>
                      {item.rating !== null && (
                        <span className="watchlist-item__rating">★ {item.rating}/10</span>
                      )}
                    </div>

                    <p className="watchlist-item__meta">
                      Rilis {formatDate(item.releaseDate)} · Rating TMDB ★{' '}
                      {item.voteAverage.toFixed(1)}
                    </p>

                    {item.note && <p className="watchlist-item__note">{item.note}</p>}
                  </div>
                </article>
              )
            })}
          </div>
        </>
      )}

      <div className="panel watchlist-panel">
        <div className="watchlist-panel__head">
          <p className="eyebrow">Catatan pribadi</p>
          <h2>Tulis catatan &amp; rating</h2>
          <p>Simpan catatan untuk film yang sudah ada di watchlist.</p>
        </div>

        <WatchlistForm />
      </div>
    </section>
  )
}

export default Watchlist
