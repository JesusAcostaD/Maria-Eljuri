export function AboutSection() {
  return (
    <section id="sobre-mi" className="bg-[#F4EFE8] py-20 lg:py-28 border-t border-[#1C1917]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Retrato cotidiano en estudio */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-[#FAF7F2]">
              <img
                src="/assets/aistudio/mariacontenido.jpeg"
                alt="María Eljuri trabajando en sus proyectos digitales"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top rounded-3xl"
              />
            </div>
          </div>

          {/* Presentación cercana en primera persona */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs sm:text-sm tracking-wide text-[#5C1A28] font-medium">
              Sobre mí
            </p>

            <h2 className="font-editorial text-3xl sm:text-5xl text-[#1A1215] font-semibold leading-[1.12] max-w-2xl">
              Soy María. Leo oportunidades donde otros solo ven ruido digital.
            </h2>

            <div className="space-y-4 text-base text-[#1C1917]/80 leading-[1.75] max-w-2xl">
              <p>
                Durante años combiné creatividad, estrategia digital y ejecución comercial trabajando con negocios de distintas industrias. En ese camino entendí algo clave: una buena estética sin criterio comercial se diluye rápido, y una estrategia rígida sin sensibilidad editorial nunca termina de conectar.
              </p>
              <p>
                Por eso mi trabajo vive exactamente en ese cruce. Detecto qué hace única a una idea o a una persona, le doy estructura digital y construyo proyectos que se sienten propios, elegantes y rentables. Desde ahí fundé{' '}
                <a
                  href="#proyectos"
                  className="text-[#5C1A28] font-medium underline underline-offset-4 decoration-[#5C1A28]/40 hover:decoration-[#5C1A28]"
                >
                  Innova.ar
                </a>
                , mi estudio de estrategia y contenido, y hoy impulso además alianzas con creadores y proyectos personales.
              </p>
            </div>

            <div className="pt-4 border-t border-[#1C1917]/10 grid sm:grid-cols-2 gap-6 max-w-2xl">
              <div>
                <p className="text-xs font-medium text-[#5C1A28]">Cómo miro un proyecto</p>
                <p className="text-sm text-[#1C1917]/75 mt-1.5 leading-relaxed">
                  Primero la verdad de la marca y su oportunidad de negocio; después la estética, el relato y los canales.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#5C1A28]">Nota personal · [A COMPLETAR]</p>
                <p className="text-sm text-[#1C1917]/75 mt-1.5 leading-relaxed">
                  [A COMPLETAR — Breve historia personal, ciudad de origen o hito que María quiera destacar aquí.]
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
