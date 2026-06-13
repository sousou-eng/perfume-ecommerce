import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

const ThemeCtx = createContext(null)

// Zoom limits
const ZOOM_MIN  = 80
const ZOOM_MAX  = 130
const ZOOM_STEP = 10
const ZOOM_DEF  = 100

export function ThemeProvider({ children }) {
  // ── Dark mode ──────────────────────────────────────────────────
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('samar_dark')
    if (saved !== null) return saved === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // ── Zoom ───────────────────────────────────────────────────────
  const [zoom, setZoom] = useState(() => {
    return Number(localStorage.getItem('samar_zoom') || ZOOM_DEF)
  })

  // Apply dark class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('samar_dark', dark)
  }, [dark])

  // Apply zoom via font-size on <html>
  useEffect(() => {
    document.documentElement.style.fontSize = `${zoom}%`
    localStorage.setItem('samar_zoom', zoom)
  }, [zoom])

  const toggleDark = useCallback(() => setDark(d => !d), [])

  const zoomIn  = useCallback(() => setZoom(z => Math.min(ZOOM_MAX, z + ZOOM_STEP)), [])
  const zoomOut = useCallback(() => setZoom(z => Math.max(ZOOM_MIN, z - ZOOM_STEP)), [])
  const zoomReset = useCallback(() => setZoom(ZOOM_DEF), [])

  return (
    <ThemeCtx.Provider value={{ dark, toggleDark, zoom, zoomIn, zoomOut, zoomReset, ZOOM_MIN, ZOOM_MAX }}>
      {children}
    </ThemeCtx.Provider>
  )
}

export const useTheme = () => useContext(ThemeCtx)
