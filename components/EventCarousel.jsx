'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Carrusel horizontal con scroll-snap nativo + flechas. photos: [{ src, name }]
export default function EventCarousel({ photos }) {
  const ref = useRef(null)

  const scroll = (dir) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div
        ref={ref}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <figure
            key={i}
            className="snap-center shrink-0 w-[85%] sm:w-[60%] lg:w-[46%]"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[3/2] bg-gray-100">
              <img src={p.src} alt={p.name || 'Foto del evento'} className="w-full h-full object-cover" loading="lazy" />
              {p.name && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4">
                  <span className="text-white font-semibold drop-shadow">{p.name}</span>
                </figcaption>
              )}
            </div>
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
    </div>
  )
}
