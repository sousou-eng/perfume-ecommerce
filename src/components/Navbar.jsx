import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'
import { PRODUCTS } from '../data/products'
import './Navbar.css'

// ── Live search: try API first, fall back to local data ──────────
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function searchProducts(q) {
  try {
    const res = await fetch(`${API}/products/search?q=${encodeURIComponent(q)}`)
    const json = await res.json()
    if (res.ok && Array.isArray(json.data) && json.data.length > 0) return json.data
  } catch { /* fall through */ }
  // Local fallback
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase()) ||
    p.brand.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 5)
}

export default function Navbar() {
  const { cartCount, wish }                   = useCart()
  const { dark, toggleDark, zoom, zoomIn, zoomOut, zoomReset, ZOOM_MIN, ZOOM_MAX } = useTheme()

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [q,        setQ]        = useState('')
  const [suggs,    setSuggs]    = useState([])
  const [showSugg, setShowSugg] = useState(false)

  const location  = useLocation()
  const navigate  = useNavigate()
  const searchRef = useRef(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  const handleQ = async (v) => {
    setQ(v)
    if (v.length > 1) {
      const results = await searchProducts(v)
      setSuggs(results)
      setShowSugg(true)
    } else {
      setSuggs([]); setShowSugg(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (q.trim()) {
      navigate(`/shop?q=${encodeURIComponent(q)}`)
      setQ(''); setShowSugg(false)
    }
  }

  const navLinks = [
    { label: 'Home',       to: '/'              },
    { label: 'Collection', to: '/shop'          },
    { label: 'Floral',     to: '/shop/floral'   },
    { label: 'Oriental',   to: '/shop/oriental' },
    { label: 'Fresh',      to: '/shop/fresh'    },
    { label: 'Woody',      to: '/shop/woody'    },
    { label: 'New In',     to: '/shop/new',   gold: true },
    { label: 'Sale',       to: '/shop/sale',  gold: true },
    { label: 'Offers',     to: '/offers'        },
    { label: 'Our House',  to: '/about'         },
    { label: 'Contact',    to: '/contact'       },
  ]

  const isActive = (to) => to === '/'
    ? location.pathname === '/'
    : location.pathname.startsWith(to)

  // Normalise a suggestion (API or local)
  const normSugg = (p) => ({
    id:    p.id,
    name:  p.name,
    brand: p.brand_name ?? p.brand ?? '',
    price: Number(p.price),
    image: p.image_main ?? p.image ?? '',
    color: p.color_hex  ?? p.color  ?? '#C9A96E',
  })

  return (
    <>
      {/* Announcement bar */}
      <div className="announce">
        <span>✦ Free delivery on orders over 200 TND</span>
        <span className="ann-sep">|</span>
        <span>100% Authentic Guaranteed</span>
        <span className="ann-sep">|</span>
        <span>Easy 14-Day Returns</span>
      </div>

      <header className={`nav-header ${scrolled ? 'nav-header--shadow' : ''}`}>
        <div className="nav-top container">

          {/* Burger */}
          <button
            className={`burger ${menuOpen ? 'burger--open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>

          {/* Logo */}
          <Link to="/" className="logo">
            <div className="logo-mark">
              <span className="logo-s">S</span>
              <span className="logo-rest">amar</span>
            </div>
            <span className="logo-sub">Parfumerie Femme</span>
          </Link>

          {/* Search */}
          <div className="search-wrap" ref={searchRef}>
            <form className="search-form" onSubmit={handleSearch}>
              <svg className="search-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search fragrances, brands…"
                value={q}
                onChange={e => handleQ(e.target.value)}
                onFocus={() => suggs.length && setShowSugg(true)}
                onBlur={() => setTimeout(() => setShowSugg(false), 200)}
                className="search-input"
                aria-label="Search"
              />
              {q && (
                <button type="button" className="search-clear"
                  onClick={() => { setQ(''); setSuggs([]); setShowSugg(false) }}>✕</button>
              )}
            </form>

            {showSugg && suggs.length > 0 && (
              <ul className="sugg-list" role="listbox">
                {suggs.map(raw => {
                  const s = normSugg(raw)
                  return (
                    <li key={s.id} role="option">
                      <Link to={`/product/${s.id}`} className="sugg-item"
                        onClick={() => { setQ(''); setShowSugg(false) }}>
                        <div className="sugg-img" style={{ background: s.color + '22' }}>
                          <img src={s.image} alt={s.name} loading="lazy" />
                        </div>
                        <div className="sugg-info">
                          <span className="sugg-name">{s.name}</span>
                          <span className="sugg-brand">{s.brand}</span>
                        </div>
                        <span className="sugg-price">{s.price.toFixed(2)} TND</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {/* Icons + Accessibility controls */}
          <div className="nav-icons">

            {/* ── Zoom controls ── */}
            <div className="a11y-bar nav-icon--desk" aria-label="Page zoom controls">
              <button
                className="a11y-btn"
                onClick={zoomOut}
                disabled={zoom <= ZOOM_MIN}
                title={`Zoom out (${zoom}%)`}
                aria-label="Zoom out"
              >A−</button>

              <button
                className="a11y-btn"
                onClick={zoomReset}
                title="Reset zoom to 100%"
                aria-label="Reset zoom"
                style={{ fontSize: '.6rem', letterSpacing: '.04em' }}
              >{zoom}%</button>

              <button
                className="a11y-btn"
                onClick={zoomIn}
                disabled={zoom >= ZOOM_MAX}
                title={`Zoom in (${zoom}%)`}
                aria-label="Zoom in"
              >A+</button>
            </div>

            {/* ── Dark / Light toggle ── */}
            <button
              className={`dark-toggle nav-icon--desk ${dark ? 'on' : ''}`}
              onClick={toggleDark}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={dark ? 'Light mode' : 'Dark mode'}
            >
              <span className="dark-toggle-knob" />
            </button>
            <span className="icon-lbl nav-icon--desk" style={{ fontSize: '.58rem', color: 'var(--txt-3)', marginLeft: 2, marginRight: 6 }}>
              {dark ? '🌙' : '☀️'}
            </span>

            {/* Wishlist */}
            <Link to="/wishlist" className="nav-icon" aria-label={`Wishlist (${wish.length})`}>
              <span className="icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24"
                  fill={wish.length > 0 ? 'var(--gold)' : 'none'} stroke="currentColor" strokeWidth="1.75">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {wish.length > 0 && <span className="icon-badge">{wish.length}</span>}
              </span>
              <span className="icon-lbl">Wishlist</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="nav-icon" aria-label={`Cart (${cartCount})`}>
              <span className="icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {cartCount > 0 && <span className="icon-badge icon-badge--gold">{cartCount}</span>}
              </span>
              <span className="icon-lbl">Cart</span>
            </Link>

            {/* Account */}
            <Link to="/login" className="nav-icon nav-icon--desk" aria-label="My account">
              <span className="icon-wrap">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <span className="icon-lbl">Account</span>
            </Link>
          </div>
        </div>

        {/* Category nav */}
        <nav className="cat-nav" aria-label="Category navigation">
          <div className="cat-nav-inner container">
            {navLinks.map(l => (
              <Link
                key={l.to} to={l.to}
                className={`cat-link ${l.gold ? 'cat-link--gold' : ''} ${isActive(l.to) ? 'cat-link--active' : ''}`}
              >{l.label}</Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      {menuOpen && <div className="mob-overlay" onClick={() => setMenuOpen(false)} aria-hidden />}

      {/* Mobile menu */}
      <div className={`mob-menu ${menuOpen ? 'mob-menu--open' : ''}`} role="dialog" aria-label="Mobile navigation">
        <div className="mob-head">
          <span className="mob-logo">
            <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>S</span>amar
          </span>
          <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="mob-close">✕</button>
        </div>

        {/* Mobile accessibility controls */}
        <div className="mob-a11y">
          <span className="mob-a11y-label">Zoom</span>
          <div className="a11y-bar">
            <button className="a11y-btn" onClick={zoomOut}  disabled={zoom <= ZOOM_MIN} aria-label="Zoom out">A−</button>
            <button className="a11y-btn" onClick={zoomReset} aria-label="Reset zoom" style={{ fontSize: '.6rem' }}>{zoom}%</button>
            <button className="a11y-btn" onClick={zoomIn}   disabled={zoom >= ZOOM_MAX} aria-label="Zoom in">A+</button>
          </div>
          <span className="mob-a11y-label" style={{ marginLeft: 12 }}>Theme</span>
          <button className={`dark-toggle ${dark ? 'on' : ''}`} onClick={toggleDark} aria-label="Toggle dark mode">
            <span className="dark-toggle-knob" />
          </button>
          <span style={{ fontSize: '1rem', marginLeft: 4 }}>{dark ? '🌙' : '☀️'}</span>
        </div>

        <ul className="mob-links">
          {navLinks.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={l.gold ? 'mob-gold' : ''} onClick={() => setMenuOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li><Link to="/login"    onClick={() => setMenuOpen(false)}>My Account</Link></li>
          <li><Link to="/cart"     onClick={() => setMenuOpen(false)}>Cart ({cartCount})</Link></li>
          <li><Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist ({wish.length})</Link></li>
        </ul>
      </div>
    </>
  )
}
