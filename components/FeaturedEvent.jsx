import Link from 'next/link'
import { Trophy, ArrowRight } from 'lucide-react'

// Franja "Evento destacado 2026" en la home que lleva al recap del Rally.
export default function FeaturedEvent() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/events/rally-2026/hero.jpg"
          alt="Rally Prehospitalario SAMPRE 2026 — equipos campeón y subcampeón"
          className="w-full h-full object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />
        <div className="absolute inset-0 bg-primary-900/35" />
      </div>

      <div className="relative container mx-auto px-4 py-16 md:py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 bg-yellow-400 text-yellow-900 px-4 py-1.5 rounded-full text-sm font-bold mb-5 shadow">
            <Trophy className="w-4 h-4" />
            Evento destacado · 2026
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Rally Prehospitalario SAMPRE 2026
          </h2>
          <p className="text-lg text-white/90 mb-3 leading-relaxed">
            La 1ª edición reunió a 8 equipos de emergencias prehospitalarias de todo el país en la UNAJ.
          </p>
          <p className="text-white/80 mb-8">
            Campeón: <strong className="text-white">NOT SAME</strong>
            <span className="mx-2">·</span>
            Subcampeón: <strong className="text-white">SEL</strong>
          </p>
          <Link
            href="/rally-prehospitalario"
            className="inline-flex items-center px-7 py-3.5 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition-all shadow-xl hover:scale-105"
          >
            Reviví el Rally
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
