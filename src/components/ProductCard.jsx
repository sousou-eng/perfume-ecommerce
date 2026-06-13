import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

const Stars = ({ r }) => (
  <span className="stars" aria-label={`${r} stars`}>
    {[1,2,3,4,5].map(i => (
      <span key={i} style={{ color: i <= Math.round(Number(r)) ? 'var(--gold)' : 'var(--ivory-3)' }}>★</span>
    ))}
  </span>
)

// Normalise: accepts API shape (snake_case) AND local data shape (camelCase)
function norm(raw) {
  if (!raw) return null
  return {
    id:            raw.id,
    name:          raw.name,
    brand:         raw.brand_name  ?? raw.brand         ?? '',
    concentration: raw.concentration ?? '',
    price:         Number(raw.price),
    originalPrice: raw.original_price != null ? Number(raw.original_price)
                 : raw.originalPrice  != null ? Number(raw.originalPrice) : null,
    discountPct:   raw.discount_pct != null ? Number(raw.discount_pct) : null,
    image:         raw.image_main ?? raw.image ?? '',
    colorHex:      raw.color_hex  ?? raw.color  ?? '#C9A96E',
    isNew:         !!(raw.is_new  ?? raw.isNew),
    isPromo:       !!(raw.is_promo ?? raw.isPromo),
    rating:        Number(raw.rating_avg ?? raw.rating ?? 0),
    reviews:       Number(raw.rating_count ?? raw.reviews ?? 0),
    sizes:         Array.isArray(raw.sizes)
                     ? raw.sizes.map(s => typeof s === 'string' ? s : s.label)
                     : [],
  }
}

export default function ProductCard({ product: raw }) {
  const p = norm(raw)
  const { addToCart, toggleWish, inWish } = useCart()
  const [imgErr,   setImgErr]   = useState(false)
  const [sizeOpen, setSizeOpen] = useState(false)

  if (!p) return null

  const wishlisted = inWish(p.id)
  const disc = p.discountPct ?? (p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100) : 0)

  const handleAdd = (e) => {
    e.preventDefault(); e.stopPropagation()
    if (!p.sizes.length) { addToCart(raw, ''); return }
    if (p.sizes.length === 1) { addToCart(raw, p.sizes[0]); return }
    setSizeOpen(true)
  }

  return (
    <article className="pc">
      <Link to={`/product/${p.id}`} className="pc-link">
        <div className="pc-media">
          {!imgErr && p.image
            ? <img src={p.image} alt={p.name} className="pc-img" loading="lazy" onError={() => setImgErr(true)} />
            : <div className="pc-fallback" style={{ background: p.colorHex + '18' }}>
                <div className="pc-bottle" style={{ background: p.colorHex }}><div className="pc-shine" /></div>
              </div>
          }
          <div className="pc-overlay"><span className="pc-qv">View Details</span></div>
          <div className="pc-badges">
            {p.isNew   && <span className="badge badge-new">New In</span>}
            {p.isPromo && <span className="badge badge-sale">Sale</span>}
          </div>
          {disc > 0 && <span className="pc-disc">−{disc}%</span>}
          <button
            className={`pc-wish ${wishlisted ? 'pc-wish--on' : ''}`}
            onClick={e => { e.preventDefault(); e.stopPropagation(); toggleWish(raw) }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg width="14" height="14" viewBox="0 0 24 24"
              fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
        <div className="pc-info">
          <span className="pc-brand eyebrow">{p.brand}</span>
          <h3 className="pc-name">{p.name}</h3>
          {p.concentration && <span className="pc-conc">{p.concentration}</span>}
          <div className="pc-meta">
            <Stars r={p.rating} />
            <span className="pc-rev">({p.reviews})</span>
          </div>
          <div className="pc-prices">
            <span className="price" style={{ fontSize: '1.05rem' }}>{p.price.toFixed(2)} TND</span>
            {p.originalPrice && <span className="price-orig">{p.originalPrice.toFixed(2)} TND</span>}
          </div>
        </div>
      </Link>
      <button className="pc-cart" onClick={handleAdd}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        Add to Cart
      </button>
      {sizeOpen && (
        <div className="size-backdrop" onClick={() => setSizeOpen(false)}>
          <div className="size-box" onClick={e => e.stopPropagation()}>
            <div className="size-head">
              <h4>Choose Your Size</h4>
              <button onClick={() => setSizeOpen(false)} aria-label="Close">✕</button>
            </div>
            <div className="size-grid">
              {p.sizes.map(s => (
                <button key={s} className="size-btn"
                  onClick={() => { addToCart(raw, s); setSizeOpen(false) }}>{s}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
