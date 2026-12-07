import { ArrowUpRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="bg-[var(--color-marfil)] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch animate-subtle-in">
          {/* Columna izquierda */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-7 py-2 lg:py-8">
            <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
              Consultoría estratégica · Creatividad · Soluciones digitales
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] leading-[1.1] tracking-tight text-[var(--color-carbon)] font-bold max-w-2xl">
              Transformo ideas en proyectos con{' '}
              <span className="text-[var(--color-bordo)] font-bold">
                identidad, estrategia y visión digital.
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-[var(--color-carbon)]/80 leading-relaxed max-w-xl">
              Soy María Eljuri. Conecto criterio empresarial, estrategia de marca y soluciones digitales para impulsar negocios, alianzas y proyectos con estructura real y diferenciación comercial.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-sm font-semibold hover:bg-[var(--color-bordo-hover)] transition-colors duration-200 whitespace-nowrap"
              >
                Conversar sobre un proyecto
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#que-hago"
                className="inline-flex items-center justify-center py-2 font-display text-sm font-semibold text-[var(--color-carbon)] border-b border-[var(--color-taupe)] hover:border-[var(--color-bordo)] hover:text-[var(--color-bordo)] transition-colors duration-200 whitespace-nowrap"
              >
                Explorar qué hago
              </a>
            </div>
          </div>

          {/* Columna retrato derecha */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[400px] sm:min-h-[480px] lg:min-h-[540px] rounded-3xl overflow-hidden bg-[var(--color-beige)] border border-[var(--color-taupe)]/35">
              <img
                src="/assets/aistudio/mariamarketing2.png"
                alt="Retrato profesional de María Eljuri"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top rounded-3xl"
              />
            </div>
          </div>
        </div>

        {/* Banda inferior en Carbón con textos blancos */}
        <div className="mt-14 rounded-3xl bg-[var(--color-carbon)] text-[var(--color-blanco)] px-7 py-7 sm:px-10 sm:py-8 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          <div>
            <p className="font-display text-lg font-semibold text-[var(--color-blanco)]">
              Estrategia con criterio comercial
            </p>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-blanco)]/75 mt-1.5 leading-relaxed">
              Proyectos diseñados para posicionarse con claridad y sostener resultados en el mercado.
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-[var(--color-blanco)]">
              Soluciones digitales integrales
            </p>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-blanco)]/75 mt-1.5 leading-relaxed">
              Ecosistemas digitales, tecnología aplicada y presencia online con foco en negocio.
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-[var(--color-blanco)]">
              Alianzas entre marcas y creadores
            </p>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-blanco)]/75 mt-1.5 leading-relaxed">
              Colaboraciones estratégicas y dirección creativa con autenticidad y objetivos claros.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
