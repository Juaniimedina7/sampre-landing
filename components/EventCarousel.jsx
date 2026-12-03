'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

// Carrusel horizontal con scroll-snap nativo + flechas. photos: [{ src, name }]
// Click en una foto -> lightbox a pantalla completa (flechas / Esc para navegar).
export default function EventCarousel({ photos }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(null) // índice o null
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const scroll = (dir) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  const close = useCallback(() => setOpen(null), [])
  const prev = useCallback(() => setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length)), [photos.length])
  const next = useCallback(() => setOpen((i) => (i === null ? i : (i + 1) % photos.length)), [photos.length])

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, close, prev, next])

  return (
    <div className="relative">
      <div
        ref={ref}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <figure key={i} className="snap-center shrink-0 w-[85%] sm:w-[60%] lg:w-[46%]">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Ampliar foto${p.name ? ': ' + p.name : ''}`}
              className="group relative block w-full rounded-2xl overflow-hidden shadow-lg aspect-[3/2] bg-gray-100 cursor-zoom-in"
            >
              <img
                src={p.src}
                alt={p.name || 'Foto del evento'}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              {p.name && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 text-left">
                  <span className="text-white font-semibold drop-shadow">{p.name}</span>
                </figcaption>
              )}
            </button>
          </figure>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scroll(-1)}
        aria-label="Anterior"
        className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white shadow-lg items-center justify-center text-gray-800 transition"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        type="button"
        onClick={() => scroll(1)}
        aria-label="Siguiente"
        className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white shadow-lg items-center justify-center text-gray-800 transition"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Lightbox (portal a body para quedar por encima del header) */}
      {open !== null && mounted && createPortal(
        <div
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Anterior"
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <figure className="max-w-[92vw] max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[open].src}
              alt={photos[open].name || 'Foto del evento'}
              className="max-w-[92vw] max-h-[85vh] object-contain rounded-lg"
            />
            {photos[open].name && (
              <figcaption className="text-center text-white/90 mt-3 font-medium">{photos[open].name}</figcaption>
            )}
          </figure>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Siguiente"
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>,
        document.body
      )}
    </div>
  )
}
