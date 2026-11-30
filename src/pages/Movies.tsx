function Movies() {
  return (
    <section className="page container">
      <div className="page-header">
        <p className="eyebrow">Katalog film</p>
        <h1>Daftar Film</h1>
        <p className="page-description">
          Halaman ini akan memuat pencarian, filter genre, sorting, dan
          pagination yang tersimpan di URL.
        </p>
      </div>

      <div className="panel toolbar-placeholder">
        <span>SearchBar</span>
        <span>GenreFilter</span>
        <span>SortSelect</span>
      </div>

      <div className="placeholder-grid">
        {Array.from({ length: 6 }, (_, index) => (
          <article className="placeholder-card" key={index}>
            <div className="poster-block" />
            <div className="line line--title" />
            <div className="line line--short" />
          </article>
        ))}
      </div>
    </section>
  )
}

export default Movies
