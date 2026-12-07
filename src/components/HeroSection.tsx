import { ArrowUpRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="inicio" className="bg-[#FAF7F2] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Columna editorial izquierda */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-7 py-2 lg:py-8">
            <p className="text-xs sm:text-sm tracking-wide text-[#5C1A28] font-medium">
              Estrategia · Creatividad · Negocios digitales
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] leading-[1.06] tracking-tight text-[#1A1215] font-semibold max-w-2xl">
              Transformo ideas en proyectos con{' '}
              <span className="italic font-medium text-[#5C1A28]">identidad, criterio</span> y dirección digital.
            </h1>

            <p className="text-base sm:text-lg text-[#1C1917]/80 leading-relaxed max-w-xl">
              Soy María Eljuri. Conecto intuición creativa, visión de negocio y ejecución digital para construir marcas personales, ecosistemas digitales y colaboraciones reales con propósito.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#5C1A28] text-[#FAF7F2] text-sm font-medium hover:bg-[#47121E] transition-colors duration-200 whitespace-nowrap"
              >
                Conversar sobre una idea
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#que-hago"
                className="inline-flex items-center justify-center py-2 text-sm font-medium text-[#1C1917] border-b border-[#1C1917]/30 hover:border-[#5C1A28] hover:text-[#5C1A28] transition-colors duration-200 whitespace-nowrap"
              >
                Explorar qué hago
              </a>
            </div>
          </div>

          {/* Columna retrato derecha */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[400px] sm:min-h-[480px] lg:min-h-[540px] rounded-3xl overflow-hidden bg-[#F4EFE8]">
              <img
                src="/assets/aistudio/mariamarketing2.png"
                alt="Retrato editorial de María Eljuri"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top rounded-3xl"
              />
            </div>
          </div>
        </div>

        {/* Banda editorial inferior con anclas reales (sin métricas inventadas) */}
        <div className="mt-14 pt-7 border-t border-[#1C1917]/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#1C1917]/75">
          <div className="flex items-baseline justify-between md:block gap-4">
            <p className="font-editorial text-xl font-semibold text-[#1A1215]">Estrategia y mirada comercial</p>
            <p className="text-xs text-[#1C1917]/65 mt-1">Ideas pensadas para conectar y sostenerse en el mercado.</p>
          </div>
          <div className="flex items-baseline justify-between md:block gap-4">
            <p className="font-editorial text-xl font-semibold text-[#1A1215]">Fundadora de Innova.ar</p>
            <p className="text-xs text-[#1C1917]/65 mt-1">Mi proyecto insignia de estrategia digital, contenido y crecimiento.</p>
          </div>
          <div className="flex items-baseline justify-between md:block gap-4">
            <p className="font-editorial text-xl font-semibold text-[#1A1215]">Marcas, creadores y lifestyle</p>
            <p className="text-xs text-[#1C1917]/65 mt-1">Alianzas auténticas y una curaduría personal detrás de cada proyecto.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
