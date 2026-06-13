const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const apiFetch = async (url, opts = {}) => {
  const token = localStorage.getItem('samar_token')
  const res = await fetch(`${BASE}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    ...opts
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error)
  }
  return res.json()
}

export const productAPI = {
  getAll:  (params = {}) => apiFetch(`/products?${new URLSearchParams(params)}`),
  getById: (id)          => apiFetch(`/products/${id}`),
  search:  (q)           => apiFetch(`/products/search?q=${q}`),
}

export const authAPI = {
  login:     (email, password) => apiFetch('/auth/login', {
    method: 'POST', body: JSON.stringify({ email, password })
  }),
  register:  (data) => apiFetch('/auth/register', {
    method: 'POST', body: JSON.stringify(data)
  }),
  saveToken: (t) => localStorage.setItem('samar_token', t),
  logout:    ()  => localStorage.removeItem('samar_token'),
  isLogged:  ()  => !!localStorage.getItem('samar_token'),
}

export const promoAPI = {
  validate: (code, subtotal) => apiFetch('/promos/validate', {
    method: 'POST', body: JSON.stringify({ code, subtotal })
  })
}