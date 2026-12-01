import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import Button from './Button'
import { useWatchlist } from '../hooks/useWatchlist'

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/film', label: 'Daftar Film' },
  { to: '/watchlist', label: 'Watchlist' },
  { to: '/tentang', label: 'Tentang' },
]

const portfolioUrl = 'https://portofolio-gilang-iota.vercel.app/'

function Navbar() {
  // LOCAL STATE: membuka/menutup menu navigasi di layar ponsel.
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // LOCAL STATE (tampilan): navbar transparan di atas hero lalu menggelap saat scroll.
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  // GLOBAL STATE: jumlah film di watchlist ikut berubah dari Context.
  const { count } = useWatchlist()

  // LOKASI ROUTE: hanya dipakai untuk varian tampilan navbar & menutup drawer.
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Drawer ditutup lewat onClick pada setiap tautan (closeMenu); efek route
  // tidak diperlukan dan menghindari setState berantai saat render.

  // Tombol Escape menutup drawer agar navigasi keyboard tetap nyaman.
  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)
  const toggleMenu = () => setIsMenuOpen((open) => !open)

  // Form cari di navbar hanya memindahkan ke katalog dengan URL state yang sama.
  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const term = searchTerm.trim()
    navigate(term ? `/film?q=${encodeURIComponent(term)}` : '/film')
    setSearchTerm('')
    closeMenu()
  }

  const isOverHero = location.pathname === '/' && !isScrolled
  const headerClassName = ['site-header', isScrolled && 'is-scrolled', isOverHero && 'is-over-hero']
    .filter(Boolean)
    .join(' ')

  const renderLabel = (link: (typeof navLinks)[number]) => (
    <>
      {link.label}
      {link.to === '/watchlist' && (
        <span className="watchlist-badge" aria-label={`${count} film di watchlist`}>
          {count}
        </span>
      )}
    </>
  )

  return (
    <>
      <header className={headerClassName}>
        <div className="nav-container">
          <Link className="brand" to="/" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              PK
            </span>
            <span className="brand-copy">
              <strong>Pustaka Kecil Film</strong>
              <small>Gilang Rizky Ramadhan</small>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Navigasi utama">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {renderLabel(link)}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <form className="nav-search" role="search" onSubmit={handleSearch}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Cari film"
                aria-label="Cari film dan buka katalog"
                autoComplete="off"
              />
            </form>
            <Button href={portfolioUrl} variant="ghost">
              Kembali ke portofolio
            </Button>
          </div>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* CONDITIONAL RENDERING: drawer & backdrop hidup di luar header agar
          position: fixed tidak terkurung oleh backdrop-filter navbar. */}
      {isMenuOpen && (
        <>
          <button
            className="drawer-backdrop"
            type="button"
            aria-label="Tutup menu navigasi"
            onClick={closeMenu}
          />
          <nav id="mobile-menu" className="mobile-nav" aria-label="Navigasi mobile">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  isActive ? 'mobile-nav-link active' : 'mobile-nav-link'
                }
                onClick={closeMenu}
              >
                {renderLabel(link)}
              </NavLink>
            ))}
            <Button href={portfolioUrl} variant="secondary" onClick={closeMenu}>
              Kembali ke portofolio
            </Button>
          </nav>
        </>
      )}
    </>
  )
}

export default Navbar
