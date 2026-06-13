import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Footer.css'

export function Toast() {
  const { toasts } = useCart()
  if (!toasts.length) return null
  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      {toasts.map(t => <div key={t.id} className="toast">{t.msg}</div>)}
    </div>
  )
}

/* Real social links for Samar */
const SOCIALS = [
  {
    name: 'Facebook',
    url:  'https://www.facebook.com/samar.sboui.2025',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    name: 'Instagram',
    url:  'https://www.instagram.com/samarsbouwww/',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
]

export function Footer() {
  const [email,  setEmail]  = useState('')
  const [joined, setJoined] = useState(false)

  const cols = {
    Collections: [
      { l: 'Floral',          t: '/shop/floral'   },
      { l: 'Oriental',        t: '/shop/oriental' },
      { l: 'Fresh & Aquatic', t: '/shop/fresh'    },
      { l: 'Woody',           t: '/shop/woody'    },
      { l: 'New Arrivals',    t: '/shop/new'      },
      { l: 'Sale',            t: '/shop/sale'     },
    ],
    'My Account': [
      { l: 'Sign In',        t: '/login'    },
      { l: 'Create Account', t: '/register' },
      { l: 'My Wishlist',    t: '/wishlist' },
      { l: 'My Orders',      t: '/cart'     },
    ],
    Services: [
      { l: 'Delivery',      t: '/delivery' },
      { l: 'Payment',       t: '/payment'  },
      { l: 'Returns',       t: '/delivery' },
      { l: 'Contact Us',    t: '/contact'  },
      { l: 'Our Boutiques', t: '/stores'   },
      { l: 'Our House',     t: '/about'    },
    ],
  }

  return (
    <footer className="footer">
      {/* Social Banner */}
      <div className="f-social-banner">
        <div className="container f-social-inner">
          <div className="f-social-text">
            <span className="eyebrow" style={{ color: 'var(--gold)' }}>Follow Us</span>
            <p className="f-social-title">Stay Connected with Samar</p>
            <p className="f-social-sub">New arrivals, exclusive offers & fragrance inspiration</p>
          </div>
          <div className="f-social-links">
            {SOCIALS.map(s => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="f-social-btn"
                aria-label={`Follow us on ${s.name}`}
              >
                <span className="f-social-btn-icon">{s.icon}</span>
                <span className="f-social-btn-text">
                  <span className="f-social-btn-label">{s.name}</span>
                  <span className="f-social-btn-handle">
                    {s.name === 'Facebook' ? 'samar.sboui.2025' : 'samarsbouwww'}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="f-news">
        <div className="container f-news-inner">
          <div>
            <h3 className="f-news-title">The Samar Circle</h3>
            <p className="f-news-sub">Join for exclusive offers, early access and fragrance stories</p>
          </div>
          {joined
            ? <p className="f-news-ok">✦ Welcome to the Samar Circle!</p>
            : (
              <form className="f-news-form" onSubmit={e => { e.preventDefault(); setJoined(true) }}>
                <input type="email" placeholder="Your email address" value={email}
                  onChange={e => setEmail(e.target.value)} required aria-label="Email address" />
                <button type="submit">Join Now</button>
              </form>
            )
          }
        </div>
      </div>

      {/* Main */}
      <div className="f-main container">
        <div className="f-brand">
          <div className="f-logo"><span>S</span>amar</div>
          <p className="f-tagline">
            A luxury online boutique dedicated exclusively to women's fine fragrances.
            A curated selection of the world's greatest perfume houses, delivered to your door.
          </p>
          {/* Social icons in footer brand column */}
          <div className="f-socials">
            {SOCIALS.map(s => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="f-soc"
                aria-label={`Follow on ${s.name}`}
              >
                {s.icon}
              </a>
            ))}
          </div>
          <div className="f-certs">
            <span>✦ 100% Authentic</span>
            <span>🌿 Eco Packaging</span>
          </div>
        </div>
        {Object.entries(cols).map(([col, items]) => (
          <div key={col} className="f-col">
            <h4 className="f-col-title">{col}</h4>
            <ul className="f-links">
              {items.map(({ l, t }) => (
                <li key={l}><Link to={t}>{l}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Payment */}
      <div className="f-pay">
        <div className="container f-pay-inner">
          <span className="f-pay-lbl">Secure Payment:</span>
          <div className="f-pay-icons">
            {['VISA', 'MC', 'D17', 'PayPal', 'AMEX'].map(m => (
              <span key={m} className="f-pay-ic">{m}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="f-bottom">
        <div className="container f-bottom-inner">
          <p>© {new Date().getFullYear()} Samar Parfumerie. All rights reserved. Tunisia.</p>
          <div className="f-legal">
            <a href="#top">Legal</a>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
