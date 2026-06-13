require('dotenv').config()
const express = require('express')
const cors    = require('cors')
const mysql   = require('mysql2/promise')

const app  = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }))
app.use(express.json())

const db = mysql.createPool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     process.env.DB_PORT     || 3306,
  user:     process.env.DB_USER     || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME     || 'samar_parfumerie',
  charset:  'utf8mb4',
  waitForConnections: true,
  connectionLimit:    10,
})

db.getConnection()
  .then(conn => {
    console.log('✦ Database connected — samar_parfumerie')
    conn.release()
  })
  .catch(err => {
    console.error('✕ Database error:', err.message)
    process.exit(1)
  })

// ── Health ──────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', project: 'Samar Parfumerie', timestamp: new Date().toISOString() })
})

// ── GET /api/products ───────────────────────────────────────
app.get('/api/products', async (req, res) => {
  try {
    const { category, sale, newIn, bestseller, q, sort } = req.query
    let sql = 'SELECT * FROM v_products WHERE 1=1'
    const params = []

    if (category)         { sql += ' AND category_slug = ?'; params.push(category) }
    if (sale === '1')     { sql += ' AND is_promo = 1' }
    if (newIn === '1')    { sql += ' AND is_new = 1' }
    if (bestseller==='1') { sql += ' AND is_bestseller = 1' }
    if (q) {
      sql += ' AND (name LIKE ? OR brand_name LIKE ?)'
      params.push(`%${q}%`, `%${q}%`)
    }

    if (sort === 'price-asc')   sql += ' ORDER BY price ASC'
    else if (sort === 'price-desc') sql += ' ORDER BY price DESC'
    else if (sort === 'rating')     sql += ' ORDER BY rating_avg DESC'
    else                            sql += ' ORDER BY sort_order ASC'

    const [rows] = await db.execute(sql, params)
    res.json({ data: rows, total: rows.length })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/products/search ────────────────────────────────
app.get('/api/products/search', async (req, res) => {
  try {
    const { q = '' } = req.query
    if (q.length < 2) return res.json({ data: [] })
    const [rows] = await db.execute(
      `SELECT id, slug, name, brand_name, price, image_main, color_hex
       FROM v_products WHERE name LIKE ? OR brand_name LIKE ? LIMIT 5`,
      [`%${q}%`, `%${q}%`]
    )
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/products/:id ───────────────────────────────────
app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params

    const [[product]] = await db.execute(
      'SELECT * FROM v_products WHERE id = ?', [id]
    )
    if (!product) return res.status(404).json({ error: 'Product not found' })

    const [sizes] = await db.execute(
      'SELECT * FROM product_sizes WHERE product_id = ? AND is_active = 1 ORDER BY size_ml',
      [id]
    )

    const [notes] = await db.execute(
      `SELECT tier, note_name, sort_order FROM product_notes
       WHERE product_id = ?
       ORDER BY FIELD(tier,'top','heart','base'), sort_order`,
      [id]
    )

    const pyramid = { top: [], heart: [], base: [] }
    notes.forEach(n => pyramid[n.tier]?.push(n.note_name))

    const [related] = await db.execute(
      `SELECT id, slug, name, brand_name, price, image_main, rating_avg, is_new, is_promo
       FROM v_products
       WHERE category_slug = ? AND id != ?
       ORDER BY is_bestseller DESC, rating_avg DESC LIMIT 4`,
      [product.category_slug, id]
    )

    res.json({ data: { ...product, sizes, pyramid, related } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/categories ─────────────────────────────────────
app.get('/api/categories', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM categories WHERE is_active = 1 ORDER BY sort_order'
    )
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/brands ─────────────────────────────────────────
app.get('/api/brands', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM brands WHERE is_active = 1 ORDER BY sort_order'
    )
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/auth/register ─────────────────────────────────
app.post('/api/auth/register', async (req, res) => {
  try {
    const bcrypt = require('bcrypt')
    const jwt    = require('jsonwebtoken')
    const { first_name, last_name, email, password } = req.body

    if (!first_name || !email || !password)
      return res.status(400).json({ error: 'All fields required' })

    const [[existing]] = await db.execute(
      'SELECT id FROM users WHERE email = ?', [email]
    )
    if (existing) return res.status(409).json({ error: 'Email already used' })

    const hash = await bcrypt.hash(password, 12)
    const [result] = await db.execute(
      'INSERT INTO users (first_name, last_name, email, password_hash) VALUES (?,?,?,?)',
      [first_name, last_name || '', email, hash]
    )

    const token = jwt.sign(
      { id: result.insertId, email, first_name },
      process.env.JWT_SECRET || 'samar_secret',
      { expiresIn: '7d' }
    )

    res.status(201).json({
      message: 'Welcome to Samar Circle!',
      token,
      user: { id: result.insertId, first_name, last_name, email }
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/auth/login ────────────────────────────────────
app.post('/api/auth/login', async (req, res) => {
  try {
    const bcrypt = require('bcrypt')
    const jwt    = require('jsonwebtoken')
    const { email, password } = req.body

    if (!email || !password)
      return res.status(400).json({ error: 'Email and password required' })

    const [[user]] = await db.execute(
      'SELECT * FROM users WHERE email = ? AND is_active = 1', [email]
    )
    if (!user) return res.status(401).json({ error: 'Incorrect email or password' })

    const ok = await bcrypt.compare(password, user.password_hash)
    if (!ok) return res.status(401).json({ error: 'Incorrect email or password' })

    const token = jwt.sign(
      { id: user.id, email: user.email, first_name: user.first_name },
      process.env.JWT_SECRET || 'samar_secret',
      { expiresIn: '7d' }
    )

    res.json({
      message: 'Login successful',
      token,
      user: {
        id:             user.id,
        first_name:     user.first_name,
        email:          user.email,
        loyalty_points: user.loyalty_points
      }
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/promos/validate ───────────────────────────────
app.post('/api/promos/validate', async (req, res) => {
  try {
    const { code, subtotal = 0 } = req.body
    if (!code) return res.status(400).json({ error: 'Code required' })

    const [[promo]] = await db.execute(
      `SELECT * FROM promo_codes
       WHERE code = ? AND is_active = 1
         AND (valid_until IS NULL OR valid_until >= CURDATE())
         AND (max_uses IS NULL OR used_count < max_uses)`,
      [code.toUpperCase()]
    )

    if (!promo) return res.status(404).json({ error: 'Invalid or expired code' })

    if (promo.min_order_amount && parseFloat(subtotal) < promo.min_order_amount)
      return res.status(400).json({ error: `Minimum order: ${promo.min_order_amount} TND` })

    const discount = promo.discount_type === 'percent'
      ? (parseFloat(subtotal) * promo.discount_value / 100)
      : parseFloat(promo.discount_value)

    res.json({
      valid:           true,
      code:            promo.code,
      discount_type:   promo.discount_type,
      discount_value:  promo.discount_value,
      discount_amount: Math.round(discount * 1000) / 1000,
      description:     promo.description
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/stores ─────────────────────────────────────────
app.get('/api/stores', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM stores WHERE is_active = 1 ORDER BY sort_order'
    )
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── 404 ─────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` })
})

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✦ Samar Parfumerie API → http://localhost:${PORT}`)
  console.log(`   Health:   http://localhost:${PORT}/api/health`)
  console.log(`   Products: http://localhost:${PORT}/api/products`)
  console.log(`   Product:  http://localhost:${PORT}/api/products/1`)
})