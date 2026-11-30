import Button from '../components/Button'

function NotFound() {
  return (
    <section className="page container not-found">
      <p className="eyebrow">Error 404</p>
      <h1>Halaman tidak ditemukan</h1>
      <p className="page-description">
        Alamat yang Anda buka tidak tersedia. Kembali ke beranda untuk mulai
        lagi.
      </p>
      <Button to="/">Kembali ke beranda</Button>
    </section>
  )
}

export default NotFound
