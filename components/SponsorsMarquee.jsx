// Marquee de auspiciantes con scroll infinito (CSS puro). Pausa al pasar el mouse
// y respeta prefers-reduced-motion. Ver keyframes `marquee` en globals.css.

const sponsors = [
  { name: 'Acudir Emergencias Médicas', src: '/images/sponsors/acudir.png' },
  { name: 'Angels', src: '/images/sponsors/angels.png' },
  { name: 'Boehringer Ingelheim', src: '/images/sponsors/boehringer.png' },
]

export default function SponsorsMarquee() {
  // Repetimos la lista para llenar el ancho y la duplicamos para el loop sin cortes.
  const reel = [...sponsors, ...sponsors, ...sponsors, ...sponsors]
  const track = [...reel, ...reel]

  return (
    <section className="py-14 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">
            Con el apoyo de
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Auspiciantes</h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Gracias a las instituciones que acompañan el Rally Prehospitalario SAMPRE 2026.
          </p>
        </div>
      </div>

      <div className="marquee-mask group overflow-hidden">
        <div className="marquee-track flex w-max items-center group-hover:[animation-play-state:paused]">
          {track.map((s, i) => (
            <div
              key={i}
              className="mr-6 md:mr-8 flex-shrink-0 h-24 w-48 md:h-28 md:w-56 bg-white rounded-xl border border-gray-100 shadow-sm flex items-center justify-center px-6 transition-shadow hover:shadow-md"
            >
              <img
                src={s.src}
                alt={s.name}
                className="max-h-12 md:max-h-14 w-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
