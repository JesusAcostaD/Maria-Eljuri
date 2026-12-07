import { ArrowUpRight } from 'lucide-react';
import { PILLARS } from '../data/editorialContent';

export function PillarsSection() {
  return (
    <section
      id="que-hago"
      className="bg-[var(--color-blanco)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-14">
          <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
            Qué hago
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.14]">
            Cuatro pilares desde donde diseño, dirijo y construyo
          </h2>
          <p className="font-sans text-base text-[var(--color-carbon)]/75 leading-relaxed">
            Más allá de acciones aisladas, mi práctica integra estrategia comercial, soluciones digitales, vínculos con creadores y una mirada contemporánea del mundo empresarial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="bg-[var(--color-marfil)] rounded-3xl p-8 sm:p-10 border border-[var(--color-taupe)]/40 flex flex-col justify-between gap-8 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-taupe)]/35 pb-4">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-bordo)] tabular-nums">
                    {pillar.number}
                  </span>
                  <span className="font-display text-xs font-medium text-[var(--color-carbon)]/65 text-right">
                    {pillar.kicker}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-carbon)]">
                  {pillar.title}
                </h3>

                <p className="font-sans text-sm sm:text-base text-[var(--color-carbon)]/80 leading-[1.7]">
                  {pillar.summary}
                </p>

                <ul className="font-sans pt-2 space-y-2 text-sm text-[var(--color-carbon)]/75">
                  {pillar.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[var(--color-taupe)] font-semibold mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={pillar.number === '04.' ? '#mi-universo' : '#contacto'}
                  className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[var(--color-bordo)] hover:text-[var(--color-bordo-hover)] transition-colors"
                >
                  {pillar.number === '04.' ? 'Ver mi universo' : 'Conversar sobre este pilar'}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
