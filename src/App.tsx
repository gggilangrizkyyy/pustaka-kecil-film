import { Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout'
import About from './pages/About'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import Movies from './pages/Movies'
import NotFound from './pages/NotFound'
import Watchlist from './pages/Watchlist'

function App() {
  // NESTED ROUTE: Layout menjadi induk untuk semua halaman.
  // DYNAMIC ROUTE: /film/:id dibaca oleh halaman MovieDetail.
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="film">
          <Route index element={<Movies />} />
          <Route path=":id" element={<MovieDetail />} />
        </Route>
        <Route path="watchlist" element={<Watchlist />} />
        <Route path="tentang" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
