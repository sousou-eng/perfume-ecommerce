import React, { createContext, useContext, useReducer, useCallback } from 'react'

const CartCtx = createContext(null)

const initialState = {
  cart:    [],
  wish:    [],
  toasts:  [],
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_CART': {
      const key = `${action.p.id}-${action.size}`
      const ex  = state.cart.find(i => i.key === key)
      const cart = ex
        ? state.cart.map(i => i.key === key ? { ...i, qty: i.qty + action.qty } : i)
        : [...state.cart, { ...action.p, key, size: action.size, qty: action.qty }]
      return { ...state, cart }
    }
    case 'REMOVE_CART':
      return { ...state, cart: state.cart.filter(i => i.key !== action.key) }
    case 'UPDATE_QTY':
      return { ...state, cart: state.cart.map(i => i.key === action.key ? { ...i, qty: action.qty } : i) }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    case 'TOGGLE_WISH': {
      const inW = state.wish.find(i => i.id === action.p.id)
      return { ...state, wish: inW ? state.wish.filter(i => i.id !== action.p.id) : [...state.wish, action.p] }
    }
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, { id: Date.now(), msg: action.msg }] }
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.id) }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const toast = useCallback((msg) => {
    const id = Date.now()
    dispatch({ type: 'ADD_TOAST', msg })
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', id }), 2800)
  }, [])

  const addToCart = useCallback((p, size, qty = 1) => {
    dispatch({ type: 'ADD_CART', p, size, qty })
    toast(`✦ ${p.name} added to cart`)
  }, [toast])

  const removeFromCart = useCallback(key  => dispatch({ type: 'REMOVE_CART', key }), [])
  const updateQty      = useCallback((key, qty) => { if (qty >= 1) dispatch({ type: 'UPDATE_QTY', key, qty }) }, [])
  const clearCart      = useCallback(() => dispatch({ type: 'CLEAR_CART' }), [])

  const toggleWish = useCallback((p) => {
    const inW = state.wish.find(i => i.id === p.id)
    dispatch({ type: 'TOGGLE_WISH', p })
    toast(inW ? '♡ Removed from wishlist' : '♥ Added to wishlist')
  }, [state.wish, toast])

  const inWish = useCallback(id => state.wish.some(i => i.id === id), [state.wish])

  const cartTotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0)
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0)

  return (
    <CartCtx.Provider value={{
      cart: state.cart, addToCart, removeFromCart, updateQty, clearCart,
      wish: state.wish, toggleWish, inWish,
      toasts: state.toasts,
      cartTotal, cartCount,
    }}>
      {children}
    </CartCtx.Provider>
  )
}

export const useCart = () => useContext(CartCtx)
