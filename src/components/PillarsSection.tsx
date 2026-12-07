import { ArrowUpRight } from 'lucide-react';
import { BRAND_CHANNELS, RESULT_SERVICES } from '../data/editorialContent';

// Sección de 4 servicios orientados a resultado: cada tarjeta responde problema resuelto y resultado buscado
export function PillarsSection() {
  return (
    <section
      id="servicios"
      className="bg-[var(--color-blanco)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
              Servicios orientados a resultado
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.14]">
              Soluciones diseñadas para destrabar ventas y ordenar tu embudo
            </h2>
            <p className="font-sans text-base text-[var(--color-carbon)]/75 leading-relaxed">
              Cada servicio ataca un cuello de botella concreto entre tu captación de marketing y el cierre de tu equipo comercial.
            </p>
          </div>

          <a
            href={BRAND_CHANNELS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[var(--color-bordo)] hover:text-[var(--color-bordo-hover)] underline underline-offset-4 transition-colors self-start lg:self-auto whitespace-nowrap"
          >
            Hablemos de tu embudo
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {RESULT_SERVICES.map((service) => (
            <article
              key={service.number}
              className="bg-[var(--color-marfil)] rounded-3xl p-8 sm:p-10 border border-[var(--color-taupe)]/40 flex flex-col justify-between gap-7 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="space-y-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-taupe)]/35 pb-4">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-bordo)] tabular-nums">
                    {service.number}
                  </span>
                  <span className="font-display text-xs font-medium text-[var(--color-carbon)]/65 text-right">
                    Consultoría aplicada
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-carbon)] leading-snug">
                  {service.title}
                </h3>

                <div className="space-y-4 pt-1">
                  <div className="bg-[var(--color-blanco)] rounded-2xl p-5 border border-[var(--color-taupe)]/30 space-y-1.5">
                    <p className="font-display text-xs font-semibold uppercase tracking-wider text-[var(--color-bordo)]">
                      Qué problema resuelve
                    </p>
                    <p className="font-sans text-sm text-[var(--color-carbon)]/80 leading-relaxed">
                      {service.problemSolved}
                    </p>
                  </div>

                  <div className="bg-[var(--color-beige)]/65 rounded-2xl p-5 border border-[var(--color-taupe)]/30 space-y-1.5">
                    <p className="font-display text-xs font-semibold uppercase tracking-wider text-[var(--color-carbon)]">
                      Qué resultado busca
                    </p>
                    <p className="font-sans text-sm text-[var(--color-carbon)]/80 leading-relaxed">
                      {service.targetOutcome}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={`${BRAND_CHANNELS.whatsappBase}?text=${encodeURIComponent(
                    `Hola María, me interesa conversar sobre: ${service.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[var(--color-bordo)] hover:text-[var(--color-bordo-hover)] transition-colors"
                >
                  {service.ctaLabel}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
