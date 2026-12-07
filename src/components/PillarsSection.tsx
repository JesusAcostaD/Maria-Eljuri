import { ArrowUpRight } from 'lucide-react';
import { PILLARS } from '../data/editorialContent';

export function PillarsSection() {
  return (
    <section id="que-hago" className="bg-[#FAF7F2] py-20 lg:py-28 border-t border-[#1C1917]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-14">
          <p className="text-xs sm:text-sm tracking-wide text-[#5C1A28] font-medium">
            Qué hago
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#1A1215] font-semibold leading-[1.12]">
            Cuatro pilares desde donde diseño, dirijo y construyo
          </h2>
          <p className="text-base text-[#1C1917]/75 leading-relaxed">
            Más allá de un servicio aislado, mi trabajo une estrategia, negocios propios, vínculos con creadores y una estética personal coherente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="bg-[#F4EFE8] rounded-3xl p-8 sm:p-10 border border-[#1C1917]/10 flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#1C1917]/10 pb-4">
                  <span className="font-editorial text-3xl sm:text-4xl font-semibold text-[#5C1A28] tabular-nums">
                    {pillar.number}
                  </span>
                  <span className="text-xs text-[#1C1917]/60 text-right">
                    {pillar.kicker}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A1215]">
                  {pillar.title}
                </h3>

                <p className="text-sm sm:text-base text-[#1C1917]/80 leading-[1.7]">
                  {pillar.summary}
                </p>

                <ul className="pt-2 space-y-2 text-sm text-[#1C1917]/75">
                  {pillar.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-[#5C1A28] mt-0.5" aria-hidden="true">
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
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5C1A28] hover:text-[#47121E] transition-colors"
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
