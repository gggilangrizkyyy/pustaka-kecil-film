import { useParams } from 'react-router-dom'
import Button from '../components/Button'

function MovieDetail() {
  // DYNAMIC ROUTE: id diambil dari URL /film/:id.
  const { id } = useParams()

  return (
    <section className="page container">
      <div className="detail-header">
        <Button to="/film" variant="ghost">
          ← Kembali ke daftar film
        </Button>
        <h1>Detail Film #{id ?? '-'}</h1>
        <p className="page-description">
          Halaman ini akan menampilkan poster, sinopsis, genre, rating, durasi,
          dan tombol watchlist setelah service TMDB tersedia.
        </p>
      </div>

      <div className="detail-grid">
        <div className="poster-block poster-block--large" />
        <div className="panel detail-placeholder">
          <div className="line line--title" />
          <div className="line" />
          <div className="line line--short" />
          <div className="button-row">
            <Button>Tambah ke watchlist</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MovieDetail
