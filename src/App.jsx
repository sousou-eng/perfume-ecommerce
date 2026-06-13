import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import { Footer, Toast } from './components/Footer'
import Home from './pages/Home'
import {
  Shop, ProductDetails, Cart, Wishlist,
  Login, Register, Offers, About, Contact,
  Delivery, Payment, Stores,
} from './pages/Pages'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Layout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        <ScrollTop />
        <Routes>
          <Route path="/"               element={<Home />}           />
          <Route path="/shop"           element={<Shop />}           />
          <Route path="/shop/:category" element={<Shop />}           />
          <Route path="/product/:id"    element={<ProductDetails />} />
          <Route path="/cart"           element={<Cart />}           />
          <Route path="/wishlist"       element={<Wishlist />}       />
          <Route path="/login"          element={<Login />}          />
          <Route path="/register"       element={<Register />}       />
          <Route path="/offers"         element={<Offers />}         />
          <Route path="/about"          element={<About />}          />
          <Route path="/contact"        element={<Contact />}        />
          <Route path="/delivery"       element={<Delivery />}       />
          <Route path="/payment"        element={<Payment />}        />
          <Route path="/stores"         element={<Stores />}         />
          <Route path="*"               element={<Home />}           />
        </Routes>
      </div>
      <Footer />
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <Layout />
        </Router>
      </CartProvider>
    </ThemeProvider>
  )
}
