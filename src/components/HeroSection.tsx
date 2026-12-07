import { ArrowUpRight } from 'lucide-react';
import { BRAND_CHANNELS } from '../data/editorialContent';

// Hero comercial orientado a conversión con pregunta gancho, propuesta de valor y doble CTA
export function HeroSection() {
  return (
    <section
      id="inicio"
      className="bg-[var(--color-marfil)] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch animate-subtle-in">
          {/* Columna izquierda: pregunta gancho, título CRO, subtítulo y CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 py-2 lg:py-8">
            <p className="font-display text-xs sm:text-sm tracking-[0.04em] text-[var(--color-bordo)] font-semibold">
              ¿Dónde se está frenando tus publicaciones o tu proceso comercial?
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] leading-[1.1] tracking-tight text-[var(--color-carbon)] font-bold max-w-2xl">
              Tu marketing no necesita más ruido.{' '}
              <span className="text-[var(--color-bordo)] font-bold">
                Necesita un sistema que venda.
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-[var(--color-carbon)]/80 leading-relaxed max-w-xl">
              Ayudo a marcas y equipos a detectar dónde se frena su embudo, ordenar su proceso comercial y convertir más consultas en ventas.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={BRAND_CHANNELS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-sm font-semibold hover:bg-[var(--color-bordo-hover)] transition-colors duration-200 whitespace-nowrap"
              >
                Agenda un diagnóstico
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#proceso"
                className="inline-flex items-center justify-center py-2 font-display text-sm font-semibold text-[var(--color-carbon)] border-b border-[var(--color-taupe)] hover:border-[var(--color-bordo)] hover:text-[var(--color-bordo)] transition-colors duration-200 whitespace-nowrap"
              >
                Ver cómo funciona
              </a>
            </div>
          </div>

          {/* Columna retrato derecha */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[400px] sm:min-h-[480px] lg:min-h-[540px] rounded-3xl overflow-hidden bg-[var(--color-beige)] border border-[var(--color-taupe)]/35">
              <img
                src="/assets/aistudio/mariamarketing2.png"
                alt="María Eljuri, consultora estratégica en marketing y procesos comerciales"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top rounded-3xl"
              />
            </div>
          </div>
        </div>

        {/* Banda inferior en Carbón con foco de negocio */}
        <div className="mt-14 rounded-3xl bg-[var(--color-carbon)] text-[var(--color-blanco)] px-7 py-7 sm:px-10 sm:py-8 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          <div>
            <p className="font-display text-lg font-semibold text-[var(--color-blanco)]">
              Diagnóstico antes de ejecutar
            </p>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-blanco)]/75 mt-1.5 leading-relaxed">
              Identificamos en qué etapa exacta se pierden las consultas y propuestas antes de sumar más piezas.
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-[var(--color-blanco)]">
              Contenido con intención de venta
            </p>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-blanco)]/75 mt-1.5 leading-relaxed">
              Alineamos mensajes, posicionamiento y llamados a la acción para atraer prospectos listos para conversar.
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-[var(--color-blanco)]">
              Marketing unido a ventas
            </p>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-blanco)]/75 mt-1.5 leading-relaxed">
              Procesos claros de calificación y seguimiento para que el equipo no dependa del azar ni pierda cierres.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
