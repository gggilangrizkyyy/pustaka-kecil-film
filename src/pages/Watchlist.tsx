import Button from '../components/Button'

function Watchlist() {
  return (
    <section className="page container">
      <div className="page-header">
        <p className="eyebrow">Simpan film favorit</p>
        <h1>Watchlist Saya</h1>
        <p className="page-description">
          Di sini nanti ada daftar film, catatan, rating, serta form tambah dan
          edit yang tersimpan di localStorage.
        </p>
      </div>

      <div className="panel empty-placeholder">
        <p>Belum ada film di watchlist.</p>
        <Button to="/film">Cari film</Button>
      </div>
    </section>
  )
}

export default Watchlist
