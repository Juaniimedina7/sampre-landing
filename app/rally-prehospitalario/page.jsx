import Link from 'next/link'
import SponsorsMarquee from '@/components/SponsorsMarquee'
import EventCarousel from '@/components/EventCarousel'
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Trophy,
  Medal,
  Heart,
  Activity,
  Shield,
  Clock,
  GraduationCap,
  ExternalLink,
} from 'lucide-react'
import { logos, getImageUrl } from '@/lib/images'

const objetivos = [
  'Evaluar competencias clínicas, técnicas y no técnicas en el ámbito prehospitalario.',
  'Fomentar el trabajo interdisciplinario en emergencias sanitarias.',
  'Promover el uso de la simulación clínica como herramienta formativa y evaluativa.',
  'Consagrar un equipo campeón del Rally Prehospitalario SAMPRE 2026.',
]

const competencias = [
  { icon: Activity, title: 'Abordaje clínico', desc: 'Aplicación de protocolos PHTLS, ATLS, ACLS y AMLS.' },
  { icon: Heart, title: 'Toma de decisiones', desc: 'Razonamiento clínico en escenarios críticos simulados.' },
  { icon: Users, title: 'Trabajo en equipo', desc: 'Coordinación, comunicación y liderazgo (CRM).' },
  { icon: Shield, title: 'Seguridad del paciente', desc: 'Estándares de simulación segura y confidencial.' },
  { icon: Clock, title: 'Gestión del tiempo', desc: 'Priorización y uso eficiente de recursos.' },
  { icon: GraduationCap, title: 'Habilidades no técnicas', desc: 'Liderazgo y comunicación bajo presión.' },
]

// Equipos participantes (fotos del evento). NOT SAME campeón, SEL subcampeón.
const equipos = [
  { name: 'NOT SAME — Campeón', src: '/images/events/rally-2026/not-same.jpg' },
  { name: 'SEL — Subcampeón', src: '/images/events/rally-2026/sel.jpg' },
  { name: 'Acudir Emergencias Médicas', src: '/images/events/rally-2026/acudir.jpg' },
  { name: 'Emergencias Salud', src: '/images/events/rally-2026/emergencias-salud.jpg' },
  { name: 'Esteban Echeverría', src: '/images/events/rally-2026/esteban-echeverria.jpg' },
  { name: 'Florencio Varela', src: '/images/events/rally-2026/florencio-varela.jpg' },
  { name: 'HUSIC', src: '/images/events/rally-2026/husic.jpg' },
  { name: 'SIES 107 Rosario', src: '/images/events/rally-2026/sies107-rosario.jpg' },
]

// Fotos del evento (galería), subidas por SAMPRE. Sin caption.
const galeria = Array.from({ length: 18 }, (_, i) => ({
  src: `/images/events/rally-2026/album/evento-${String(i + 1).padStart(2, '0')}.jpg`,
}))

export default function RallyPrehospitalarioPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/#proximos-eventos"
              className="inline-flex items-center text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Volver a eventos
            </Link>
            <Link href="/" className="flex items-center space-x-3">
              <img
                src={getImageUrl(logos.main)}
                alt={logos.main.alt}
                className="h-12 w-auto object-contain"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/events/rally-2026/hero.jpg"
            alt="Equipos campeón y subcampeón del Rally Prehospitalario SAMPRE 2026"
            className="w-full h-full object-cover object-[center_28%]"
          />
          {/* Overlay reforzado del lado del texto para contraste */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />
          <div className="absolute inset-0 bg-primary-900/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/15 text-white px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Trophy className="w-4 h-4" />
              <span className="text-sm font-medium">1ª edición · Finalizado</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
              Rally Prehospitalario<br />SAMPRE 2026
            </h1>
            <p className="text-xl md:text-2xl text-white/95 mb-8 leading-relaxed drop-shadow">
              Somos equipo. Somos respuesta. Somos vocación.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
              <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 flex items-center gap-3 border border-white/20">
                <Calendar className="w-6 h-6 text-white flex-shrink-0" />
                <div>
                  <div className="text-xs text-white/70 uppercase tracking-wide">Fecha</div>
                  <div className="text-white font-semibold">14 y 15 de Noviembre 2026</div>
                </div>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 flex items-center gap-3 border border-white/20">
                <MapPin className="w-6 h-6 text-white flex-shrink-0" />
                <div>
                  <div className="text-xs text-white/70 uppercase tracking-wide">Sede</div>
                  <div className="text-white font-semibold">UNAJ - Florencio Varela</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#resultados"
                className="inline-flex items-center px-6 py-3 bg-white text-primary-700 font-semibold rounded-lg hover:bg-gray-100 transition-all shadow-xl hover:scale-105"
              >
                <Trophy className="w-5 h-5 mr-2" />
                Ver resultados
              </a>
              <a
                href="#galeria-evento"
                className="inline-flex items-center px-6 py-3 border-2 border-white/80 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
              >
                Ver galería
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Resultados */}
      <section id="resultados" className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold mb-3">
              <Trophy className="w-4 h-4" />
              Resultados
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Podio del Rally 2026</h2>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Campeón */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-yellow-400">
              <div className="relative aspect-[3/2]">
                <img
                  src="/images/events/rally-2026/not-same.jpg"
                  alt="Equipo NOT SAME - Campeón del Rally Prehospitalario SAMPRE 2026"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-yellow-400 text-yellow-900 font-bold px-3 py-1.5 rounded-full shadow">
                  <Trophy className="w-4 h-4" />
                  Campeón
                </span>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-gray-900">NOT SAME</h3>
                <p className="text-gray-500 text-sm mt-1">1er puesto</p>
              </div>
            </div>

            {/* Subcampeón */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-300">
              <div className="relative aspect-[3/2]">
                <img
                  src="/images/events/rally-2026/sel.jpg"
                  alt="Equipo SEL - Subcampeón del Rally Prehospitalario SAMPRE 2026"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-gray-200 text-gray-700 font-bold px-3 py-1.5 rounded-full shadow">
                  <Medal className="w-4 h-4" />
                  Subcampeón
                </span>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-gray-900">SEL</h3>
                <p className="text-gray-500 text-sm mt-1">2do puesto</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipos participantes */}
      <section id="equipos" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Equipos participantes</h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              8 equipos de emergencias prehospitalarias de todo el país se dieron cita en la UNAJ. Así se vivió el Rally.
            </p>
          </div>
          <div className="max-w-6xl mx-auto">
            <EventCarousel photos={equipos} />
          </div>
        </div>
      </section>

      {/* Galería del evento */}
      <section id="galeria-evento" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Galería del evento</h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Simulaciones, evaluación de jueces, charlas y premiación: así se vivieron las dos jornadas del Rally.
            </p>
          </div>
          <div className="max-w-6xl mx-auto">
            <EventCarousel photos={galeria} />
          </div>
          <div className="text-center mt-10">
            <a
              href="https://photos.app.goo.gl/JXdHJcq591zhdMv18"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border-2 border-primary-600 text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
            >
              Ver todas las fotos en Google Photos
              <ExternalLink className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Qué fue */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              ¿En qué consistió?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed text-center mb-12">
              El Rally Prehospitalario SAMPRE 2026 fue una <strong>competencia académica y profesional</strong> para equipos
              de emergencias prehospitalarias del ámbito público y privado. Promovió la excelencia, el trabajo en equipo y
              la toma de decisiones clínicas mediante la resolución de <strong>escenarios simulados realistas</strong>.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-primary-50 to-white rounded-xl p-6 border border-primary-100">
                <Activity className="w-10 h-10 text-primary-600 mb-3" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Escenarios realistas</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Situaciones críticas recreadas con actores y simuladores de alta fidelidad. Reanimación, trauma, vía aérea
                  y emergencias médicas bajo protocolos internacionales.
                </p>
              </div>
              <div className="bg-gradient-to-br from-secondary-50 to-white rounded-xl p-6 border border-secondary-100">
                <Users className="w-10 h-10 text-secondary-600 mb-3" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Enfoque en equipo</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Se valoró coordinación, comunicación y liderazgo. Cada escenario evaluó el desempeño integral del equipo
                  bajo presión, no solo técnico.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary-50 to-white rounded-xl p-6 border border-primary-100">
                <Shield className="w-10 h-10 text-primary-600 mb-3" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Aval académico</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Avalado por SASIM, con aval universitario de la UNAJ. Certificación académica para todos los participantes.
                </p>
              </div>
              <div className="bg-gradient-to-br from-secondary-50 to-white rounded-xl p-6 border border-secondary-100">
                <Trophy className="w-10 h-10 text-secondary-600 mb-3" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Premios</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Reconocimiento al equipo campeón, certificados de participación y premios especiales definidos por la
                  organización.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objetivos */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Objetivos
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {objetivos.map((obj, i) => (
                <div key={i} className="flex items-start gap-3 bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {i + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed">{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Competencias evaluadas */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Competencias evaluadas
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {competencias.map((c, i) => {
                const Icon = c.icon
                return (
                  <div key={i} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">{c.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{c.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Auspiciantes */}
      <SponsorsMarquee />

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} SAMPRE - Sociedad Argentina de Medicina Prehospitalaria
          </p>
        </div>
      </footer>
    </main>
  )
}
