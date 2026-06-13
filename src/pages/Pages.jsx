import React, { useState, useEffect, useMemo, useRef } from 'react'
import { Link, useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import { PRODUCTS, CATEGORIES } from '../data/products'
import './Pages.css'

// ── API base ─────────────────────────────────────────────────────
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function apiFetch(path) {
  try {
    const res = await fetch(`${API}${path}`)
    if (!res.ok) throw new Error(`${res.status}`)
    return await res.json()
  } catch {
    return null   // fall through to local data silently
  }
}

// ── Stars ─────────────────────────────────────────────────────────
const Stars = ({ r }) => (
  <span className="stars">
    {[1,2,3,4,5].map(i => (
      <span key={i} style={{ color: i <= Math.round(Number(r)) ? 'var(--gold)' : 'var(--ivory-3)' }}>★</span>
    ))}
  </span>
)

// ── Normalise one product (API snake_case ↔ local camelCase) ──────
function norm(p) {
  if (!p) return null
  return {
    ...p,
    // keep both shapes so sub-components can read either
    brand:        p.brand_name     ?? p.brand         ?? '',
    image:        p.image_main     ?? p.image         ?? '',
    colorHex:     p.color_hex      ?? p.color         ?? '#C9A96E',
    isNew:        !!(p.is_new      ?? p.isNew),
    isPromo:      !!(p.is_promo    ?? p.isPromo),
    isBest:       !!(p.is_bestseller ?? p.isBest),
    price:        Number(p.price),
    originalPrice: p.original_price != null ? Number(p.original_price)
                 : p.originalPrice  != null ? Number(p.originalPrice) : null,
    discountPct:  p.discount_pct != null ? Number(p.discount_pct) : null,
    rating:       Number(p.rating_avg ?? p.rating ?? 0),
    reviews:      Number(p.rating_count ?? p.reviews ?? 0),
    category:     p.category_slug ?? p.category ?? '',
    categoryLabel: p.category_label ?? p.categoryLabel ?? '',
    sizes: Array.isArray(p.sizes)
      ? p.sizes.map(s => typeof s === 'string' ? s : s.label)
      : [],
    // olfactory pyramid — API returns { top, heart, base } arrays
    topNotes:   p.pyramid?.top   ?? p.topNotes   ?? [],
    heartNotes: p.pyramid?.heart ?? p.heartNotes ?? [],
    baseNotes:  p.pyramid?.base  ?? p.baseNotes  ?? [],
    images: [p.image_main ?? p.image, p.image_2, p.image_3]
              .filter(Boolean)
              .filter((v, i, a) => a.indexOf(v) === i),
  }
}

// ════════════════════════════════════════════════════════════════
// SHOP
// ════════════════════════════════════════════════════════════════
export function Shop() {
  const { category }         = useParams()
  const [sp]                 = useSearchParams()
  const qParam               = sp.get('q') || ''

  // ── server-fetched list ──
  const [allProducts, setAllProducts] = useState([])
  const [loading,     setLoading]     = useState(true)

  // ── client-side filters (applied on allProducts) ──
  const [sort,   setSort]   = useState('default')
  const [limit,  setLimit]  = useState(12)
  const [page,   setPage]   = useState(1)
  const [brands, setBrands] = useState([])
  const [maxP,   setMaxP]   = useState(700)

  // Reset page whenever category / search changes
  useEffect(() => { setPage(1); setBrands([]) }, [category, qParam])

  // Fetch from backend (fall back to local PRODUCTS)
  useEffect(() => {
    let cancelled = false
    setLoading(true)

    async function load() {
      const params = new URLSearchParams()
      if (category === 'sale')        params.set('sale',  '1')
      else if (category === 'new')    params.set('newIn', '1')
      else if (category === 'bestsellers') params.set('bestseller', '1')
      else if (category)              params.set('category', category)
      if (qParam)                     params.set('q', qParam)

      const qs = params.toString()
      const res = await apiFetch(`/products${qs ? '?' + qs : ''}`)

      if (cancelled) return

      if (res && Array.isArray(res.data)) {
        // ✅ correct: res.data is the array
        setAllProducts(res.data.map(norm))
      } else {
        // Fallback: local products.js
        let local = [...PRODUCTS]
        if (category === 'sale')   local = local.filter(p => p.isPromo)
        else if (category === 'new') local = local.filter(p => p.isNew)
        else if (category)           local = local.filter(p => p.category === category)
        if (qParam) local = local.filter(p =>
          p.name.toLowerCase().includes(qParam.toLowerCase()) ||
          p.brand.toLowerCase().includes(qParam.toLowerCase()))
        setAllProducts(local.map(norm))
      }
      setLoading(false)
    }

    load()
    return () => { cancelled = true }
  }, [category, qParam])

  // All brands available in current list
  const allBrands = useMemo(() =>
    [...new Set(allProducts.map(p => p.brand).filter(Boolean))],
    [allProducts]
  )

  // Client-side filtering + sort
  const filtered = useMemo(() => {
    let l = [...allProducts]
    if (brands.length) l = l.filter(p => brands.includes(p.brand))
    l = l.filter(p => p.price <= maxP)
    if (sort === 'price-asc')  l.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') l.sort((a, b) => b.price - a.price)
    if (sort === 'rating')     l.sort((a, b) => b.rating - a.rating)
    if (sort === 'name')       l.sort((a, b) => a.name.localeCompare(b.name))
    return l
  }, [allProducts, brands, maxP, sort])

  const pages = Math.ceil(filtered.length / limit)
  const paged = filtered.slice((page - 1) * limit, page * limit)

  const toggle = b => {
    setPage(1)
    setBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b])
  }

  const catLabel = CATEGORIES.find(c => c.slug === category)?.label
    ?? (category === 'new' ? 'New Arrivals' : category === 'sale' ? 'Sale' : 'All Fragrances')

  return (
    <div className="shop-page container">
      <div className="breadcrumb">
        <Link to="/">Home</Link><span>›</span>
        <span>{catLabel}{qParam ? ` — "${qParam}"` : ''}</span>
      </div>

      <div className="shop-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sb-head">Filters</div>

          <div className="sb-group">
            <div className="sb-gtitle">Olfactive Family</div>
            <Link to="/shop" className={`sb-cat ${!category ? 'sb-cat--on' : ''}`}>
              All Fragrances <span className="sb-cnt">{PRODUCTS.length}</span>
            </Link>
            {CATEGORIES.map(c => (
              <Link key={c.slug} to={`/shop/${c.slug}`}
                className={`sb-cat ${category === c.slug ? 'sb-cat--on' : ''}`}>
                {c.label} <span className="sb-cnt">{c.count}</span>
              </Link>
            ))}
            <Link to="/shop/new"  className={`sb-cat ${category === 'new'  ? 'sb-cat--on' : ''}`}>New Arrivals</Link>
            <Link to="/shop/sale" className={`sb-cat ${category === 'sale' ? 'sb-cat--on' : ''}`}>Sale</Link>
          </div>

          <div className="sb-group">
            <div className="sb-gtitle">Brand</div>
            {allBrands.map(b => (
              <label key={b} className="sb-check">
                <input type="checkbox" checked={brands.includes(b)}
                  onChange={() => toggle(b)} style={{ accentColor: 'var(--gold)' }} />
                <span>{b.length > 22 ? b.slice(0, 22) + '…' : b}</span>
              </label>
            ))}
          </div>

          <div className="sb-group">
            <div className="sb-gtitle">Max Price</div>
            <input type="range" min="30" max="700" step="10" value={maxP}
              onChange={e => { setMaxP(+e.target.value); setPage(1) }}
              style={{ width: '100%', accentColor: 'var(--gold)' }} />
            <div className="sb-price">
              <span>30 TND</span>
              <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{maxP} TND</span>
            </div>
          </div>

          {(brands.length > 0 || maxP < 700) && (
            <div className="sb-group">
              <button className="sb-reset" onClick={() => { setBrands([]); setMaxP(700); setPage(1) }}>
                Clear Filters
              </button>
            </div>
          )}
        </aside>

        {/* Main */}
        <main>
          <div className="shop-toolbar">
            <div>
              <h1 className="shop-title">{catLabel}</h1>
              <p className="shop-count">
                {loading ? 'Loading…' : `${filtered.length} fragrance${filtered.length !== 1 ? 's' : ''}`}
              </p>
            </div>
            <div className="shop-controls">
              <select value={sort} onChange={e => { setSort(e.target.value); setPage(1) }} className="shop-sel">
                <option value="default">Sort by</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name A → Z</option>
              </select>
              <select value={limit} onChange={e => { setLimit(+e.target.value); setPage(1) }} className="shop-sel">
                <option value={12}>12 / page</option>
                <option value={24}>24 / page</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gold)', fontSize: '1.1rem' }}>
              Loading fragrances…
            </div>
          ) : paged.length === 0 ? (
            <div className="empty-state">
              <span className="icon">✦</span>
              <h3 className="display-sm">No fragrances found</h3>
              <p className="body-sm" style={{ marginTop: '.75rem' }}>Try adjusting your filters</p>
              <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>View All</Link>
            </div>
          ) : (
            <div className="shop-grid">
              {paged.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          {pages > 1 && (
            <div className="pagination">
              <button className="pg-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
              {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
                <button key={n} className={`pg-btn ${n === page ? 'pg-btn--on' : ''}`}
                  onClick={() => setPage(n)}>{n}</button>
              ))}
              <button className="pg-btn" disabled={page === pages} onClick={() => setPage(p => p + 1)}>›</button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════
// PRODUCT DETAILS — fetches from API by :id
// ════════════════════════════════════════════════════════════════
export function ProductDetails() {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const { addToCart, toggleWish, inWish } = useCart()

  const [p,       setP]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(false)
  const [size,    setSize]    = useState(null)
  const [qty,     setQty]     = useState(1)
  const [imgIdx,  setImgIdx]  = useState(0)
  const [tab,     setTab]     = useState('desc')

  // Reset state whenever the id changes (clicking related products)
  useEffect(() => {
    setLoading(true)
    setError(false)
    setSize(null)
    setQty(1)
    setImgIdx(0)
    setTab('desc')
    window.scrollTo(0, 0)

    async function load() {
      // ✅ Try API first
      const res = await apiFetch(`/products/${id}`)
      if (res && res.data) {
        setP(norm(res.data))
      } else {
        // Fallback: local data
        const { PRODUCTS } = await import('../data/products')
        const local = PRODUCTS.find(x => String(x.id) === String(id))
        if (local) setP(norm(local))
        else setError(true)
      }
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '6rem', color: 'var(--gold)' }}>
      Loading fragrance…
    </div>
  )

  if (error || !p) return (
    <div className="container empty-state" style={{ paddingTop: '6rem' }}>
      <span className="icon">✦</span>
      <h3 className="display-sm">Fragrance not found</h3>
      <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Back to Collection</Link>
    </div>
  )

  const wishlisted = inWish(p.id)
  const disc = p.discountPct ?? (p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100) : 0)
  const related = (p.related || []).map(norm)
  const images  = p.images.length ? p.images : [p.image].filter(Boolean)
  const selectedSize = size || (p.sizes[0] ?? '')

  return (
    <div className="container pd-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link><span>›</span>
        <Link to={`/shop/${p.category}`}>{p.categoryLabel || p.category}</Link><span>›</span>
        <span>{p.name}</span>
      </div>

      <div className="pd-layout">
        {/* Gallery */}
        <div className="pd-gallery">
          <div className="pd-main-img" style={{ background: (p.colorHex || '#C9A96E') + '12' }}>
            {p.isNew  && <span className="badge badge-new pd-badge">New In</span>}
            {disc > 0 && <span className="pd-disc">−{disc}%</span>}
            <img
              key={images[imgIdx]}         /* key forces re-render on image change */
              src={images[imgIdx] || p.image}
              alt={p.name}
              className="pd-img"
            />
          </div>
          {images.length > 1 && (
            <div className="pd-thumbs">
              {images.map((img, i) => (
                <button key={i} className={`pd-thumb ${imgIdx === i ? 'pd-thumb--on' : ''}`}
                  onClick={() => setImgIdx(i)}>
                  <img src={img} alt={`${p.name} view ${i + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="pd-info">
          <span className="eyebrow pd-brand">{p.brand}</span>
          <h1 className="pd-name">{p.name}</h1>
          <span className="pd-conc">{p.concentration}</span>

          <div className="pd-rating">
            <Stars r={p.rating} />
            <span className="pd-rcount">{Number(p.rating).toFixed(1)} — {p.reviews} reviews</span>
          </div>

          <div className="pd-price-block">
            <span className="price pd-price">{p.price.toFixed(2)} TND</span>
            {p.originalPrice && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
                <span className="price-orig">{p.originalPrice.toFixed(2)} TND</span>
                <span className="badge badge-sale">−{disc}%</span>
              </div>
            )}
          </div>

          <div className="pd-avail">
            <span className="pd-stock">✓ In Stock</span>
            <span className="pd-ship">🚚 Delivery 24–48h</span>
          </div>

          <p className="pd-desc body-lg">{p.description}</p>

          {p.sizes.length > 0 && (
            <div className="pd-sec">
              <div className="pd-sec-title">Size</div>
              <div className="pd-sizes">
                {p.sizes.map(s => (
                  <button key={s}
                    className={`pd-size ${selectedSize === s ? 'pd-size--on' : ''}`}
                    onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}

          <div className="pd-sec">
            <div className="pd-sec-title">Quantity</div>
            <div className="pd-qty">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)}>+</button>
            </div>
          </div>

          <div className="pd-ctas">
            <button className="btn btn-primary pd-add-btn"
              onClick={() => addToCart(p, selectedSize, qty)}>
              Add to Cart
            </button>
            <button className={`pd-wish ${wishlisted ? 'pd-wish--on' : ''}`}
              onClick={() => toggleWish(p)} aria-label="Toggle wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24"
                fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          <div className="pd-trust">
            <span>🔒 Secure Payment</span>
            <span>✅ Guaranteed Authentic</span>
            <span>↩ 14-Day Returns</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="pd-tabs">
        {[['desc','Description'],['notes','Olfactory Pyramid'],['reviews','Customer Reviews']].map(([k,l]) => (
          <button key={k} className={`pd-tab ${tab === k ? 'pd-tab--on' : ''}`}
            onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      <div className="pd-tab-body">
        {tab === 'desc' && (
          <div style={{ maxWidth: 680 }}>
            <p className="body-lg">{p.description}</p>
            {p.concentration && (
              <p className="body-sm" style={{ marginTop: '1rem' }}>
                Concentration: <strong>{p.concentration}</strong>
                {p.sizes.length > 0 && <> · Sizes: <strong>{p.sizes.join(', ')}</strong></>}
              </p>
            )}
          </div>
        )}

        {tab === 'notes' && (
          <div className="notes-grid">
            {[
              { key: 'topNotes',   label: 'Top Notes',   icon: '↑', sub: 'First impressions' },
              { key: 'heartNotes', label: 'Heart Notes', icon: '♡', sub: 'The character' },
              { key: 'baseNotes',  label: 'Base Notes',  icon: '↓', sub: 'The lasting trace' },
            ].map(n => (
              <div key={n.key} className="note-card">
                <div className="note-icon">{n.icon}</div>
                <h4 className="note-label">{n.label}</h4>
                <p className="note-sub">{n.sub}</p>
                <div className="note-pills">
                  {(p[n.key] || []).length > 0
                    ? (p[n.key] || []).map(nn => <span key={nn} className="note-pill">{nn}</span>)
                    : <span className="note-pill" style={{ opacity: .4 }}>—</span>
                  }
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'reviews' && (
          <div className="reviews-list">
            {['Sophie M.','Amira K.','Leila B.'].map((name, i) => (
              <div key={name} className="review-item">
                <div className="review-hd">
                  <div className="review-av">{name[0]}</div>
                  <div>
                    <strong className="review-name">{name}</strong>
                    <Stars r={i === 0 ? 5 : 4} />
                  </div>
                  <span className="review-date">{['March 2024','Feb. 2024','Jan. 2024'][i]}</span>
                </div>
                <p className="body-sm" style={{ marginTop: '.5rem' }}>
                  {['Magnificent fragrance, lasts all day. I highly recommend it!',
                    'Great quality, fast delivery. Very pleasant for daily wear.',
                    'My new favourite — the scent is divine and enchanting.'][i]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="pd-related">
          <h2 className="display-sm" style={{ marginBottom: '.5rem' }}>You May Also Love</h2>
          <div className="gold-line" />
          <div className="shop-grid" style={{ marginTop: '2rem' }}>
            {related.map(rp => <ProductCard key={rp.id} product={rp} />)}
          </div>
        </section>
      )}
    </div>
  )
}

/* ══════════════ CART ══════════════ */
export function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal, clearCart } = useCart()
  const ship = cartTotal >= 200 ? 0 : 7
  const [code, setCode] = useState('')
  const [disc, setDisc] = useState(0)
  const [cErr, setCErr] = useState('')

  const applyCode = async () => {
    try {
      const res = await fetch(`${API}/promos/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, subtotal: cartTotal }),
      })
      const data = await res.json()
      if (res.ok && data.valid) {
        setDisc(data.discount_amount); setCErr('')
      } else {
        setCErr(data.error || 'Invalid code'); setDisc(0)
      }
    } catch {
      // Fallback: local codes
      const codes = { SAMAR15: 15, ETE2024: 20 }
      const pct = codes[code.toUpperCase()]
      if (pct) { setDisc(cartTotal * pct / 100); setCErr('') }
      else { setCErr('Invalid promo code'); setDisc(0) }
    }
  }

  if (!cart.length) return (
    <div className="container empty-state" style={{ paddingTop: '7rem' }}>
      <span className="icon">🛒</span>
      <h3 className="display-sm">Your cart is empty</h3>
      <p className="body-sm" style={{ marginTop: '.75rem' }}>Discover our fragrance collection.</p>
      <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Shop Collection</Link>
    </div>
  )

  return (
    <div className="container cart-page">
      <div className="breadcrumb"><Link to="/">Home</Link><span>›</span><span>My Cart</span></div>
      <h1 className="display-sm" style={{ marginBottom: '2rem' }}>
        My Cart <span style={{ fontFamily: 'var(--font-b)', fontSize: '1rem', color: 'var(--txt-3)', fontWeight: 400 }}>({cart.length})</span>
      </h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.key} className="cart-item">
              <div className="cart-img" style={{ background: (item.color_hex || item.color || '#C9A96E') + '12' }}>
                <img src={item.image_main || item.image || ''} alt={item.name} loading="lazy" />
              </div>
              <div className="cart-info">
                <div className="eyebrow" style={{ fontSize: '.58rem', marginBottom: 3 }}>
                  {item.brand_name || item.brand}
                </div>
                <div className="cart-name">{item.name}</div>
                <div className="body-sm" style={{ marginTop: 2 }}>{item.size}</div>
              </div>
              <div className="cart-qty">
                <button onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
              </div>
              <span className="price cart-price">{(Number(item.price) * item.qty).toFixed(2)} TND</span>
              <button className="cart-rm" onClick={() => removeFromCart(item.key)} aria-label="Remove">✕</button>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', gap: 10 }}>
            <Link to="/shop" className="btn btn-outline">← Continue Shopping</Link>
            <button className="btn" style={{ border: '1.5px solid var(--ivory-3)', color: 'var(--txt-3)' }} onClick={clearCart}>Clear Cart</button>
          </div>
        </div>
        <div className="cart-summary">
          <div className="cs-title">Order Summary</div>
          <div className="cs-row"><span>Subtotal</span><span>{cartTotal.toFixed(2)} TND</span></div>
          <div className="cs-row"><span>Shipping</span><span className={ship === 0 ? 'cs-free' : ''}>{ship === 0 ? 'Free' : `${ship.toFixed(2)} TND`}</span></div>
          {disc > 0 && <div className="cs-row" style={{ color: '#2a6a30' }}><span>Discount</span><span>−{disc.toFixed(2)} TND</span></div>}
          {cartTotal < 200 && <p className="cs-hint">Add {(200 - cartTotal).toFixed(2)} TND for free shipping</p>}
          <div className="cs-total"><span>Total</span><span>{(cartTotal + ship - disc).toFixed(2)} TND</span></div>
          <div className="cs-promo">
            <input className="form-control" placeholder="Promo code" value={code}
              onChange={e => setCode(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && applyCode()}
              style={{ borderRight: 'none' }} />
            <button className="cs-promo-btn" onClick={applyCode}>Apply</button>
          </div>
          {cErr && <p style={{ fontSize: '.75rem', color: 'var(--rose)', marginTop: '.5rem' }}>{cErr}</p>}
          <button className="btn btn-gold cs-checkout"
            onClick={() => alert('✦ Order placed! Thank you for shopping at Samar Parfumerie.')}>
            Place Order
          </button>
          <div className="cs-pays">
            <div style={{ fontSize: '.6rem', color: 'rgba(250,248,244,.22)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: '.5rem' }}>Secure Payment</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {['VISA','MC','D17','PayPal'].map(m => (
                <span key={m} style={{ padding: '2px 7px', border: '1px solid rgba(201,169,110,.15)', fontSize: '.6rem', fontWeight: 700, color: 'rgba(250,248,244,.22)' }}>{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════ WISHLIST ══════════════ */
export function Wishlist() {
  const { wish } = useCart()
  if (!wish.length) return (
    <div className="container empty-state" style={{ paddingTop: '7rem' }}>
      <span className="icon">♡</span>
      <h3 className="display-sm">Your wishlist is empty</h3>
      <p className="body-sm" style={{ marginTop: '.75rem' }}>Click the ♡ on any fragrance to save it for later.</p>
      <Link to="/shop" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Discover Collection</Link>
    </div>
  )
  return (
    <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '4rem' }}>
      <h1 className="display-sm" style={{ marginBottom: '.5rem' }}>
        My Wishlist <span style={{ fontFamily: 'var(--font-b)', fontSize: '1rem', color: 'var(--txt-3)', fontWeight: 400 }}>({wish.length})</span>
      </h1>
      <div className="gold-line" />
      <div className="shop-grid" style={{ marginTop: '2rem' }}>
        {wish.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}

/* ══════════════ LOGIN ══════════════ */
export function Login() {
  const navigate = useNavigate()
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const res  = await fetch(`${API}/auth/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (res.ok) { localStorage.setItem('samar_token', data.token); navigate('/') }
      else setError(data.error || 'Login failed')
    } catch { setError('Server unavailable') }
    setLoading(false)
  }

  return (
    <div className="auth-wrap container">
      <div className="auth-card">
        <span className="eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Welcome Back</span>
        <h2 className="display-sm" style={{ marginBottom: '2rem' }}>Sign In</h2>
        {error && <p style={{ color: 'var(--rose)', fontSize: '.82rem', marginBottom: '1rem' }}>{error}</p>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" placeholder="your@email.com"
              value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" placeholder="••••••••"
              value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <div style={{ textAlign: 'right', marginBottom: '1.5rem' }}>
            <a href="#top" style={{ fontSize: '.78rem', color: 'var(--gold)' }}>Forgot password?</a>
          </div>
          <button type="submit" className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
            disabled={loading}>{loading ? 'Signing in…' : 'Sign In'}</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '.82rem', color: 'var(--txt-3)' }}>
          No account? <Link to="/register" style={{ color: 'var(--gold)', fontWeight: 600 }}>Create one</Link>
        </p>
      </div>
      <div className="auth-perks">
        <h3 className="display-sm" style={{ color: 'var(--gold)', marginBottom: '1.5rem' }}>The Samar Circle</h3>
        <ul>
          {['15% off your first order','Early access to private sales','Full order tracking',
            'Personal wishlist saved','Sample gifts with every order','Loyalty rewards programme'].map(item => (
            <li key={item} className="perk-item"><span className="perk-dot">✦</span>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ══════════════ REGISTER ══════════════ */
export function Register() {
  const navigate = useNavigate()
  const [form, setForm]   = useState({ first_name:'', last_name:'', email:'', password:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const res  = await fetch(`${API}/auth/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) { localStorage.setItem('samar_token', data.token); navigate('/') }
      else setError(data.error || 'Registration failed')
    } catch { setError('Server unavailable') }
    setLoading(false)
  }

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="container" style={{ maxWidth: 640, paddingTop: '2rem', paddingBottom: '4rem' }}>
      <span className="eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Join Us</span>
      <h1 className="display-sm" style={{ marginBottom: '2.5rem' }}>Create Your Account</h1>
      {error && <p style={{ color: 'var(--rose)', fontSize: '.82rem', marginBottom: '1rem' }}>{error}</p>}
      <div className="info-card">
        <form onSubmit={handleRegister}>
          <div className="form-2col">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input className="form-control" placeholder="Your first name" required
                value={form.first_name} onChange={e => upd('first_name', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input className="form-control" placeholder="Your last name"
                value={form.last_name} onChange={e => upd('last_name', e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-control" type="email" placeholder="your@email.com" required
              value={form.email} onChange={e => upd('email', e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-control" type="password" placeholder="Min. 8 characters" required
              value={form.password} onChange={e => upd('password', e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
            disabled={loading}>{loading ? 'Creating…' : 'Create Account'}</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '.82rem', color: 'var(--txt-3)' }}>
          Already a member? <Link to="/login" style={{ color: 'var(--gold)', fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}

/* ══════════════ OFFERS ══════════════ */
export function Offers() {
  const offers = [
    { pct:'−15%', title:'Welcome Offer',      desc:"15% off your first Samar order. Valid on our entire women's fragrance collection.", code:'SAMAR15', exp:'No expiry for new accounts' },
    { pct:'−20%', title:'Golden Summer 2024', desc:'20% off the Floral and Fresh collections. Radiant scents at exceptional prices.',   code:'ETE2024', exp:'Expires 31 August 2024' },
    { pct:'🚚',   title:'Free Shipping',      desc:'Free delivery from 100 TND for all Samar Circle members.',                          code:'LIVFREE', exp:'Permanent for members' },
    { pct:'✦',    title:'Loyalty Programme',  desc:'Earn Samar stars with every purchase. Redeem for discounts, gifts and VIP access.', code:'Automatic', exp:'Permanent for all members' },
  ]
  return (
    <div className="container info-page">
      <span className="eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Exclusive</span>
      <h1 className="display-md" style={{ marginBottom: '.5rem' }}>Offers & Vouchers</h1>
      <div className="gold-line" />
      <div className="offers-grid" style={{ marginTop: '2.5rem' }}>
        {offers.map(o => (
          <div key={o.title} className="offer-card">
            <div className="offer-pct">{o.pct}</div>
            <h3 className="offer-title">{o.title}</h3>
            <p className="offer-desc">{o.desc}</p>
            <span className="offer-code">{o.code}</span>
            <p className="offer-exp">{o.exp}</p>
          </div>
        ))}
      </div>
      <div className="offer-banner">
        <span className="eyebrow" style={{ display: 'block', marginBottom: '.75rem' }}>Sale Collection</span>
        <h2 className="display-sm" style={{ color: 'var(--ivory)', marginBottom: '.75rem' }}>
          Up to <em style={{ color: 'var(--gold)' }}>−50%</em> on the Great Houses
        </h2>
        <p style={{ fontFamily: 'var(--font-b)', fontSize: '.82rem', color: 'rgba(250,248,244,.4)', marginBottom: '1.75rem' }}>
          A selection of exceptional fragrances at reduced prices
        </p>
        <Link to="/shop/sale" className="btn btn-gold">View Sale</Link>
      </div>
    </div>
  )
}

/* ══════════════ ABOUT ══════════════ */
export function About() {
  return (
    <div className="info-page">
      <div className="about-hero">
        <img src="https://thismakesthat.com/wp-content/uploads/2023/12/ladder-shelves-display.jpg"
          alt="Samar Parfumerie boutique" loading="lazy" />
        <div className="about-hero-ov">
          <div className="container">
            <span className="eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Est. 2024</span>
            <h1 className="display-xl" style={{ color: 'var(--ivory)' }}>Our House</h1>
          </div>
        </div>
      </div>
      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div className="info-2col">
          <div className="info-card">
            <h3 className="info-card-title">The Story of Samar</h3>
            <p className="body-lg">Samar Parfumerie was born from a deep passion for women's fragrances. We believe every woman deserves a perfume that resembles her — that tells her story and leaves an unforgettable mark.</p>
          </div>
          <div className="info-card">
            <h3 className="info-card-title">L'Essence de Lumière</h3>
            <p className="body-sm">Champagne gold, deep charcoal and warm ivory — a perfect balance between French luxury and modern elegance. Only authentic women's perfumes — no makeup, no watches, no accessories.</p>
          </div>
        </div>
        <div className="about-stats">
          {[{n:'18',l:'Fragrances'},{n:'12',l:'Great Houses'},{n:'100%',l:'Authentic'},{n:'24h',l:'Delivery'}].map(s => (
            <div key={s.l} className="stat-card">
              <div className="stat-n">{s.n}</div>
              <div className="stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ══════════════ CONTACT ══════════════ */
export function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <div className="container info-page">
      <span className="eyebrow" style={{ display: 'block', marginBottom: '1rem' }}>Get in Touch</span>
      <h1 className="display-md" style={{ marginBottom: '.5rem' }}>Contact Us</h1>
      <div className="gold-line" />
      <div className="contact-layout" style={{ marginTop: '2.5rem' }}>
        <div>
          <div className="info-card" style={{ marginBottom: '1rem' }}>
            <h3 className="info-card-title">Our Details</h3>
            {[{icon:'📍',l:'Address',v:'Samar Parfumerie, Tunisia'},{icon:'✉️',l:'Email',v:'contact@samar-parfumerie.tn'},{icon:'🕐',l:'Hours',v:'Mon–Sat 09:00–19:30'}].map(c => (
              <div key={c.l} className="contact-item">
                <span style={{ fontSize: '1.1rem' }}>{c.icon}</span>
                <div><div className="eyebrow" style={{ fontSize: '.58rem', marginBottom: 2 }}>{c.l}</div><div className="body-sm">{c.v}</div></div>
              </div>
            ))}
            <div style={{ marginTop: '1.25rem', padding: '1rem', background: 'var(--gold-bg)', borderLeft: '3px solid var(--gold)' }}>
              <div className="eyebrow" style={{ fontSize: '.58rem', marginBottom: 4 }}>Response Guaranteed</div>
              <div className="body-sm">Our team replies within 24 working hours</div>
            </div>
          </div>
          <div className="info-card">
            <h3 className="info-card-title">Follow Us</h3>
            <p className="body-sm" style={{ marginBottom: '1rem' }}>Stay updated with new arrivals and exclusive offers.</p>
            <a href="https://www.facebook.com/samar.sboui.2025" target="_blank" rel="noopener noreferrer" className="social-contact-btn social-contact-btn--fb">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              <div><div className="social-contact-label">Facebook</div><div className="social-contact-handle">samar.sboui.2025</div></div>
            </a>
            <a href="https://www.instagram.com/samarsbouwww/" target="_blank" rel="noopener noreferrer" className="social-contact-btn social-contact-btn--ig">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              <div><div className="social-contact-label">Instagram</div><div className="social-contact-handle">@samarsbouwww</div></div>
            </a>
          </div>
        </div>
        {sent
          ? <div className="info-card" style={{ display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',textAlign:'center',minHeight:300 }}>
              <div style={{ fontSize:'2.5rem',color:'var(--gold)',marginBottom:'1.25rem' }}>✦</div>
              <h3 className="display-sm" style={{ marginBottom:'.75rem' }}>Message Sent!</h3>
              <p className="body-sm">Thank you. We'll reply within 24 hours.</p>
            </div>
          : <div className="info-card">
              <h3 className="info-card-title">Send a Message</h3>
              <div className="form-2col">
                <div className="form-group"><label className="form-label">Full Name</label><input className="form-control" placeholder="Your name" /></div>
                <div className="form-group"><label className="form-label">Email</label><input className="form-control" type="email" placeholder="your@email.com" /></div>
              </div>
              <div className="form-group"><label className="form-label">Subject</label>
                <select className="form-control"><option>Order / Tracking</option><option>Fragrance Advice</option><option>Returns / Exchange</option><option>Other</option></select>
              </div>
              <div className="form-group"><label className="form-label">Message</label><textarea className="form-control" rows={4} placeholder="Your message…" style={{ resize:'none' }} /></div>
              <button className="btn btn-primary" style={{ width:'100%',justifyContent:'center',padding:'1rem' }} onClick={() => setSent(true)}>Send Message</button>
            </div>
        }
      </div>
    </div>
  )
}

/* ══════════════ DELIVERY ══════════════ */
export function Delivery() {
  return (
    <div className="container info-page">
      <span className="eyebrow" style={{ display:'block',marginBottom:'1rem' }}>Shipping & Returns</span>
      <h1 className="display-md" style={{ marginBottom:'.5rem' }}>Delivery</h1>
      <div className="gold-line" />
      <div style={{ display:'flex',flexDirection:'column',gap:'1rem',marginTop:'2.5rem' }}>
        {[['🚚 Shipping Options', <table className="info-table"><thead><tr><th>Method</th><th>Delivery</th><th>Cost</th></tr></thead><tbody><tr><td>Standard</td><td>24–48h</td><td>Free over 200 TND · 7 TND</td></tr><tr><td>Express</td><td>Same day</td><td>12 TND</td></tr><tr><td>Click & Collect</td><td>Immediate</td><td>Free</td></tr></tbody></table>],
          ['↩ Returns & Exchanges', <p className="body-sm">14 days from receipt to return any unopened product. Refund within 5–7 business days.</p>],
          ['🎁 Samar Packaging', <p className="body-sm">Every order prepared in our signature gold and ivory packaging.</p>]
        ].map(([title, content]) => (
          <div key={title} className="info-card"><h3 className="info-card-title">{title}</h3>{content}</div>
        ))}
      </div>
    </div>
  )
}

/* ══════════════ PAYMENT ══════════════ */
export function Payment() {
  return (
    <div className="container info-page">
      <span className="eyebrow" style={{ display:'block',marginBottom:'1rem' }}>Payment & Security</span>
      <h1 className="display-md" style={{ marginBottom:'.5rem' }}>Payment</h1>
      <div className="gold-line" />
      <div style={{ display:'flex',flexDirection:'column',gap:'1rem',marginTop:'2.5rem' }}>
        <div className="info-card">
          <h3 className="info-card-title">💳 Payment Methods</h3>
          <div style={{ display:'flex',flexWrap:'wrap',gap:8 }}>
            {['Visa','Mastercard','D17','PayPal','Bank Transfer','Cash on Delivery'].map(m => (
              <span key={m} style={{ padding:'7px 16px',border:'1.5px solid var(--ivory-3)',fontFamily:'var(--font-b)',fontSize:'.72rem',fontWeight:600,color:'var(--txt-2)' }}>{m}</span>
            ))}
          </div>
        </div>
        <div className="info-card">
          <h3 className="info-card-title">🔒 Security</h3>
          {['SSL 256-bit — all transactions encrypted','PCI-DSS certified','3D Secure on all cards',"Banking data never stored on our servers"].map(s => (
            <div key={s} style={{ display:'flex',gap:8,alignItems:'center',fontSize:'.82rem',color:'var(--txt-2)',marginBottom:'.5rem' }}>
              <span style={{ color:'var(--gold)',fontSize:'.62rem' }}>✦</span>{s}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ══════════════ STORES ══════════════ */
export function Stores() {
  const stores = [
    { city:'Tunis Centre', addr:'Avenue Habib Bourguiba, Tunis', phone:'+216 71 XXX XXX' },
    { city:'Sousse',       addr:'Avenue de la Corniche, Sousse',  phone:'+216 73 XXX XXX' },
    { city:'Sfax',         addr:'Rue Habib Maazoun, Sfax',        phone:'+216 74 XXX XXX' },
    { city:'Monastir',     addr:'Centre Commercial Monastir',      phone:'+216 73 XXX XXX' },
  ]
  return (
    <div className="container info-page">
      <span className="eyebrow" style={{ display:'block',marginBottom:'1rem' }}>Visit Us</span>
      <h1 className="display-md" style={{ marginBottom:'.5rem' }}>Our Boutiques</h1>
      <div className="gold-line" />
      <div className="stores-grid" style={{ marginTop:'2.5rem' }}>
        {stores.map(s => (
          <div key={s.city} className="store-card">
            <div className="store-city">{s.city}</div>
            <p className="body-sm">📍 {s.addr}</p>
            <p className="body-sm">📞 {s.phone}</p>
            <p className="body-sm">🕐 Mon–Sat 09:00–19:30</p>
          </div>
        ))}
      </div>
    </div>
  )
}
