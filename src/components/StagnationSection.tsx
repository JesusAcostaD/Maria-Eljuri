import { ArrowUpRight } from 'lucide-react';
import {
  BRAND_CHANNELS,
  STAGNATION_MICROCOPY,
  STAGNATION_STAGES,
} from '../data/editorialContent';

// Sección de diagnóstico conceptual: explica por qué el problema es falta de sistema y no de esfuerzo
export function StagnationSection() {
  return (
    <section
      id="oportunidades"
      className="bg-[var(--color-beige)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
              El verdadero cuello de botella
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.12]">
              Oportunidades y propuestas estancadas
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="font-sans text-base text-[var(--color-carbon)]/80 leading-relaxed">
              Cuando un equipo publica, responde mensajes y cotiza sin que la facturación acompañe, rara vez falta esfuerzo. Lo que falta es un sistema conectado que sostenga todo el recorrido comercial.
            </p>
            <a
              href={BRAND_CHANNELS.whatsappAuditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[var(--color-bordo)] hover:text-[var(--color-bordo-hover)] transition-colors"
            >
              Solicita una auditoría
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Los 4 eslabones del sistema: atracción, calificación, seguimiento y cierre */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGNATION_STAGES.map((stage) => (
            <article
              key={stage.number}
              className="bg-[var(--color-blanco)] rounded-3xl p-7 border border-[var(--color-taupe)]/35 space-y-3"
            >
              <span className="font-display text-2xl font-bold text-[var(--color-bordo)] tabular-nums block">
                {stage.number}
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--color-carbon)]">
                {stage.title}
              </h3>
              <p className="font-sans text-sm text-[var(--color-carbon)]/80 leading-relaxed">
                {stage.description}
              </p>
            </article>
          ))}
        </div>

        {/* Microcopy estratégico requerido en banda Carbón */}
        <div className="rounded-3xl bg-[var(--color-carbon)] text-[var(--color-blanco)] p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STAGNATION_MICROCOPY.map((quote) => (
            <p
              key={quote}
              className="font-display text-base sm:text-lg font-semibold text-[var(--color-blanco)] leading-snug"
            >
              {quote}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
