const portfolioUrl = 'https://portofolio-gilang-iota.vercel.app/'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-brand__line">Pustaka Kecil Film</p>
          <p>
            Penjelajah film sederhana dengan React, React Router, Context, dan data
            TMDB.
          </p>
        </div>

        <div className="footer-meta">
          <strong>Gilang Rizky Ramadhan</strong>
          <span className="footer-nim">NIM 1247050049</span>
          <a className="footer-link" href={portfolioUrl} target="_blank" rel="noreferrer">
            Kembali ke portofolio
          </a>
        </div>

        <div className="footer-credit">
          {/* Atribusi wajib dari TMDB — logo + kalimat, jangan dihapus. */}
          <span className="tmdb-mark" aria-hidden="true">
            TMDB
          </span>
          <p className="tmdb-credit">
            This product uses the TMDB API but is not endorsed or certified by TMDB.{' '}
            <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">
              themoviedb.org
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
