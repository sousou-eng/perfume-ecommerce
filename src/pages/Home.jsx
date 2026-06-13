import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { PRODUCTS, CATEGORIES, HERO_SLIDES, REVIEWS } from '../data/products'
import './Home.css'

/* ── Hero ── */
function Hero() {
  const [cur,  setCur]  = useState(0)
  const [anim, setAnim] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const t = setInterval(() => {
      setAnim(false)
      setTimeout(() => { setCur(c => (c + 1) % HERO_SLIDES.length); setAnim(true) }, 160)
    }, 6500)
    return () => clearInterval(t)
  }, [])

  const goTo = (i) => { setAnim(false); setTimeout(() => { setCur(i); setAnim(true) }, 160) }
  const s = HERO_SLIDES[cur]

  return (
    <section className="hero" aria-label="Featured fragrances">
      <div className={`hero-bg ${anim ? 'hero-bg--in' : ''}`}>
        <img src={s.img} alt="" aria-hidden className="hero-bg-img" fetchpriority="high" />
        <div className="hero-overlay" />
      </div>

      <div className={`hero-content container ${anim ? 'hero-content--in' : ''}`}>
        <span className="eyebrow hero-eyebrow">{s.eyebrow}</span>
        <div className="hero-brand">{s.brand}</div>
        <h1 className="hero-title">
          {s.title}<br />
          <em className="hero-em">{s.sub}</em>
        </h1>
        <p className="hero-desc">{s.desc}</p>
        <div className="hero-price-block">
          <span className="hero-from">From</span>
          <span className="hero-amount">{s.price} TND</span>
        </div>
        <div className="hero-btns">
          <button className="btn btn-gold" onClick={() => navigate(`/product/${s.productId}`)}>
            Discover Now
          </button>
          <button className="btn btn-outline-light" onClick={() => navigate('/shop')}>
            View Collection
          </button>
        </div>
      </div>

      {/* Arrows */}
      <button className="hero-arr hero-arr--l" onClick={() => goTo((cur - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} aria-label="Previous slide">‹</button>
      <button className="hero-arr hero-arr--r" onClick={() => goTo((cur + 1) % HERO_SLIDES.length)} aria-label="Next slide">›</button>

      {/* Dots */}
      <div className="hero-dots" role="tablist">
        {HERO_SLIDES.map((_, i) => (
          <button key={i} className={`hero-dot ${i === cur ? 'hero-dot--on' : ''}`}
            onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`} role="tab" aria-selected={i === cur} />
        ))}
      </div>
    </section>
  )
}

/* ── Marquee ── */
function Marquee() {
  const items = [
    '✦ 100% Women\'s Collection',
    '✦ Free Delivery Over 200 TND',
    '✦ Authentic Guaranteed',
    '✦ Easy 14-Day Returns',
    '✦ Secure Payment',
    '✦ New Arrivals Weekly',
    '✦ Exclusive Maison Samar',
  ]
  return (
    <div className="marquee" aria-hidden>
      <div className="mtrack">
        {[...items, ...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  )
}

/* ── Category Tiles ── */
function CatTiles() {
  return (
    <section className="section">
      <div className="container">
        <div className="sec-hdr">
          <span className="eyebrow">Shop by Family</span>
          <h2 className="display-md sec-title">Explore Our Collections</h2>
          <div className="gold-line" />
        </div>
        <div className="cat-grid">
          {CATEGORIES.map(c => (
            <Link key={c.slug} to={`/shop/${c.slug}`} className="cat-tile" aria-label={`${c.label} collection`}>
              <div className="cat-tile-img">
                <img src={c.img} alt={c.label} loading="lazy" />
                <div className="cat-tile-ov" />
              </div>
              <div className="cat-tile-body">
                <h3 className="cat-tile-label">{c.label}</h3>
                <p className="cat-tile-notes">{c.notes}</p>
                <span className="cat-tile-cnt">{c.count} fragrances</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Promo Band ── */
function PromoBand() {
  return (
    <div className="promo-band">
      <Link to="/shop/sale" className="pb pb--dark">
        <div className="pb-pct">Up to −50%</div>
        <div className="pb-info">
          <span className="pb-title">Current Promotions</span>
          <span className="pb-sub">Selected fragrances at exceptional prices</span>
        </div>
        <span className="pb-arr">→</span>
      </Link>
      <Link to="/offers" className="pb pb--gold">
        <div className="pb-pct">✦</div>
        <div className="pb-info">
          <span className="pb-title">The Samar Circle</span>
          <span className="pb-sub">Join for exclusive member privileges</span>
        </div>
        <span className="pb-arr">→</span>
      </Link>
    </div>
  )
}

/* ── Product Row ── */
function ProductRow({ eyebrow, title, products, link }) {
  return (
    <section className="section">
      <div className="container">
        <div className="sec-hdr-row">
          <div>
            <span className="eyebrow" style={{ display: 'block', marginBottom: '.5rem' }}>{eyebrow}</span>
            <h2 className="display-sm">{title}</h2>
          </div>
          <Link to={link} className="btn btn-outline">View All</Link>
        </div>
        <div className="gold-line" />
        <div className="prod-grid-4">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}

/* ── Editorial / Maison Samar ── */
function Editorial() {
  return (
    <div className="editorial">
      <div className="ed-img">
        <img src="https://media.parfumo.com/user_imagery/08/08_44a650e6f5e03f755636f4c8b9333dc4c06ca591_1200.jpg" alt="Maison Samar exclusive fragrance" loading="lazy" />
      </div>
      <div className="ed-body">
        <span className="eyebrow" style={{ color: 'var(--gold-l)' }}>Exclusive</span>
        <h2 className="ed-title">
          Maison Samar<br />
          <em style={{ color: 'var(--gold-l)' }}>Our Signature</em>
        </h2>
        <div style={{ width: 40, height: 1, background: 'var(--gold)', margin: '1.5rem 0' }} />
        <p className="ed-desc">
          Four exclusive fragrances created by Maison Samar — original compositions
          that carry the essence of the Mediterranean, crafted for women who know
          exactly who they are.
        </p>
        <Link to="/shop" className="btn btn-gold">Discover Maison Samar</Link>
      </div>
    </div>
  )
}

/* ── Testimonials ── */
function Testimonials() {
  return (
    <section className="testi-section">
      <div className="container">
        <div className="sec-hdr" style={{ textAlign: 'center' }}>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '.75rem' }}>What Our Clients Say</span>
          <h2 className="display-sm" style={{ color: 'var(--ivory)' }}>Customer Reviews</h2>
          <div className="gold-line gold-line-c" />
        </div>
        <div className="testi-grid">
          {REVIEWS.map(r => (
            <div key={r.name} className="testi-card">
              <div className="testi-stars" aria-label={`${r.rating} out of 5 stars`}>
                {'★'.repeat(r.rating)}
              </div>
              <p className="testi-text">"{r.text}"</p>
              <div className="testi-author">
                <div className="testi-av">{r.name[0]}</div>
                <div>
                  <div className="testi-name">{r.name}</div>
                  <div className="testi-loc">{r.city}, Tunisia</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Why Samar ── */
function WhySamar() {
  const items = [
    { icon: '✦', title: 'Samar Selection',  desc: 'Every fragrance is carefully chosen for the discerning modern woman.' },
    { icon: '🚚', title: 'Free Delivery',    desc: 'Complimentary on all orders over 200 TND, delivered 24–48h across Tunisia.' },
    { icon: '🔒', title: 'Secure Payment',   desc: 'CB, D17, PayPal — all transactions protected by SSL encryption.' },
    { icon: '↩',  title: 'Easy Returns',     desc: '14 days to change your mind, full refund guaranteed, no questions asked.' },
  ]
  return (
    <section className="why-section">
      <div className="container">
        <div className="why-grid">
          {items.map(w => (
            <div key={w.title} className="why-card">
              <span className="why-icon">{w.icon}</span>
              <h4 className="why-title">{w.title}</h4>
              <p className="why-desc">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Brands — Perfume Houses Only ── */
function Brands() {
  // Only women's perfume brands — NO makeup, NO watches, NO accessories
  const brands = [
    { name: 'YVES SAINT LAURENT', short: 'YSL',          note: 'Libre · Black Opium · Mon Paris' },
    { name: 'CHANEL',             short: 'CHANEL',        note: 'N°5 · Coco Mademoiselle · Chance' },
    { name: 'DIOR',               short: 'DIOR',          note: "Miss Dior · J'adore · Hypnotic Poison" },
    { name: 'LANCÔME',            short: 'LANCÔME',       note: 'La Vie est Belle · Idôle · Trésor' },
    { name: 'GIORGIO ARMANI',     short: 'ARMANI',        note: 'Sì · My Way · Acqua di Giò' },
    { name: 'CHLOÉ',              short: 'CHLOÉ',         note: 'Chloé · Nomade · Rose Naturelle' },
    { name: 'GUCCI',              short: 'GUCCI',         note: 'Bloom · Flora · Guilty' },
    { name: 'GIVENCHY',           short: 'GIVENCHY',      note: "Irresistible · L'Interdit · Ange ou Démon" },
    { name: 'GUERLAIN',           short: 'GUERLAIN',      note: 'Mon Guerlain · La Petite Robe Noire · Idylle' },
    { name: 'ELIE SAAB',         short: 'ELIE SAAB',     note: 'Le Parfum · Girl of Now · Rose Couture' },
    { name: 'VIKTOR & ROLF',     short: 'V&R',            note: 'Flowerbomb · Bonbon · Spicebomb' },
    { name: 'DOLCE & GABBANA',   short: 'D&G',            note: 'Light Blue · The One · Devotion' },
    { name: 'CAROLINA HERRERA',  short: 'C. HERRERA',     note: 'Good Girl · 212 · Very Good Girl' },
    { name: 'PACO RABANNE',      short: 'PACO RABANNE',   note: 'Lady Million · Olympéa · Fame' },
    { name: 'BURBERRY',          short: 'BURBERRY',       note: 'Her · My Burberry · Brit' },
    { name: 'MAISON SAMAR',      short: 'SAMAR',          note: "Ciel d'Ambre · Nuit Précieuse · Vétiver Solaire" },
  ]

  const [pos, setPos] = React.useState(0)
  const visible = 4
  const max = brands.length - visible

  React.useEffect(() => {
    const t = setInterval(() => setPos(p => (p >= max ? 0 : p + 1)), 2800)
    return () => clearInterval(t)
  }, [max])

  const prev = () => setPos(p => Math.max(0, p - 1))
  const next = () => setPos(p => Math.min(max, p + 1))

  return (
    <section className="brands-section">
      <div className="container">
        <div className="brands-header">
          <span className="eyebrow">Exclusive Partners</span>
          <h2 className="brands-title">Women's Perfume Houses</h2>
          <div className="gold-line" />
          <p className="brands-sub">
            We carry only the world's greatest fragrance maisons — 100% authentic women's perfumes.
            <br /><strong style={{ color: 'var(--gold)' }}>No makeup · No watches · No accessories.</strong>
          </p>
        </div>
        {/* Carousel */}
        <div className="brands-carousel-wrap">
          <button className="brands-arr brands-arr--l" onClick={prev} aria-label="Previous" disabled={pos === 0}>‹</button>
          <div className="brands-carousel-viewport">
            <div
              className="brands-carousel-track"
              style={{ transform: `translateX(-${pos * (100 / visible)}%)` }}
            >
              {brands.map(b => (
                <Link key={b.name} to="/shop" className="brand-card" aria-label={`Browse ${b.name} fragrances`}>
                  <div className="brand-card-inner">
                    <div className="brand-short">{b.short}</div>
                    <div className="brand-full">{b.name}</div>
                    <div className="brand-note">{b.note}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <button className="brands-arr brands-arr--r" onClick={next} aria-label="Next" disabled={pos >= max}>›</button>
        </div>
        {/* Dots */}
        <div className="brands-dots" aria-label="Brand carousel position">
          {Array.from({ length: max + 1 }, (_, i) => (
            <button key={i} className={`brands-dot ${i === pos ? 'brands-dot--on' : ''}`}
              onClick={() => setPos(i)} aria-label={`Go to position ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Home ── */
export default function Home() {
  const featured   = PRODUCTS.filter(p => !p.isNew && p.isBest).slice(0, 4)
  const newItems   = PRODUCTS.filter(p => p.isNew).slice(0, 4)
  const bestsellers = PRODUCTS.filter(p => p.isBest).slice(0, 4)

  return (
    <main>
      <Hero />
      <Marquee />
      <CatTiles />
      <PromoBand />
      <ProductRow eyebrow="Curated for You"        title="Featured Perfumes"        products={featured}    link="/shop" />
      <Editorial />
      <ProductRow eyebrow="Just Arrived"           title="New Collection"           products={newItems}    link="/shop/new" />
      <ProductRow eyebrow="Client Favourites"      title="Best Sellers"             products={bestsellers} link="/shop" />
      <Testimonials />
      <Brands />
      <WhySamar />
    </main>
  )
}
