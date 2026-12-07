export function AboutSection() {
  return (
    <section
      id="sobre-mi"
      className="bg-[var(--color-beige)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Retrato profesional en estudio */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-[var(--color-blanco)] border border-[var(--color-taupe)]/35">
              <img
                src="/assets/aistudio/mariacontenido.jpeg"
                alt="María Eljuri trabajando en consultoría estratégica y soluciones digitales"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top rounded-3xl"
              />
            </div>
          </div>

          {/* Presentación en primera persona */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
              Sobre mí
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.14] max-w-2xl">
              Soy María. Leo oportunidades donde otros solo ven ruido digital.
            </h2>

            <div className="font-sans space-y-4 text-base text-[var(--color-carbon)]/80 leading-[1.75] max-w-2xl">
              <p>
                Durante años he unido estrategia empresarial, creatividad y soluciones digitales acompañando marcas y proyectos de distintas industrias. En ese recorrido confirmé que una estética cuidada sin dirección comercial pierde fuerza, y que una estrategia técnica sin sensibilidad de marca no logra conectar.
              </p>
              <p>
                Por eso mi trabajo se enfoca en ese punto de equilibrio: detectar qué vuelve único a un negocio o a una idea, darle arquitectura digital y construir{' '}
                <a
                  href="#proyectos"
                  className="text-[var(--color-bordo)] font-semibold underline underline-offset-4 decoration-[var(--color-taupe)] hover:decoration-[var(--color-bordo)] transition-colors"
                >
                  proyectos y alianzas
                </a>{' '}
                con estructura clara, identidad sólida y proyección comercial.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--color-taupe)]/40 grid sm:grid-cols-2 gap-6 max-w-2xl">
              <div className="bg-[var(--color-blanco)] rounded-2xl p-5 border border-[var(--color-taupe)]/30">
                <p className="font-display text-xs font-semibold text-[var(--color-bordo)] uppercase tracking-wider">
                  Criterio de trabajo
                </p>
                <p className="font-sans text-sm text-[var(--color-carbon)]/80 mt-2 leading-relaxed">
                  Primero la verdad del negocio y su oportunidad comercial; después el diseño del ecosistema, el mensaje y la ejecución.
                </p>
              </div>
              <div className="bg-[var(--color-blanco)] rounded-2xl p-5 border border-[var(--color-taupe)]/30">
                <p className="font-display text-xs font-semibold text-[var(--color-bordo)] uppercase tracking-wider">
                  Nota personal · [A COMPLETAR]
                </p>
                <p className="font-sans text-sm text-[var(--color-carbon)]/80 mt-2 leading-relaxed">
                  [A COMPLETAR — Breve trayectoria personal, formación o hito que María quiera destacar aquí.]
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
