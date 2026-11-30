import { useWatchlist } from '../hooks/useWatchlist'
import WatchlistForm from '../components/WatchlistForm'
import EmptyState from '../components/EmptyState'

function Watchlist() {
  const { items } = useWatchlist()

  return (
    <section className="page container">
      <div className="page-header">
        <p className="eyebrow">Simpan film favorit</p>
        <h1>Watchlist Saya</h1>
        <p className="page-description">
          Simpan film yang ingin ditonton, tulis catatan pribadi, dan beri rating.
          Semua disimpan di lokal perangkat melalui localStorage.
        </p>
      </div>

      <p>Gunakan tombol <strong>Hapus</strong> untuk menghapus film dari watchlist.</p>

      {items.length === 0 && (
        <EmptyState
          title="Watchlist kosong"
          description="Tambahkan film dari halaman katalog, lalu tulis catatan dan rating."
          action={<a href="/film">Cari film</a>}
        />
      )}

      {items.length > 0 && (
        <div className="watchlist-list">
          {items.map((item) => (
            <article key={item.id} className="watchlist-item">
              <div className="watchlist-item__poster">
                <div className="poster-block" />
              </div>
              <div className="watchlist-item__body">
                <h3 className="watchlist-item__title">{item.title}</h3>
                <p className="watchlist-item__meta">
                  Rilis {item.releaseDate} · Rating TMDB ★ {item.voteAverage.toFixed(1)}
                </p>
                {item.note && (
                  <p className="watchlist-item__note">{item.note}</p>
                )}
                {item.rating !== null && (
                  <p className="watchlist-item__rating">
                    Rating pribadi: {item.rating}/10
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="panel watchlist-panel">
        <WatchlistForm />
      </div>
    </section>
  )
}

export default Watchlist