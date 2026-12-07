import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRAND_CHANNELS, WORK_PROCESS } from '../data/editorialContent';

// Sección del proceso de trabajo en 4 etapas secuenciales
export function ProcessSection() {
  return (
    <section
      id="proceso"
      className="bg-[var(--color-marfil)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
              Cómo trabajamos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.12]">
              Proceso de trabajo en cuatro etapas
            </h2>
            <p className="font-sans text-base text-[var(--color-carbon)]/80 leading-relaxed">
              Primero diagnosticamos, luego proponemos. Cada etapa tiene entregables concretos para ordenar marketing y ventas sin improvisación.
            </p>
          </div>

          <a
            href={BRAND_CHANNELS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-sm font-semibold hover:bg-[var(--color-bordo-hover)] transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            Hablemos de tu embudo
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORK_PROCESS.map((step, index) => (
            <li
              key={step.number}
              className="bg-[var(--color-blanco)] rounded-3xl p-7 border border-[var(--color-taupe)]/40 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--color-taupe)]/30 pb-3">
                  <span className="font-display text-2xl font-bold text-[var(--color-bordo)] tabular-nums">
                    {step.number}
                  </span>
                  {index < WORK_PROCESS.length - 1 && (
                    <ArrowRight
                      className="w-4 h-4 text-[var(--color-taupe)] hidden lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--color-carbon)]">
                  {step.title}
                </h3>

                <p className="font-sans text-sm text-[var(--color-carbon)]/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
