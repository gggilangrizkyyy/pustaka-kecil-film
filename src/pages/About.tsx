function About() {
  return (
    <section className="page container">
      <div className="page-header">
        <p className="eyebrow">Tentang aplikasi</p>
        <h1>Pustaka Kecil Film</h1>
      </div>

      <div className="panel about-panel">
        <p>
          Aplikasi ini dibuat sebagai tugas Pengembangan Aplikasi Web. Fokusnya
          adalah mempraktikkan routing client-side, lima jenis state management,
          pemanggilan API, dan pemisahan folder sesuai tanggung jawabnya.
        </p>
        <ul>
          <li>React + Vite + TypeScript + React Router</li>
          <li>CSS biasa dengan tema gelap sinematik</li>
          <li>Data film dari TMDB API</li>
        </ul>
      </div>
    </section>
  )
}

export default About
