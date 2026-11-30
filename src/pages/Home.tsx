import Button from '../components/Button'

function Home() {
  return (
    <section className="page container">
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Pengembangan Aplikasi Web · Pertemuan 8</p>
          <h1 className="hero-title">
            Jelajahi film favoritmu dalam satu tempat.
          </h1>
          <p className="hero-subtitle">
            Halo, saya <strong>Gilang Rizky Ramadhan</strong> (NIM 1247050049).
            Aplikasi ini memakai React Router, Context, dan data TMDB untuk
            mencari film, menyusun watchlist, serta menyimpan catatan pribadi.
          </p>
          <div className="button-row">
            <Button to="/film">Mulai jelajahi</Button>
            <Button to="/tentang" variant="secondary">
              Tentang aplikasi
            </Button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="poster-stack">
            <span className="poster poster--one" />
            <span className="poster poster--two" />
            <span className="poster poster--three" />
          </div>
          <p className="visual-caption">Film populer akan tampil di sini.</p>
        </div>
      </div>
    </section>
  )
}

export default Home
