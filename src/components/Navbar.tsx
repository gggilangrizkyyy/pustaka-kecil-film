import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Button from './Button'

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

  const closeMenu = () => setIsMenuOpen(false)
  const toggleMenu = () => setIsMenuOpen((open) => !open)

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark">ME</span>
          <span>
            <strong>Movie Explorer</strong>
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
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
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

      {/* CONDITIONAL RENDERING: menu mobile hanya tampil saat isMenuOpen true */}
      {isMenuOpen && (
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
              {link.label}
            </NavLink>
          ))}
          <Button href={portfolioUrl} variant="secondary" onClick={closeMenu}>
            Kembali ke portofolio
          </Button>
        </nav>
      )}
    </header>
  )
}

export default Navbar
