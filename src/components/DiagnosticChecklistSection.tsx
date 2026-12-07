import { useState } from 'react';
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import { BRAND_CHANNELS, DIAGNOSTIC_SIGNALS } from '../data/editorialContent';

// Sección interactiva de autodiagnóstico de 8 señales con contador y CTA dinámico hacia WhatsApp
export function DiagnosticChecklistSection() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleSignal = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetSignals = () => setSelectedIds([]);

  const selectedCount = selectedIds.length;
  const needsDiagnosis = selectedCount >= 3;

  // Construye mensaje dinámico con las señales marcadas para abrir directamente en WhatsApp
  const selectedTexts = DIAGNOSTIC_SIGNALS.filter((s) =>
    selectedIds.includes(s.id)
  ).map((s) => `- ${s.text}`);

  const dynamicWhatsappText =
    selectedCount > 0
      ? `Hola María, revisé tu web y marqué ${selectedCount} de 8 señales en el diagnóstico:\n${selectedTexts.join(
          '\n'
        )}\nQuiero revisar mi caso.`
      : 'Hola María, quiero revisar mi caso y agendar un diagnóstico de mi embudo comercial.';

  const dynamicWhatsappHref = `${BRAND_CHANNELS.whatsappBase}?text=${encodeURIComponent(
    dynamicWhatsappText
  )}`;

  return (
    <section
      id="diagnostico"
      className="bg-[var(--color-blanco)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna izquierda: título, explicación y resumen dinámico */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
              Autodiagnóstico comercial
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.12]">
              ¿Te está pasando algo de esto?
            </h2>

            <p className="font-sans text-base text-[var(--color-carbon)]/80 leading-relaxed">
              Marca las situaciones que hoy ocurren en tu negocio o equipo comercial. En menos de un minuto verás si el freno está en el contenido o en la falta de sistema.
            </p>

            {/* Panel de estado dinámico accesible */}
            <div
              aria-live="polite"
              className="rounded-3xl bg-[var(--color-marfil)] border border-[var(--color-taupe)]/40 p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-lg sm:text-xl font-bold text-[var(--color-carbon)] tabular-nums">
                  Marcaste {selectedCount} de 8 señales
                </p>

                {selectedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetSignals}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[var(--color-carbon)]/70 hover:text-[var(--color-bordo)] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Limpiar
                  </button>
                )}
              </div>

              {/* Barra visual de progreso proporcional */}
              <div
                className="w-full h-2 rounded-full bg-[var(--color-beige)] overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-[var(--color-bordo)] transition-all duration-300"
                  style={{ width: `${(selectedCount / 8) * 100}%` }}
                />
              </div>

              {needsDiagnosis ? (
                <div className="rounded-2xl bg-[var(--color-carbon)] text-[var(--color-blanco)] p-5 space-y-2 animate-subtle-in">
                  <p className="font-display text-xs font-semibold tracking-wider uppercase text-[var(--color-taupe)]">
                    Resultado preliminar
                  </p>
                  <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                    Tu embudo no necesita más contenido: necesita un diagnóstico.
                  </p>
                </div>
              ) : (
                <p className="font-sans text-sm text-[var(--color-carbon)]/75 leading-relaxed">
                  {selectedCount === 0
                    ? 'Selecciona al menos una señal en el listado para evaluar tu embudo.'
                    : 'Sigue marcando si reconoces otras señales. Con 3 o más señales, el cuello de botella suele ser estructural.'}
                </p>
              )}

              <div className="pt-1 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={dynamicWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-sm font-semibold hover:bg-[var(--color-bordo-hover)] transition-colors whitespace-nowrap"
                >
                  Quiero revisar mi caso
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#contacto"
                  className="inline-flex items-center justify-center py-2 font-display text-xs font-semibold text-[var(--color-carbon)]/80 hover:text-[var(--color-bordo)] underline underline-offset-4 transition-colors"
                >
                  O prefiero completar el formulario de contacto
                </a>
              </div>
            </div>
          </div>

          {/* Columna derecha: checklist interactivo de 8 ítems */}
          <div className="lg:col-span-7">
            <fieldset className="space-y-3">
              <legend className="sr-only">
                Señales de freno en embudo y proceso comercial
              </legend>

              {DIAGNOSTIC_SIGNALS.map((signal) => {
                const isChecked = selectedIds.includes(signal.id);
                return (
                  <label
                    key={signal.id}
                    htmlFor={`signal-${signal.id}`}
                    className={`flex items-start gap-4 p-5 sm:p-6 rounded-2xl border cursor-pointer transition-colors duration-200 focus-within:ring-2 focus-within:ring-[var(--color-bordo)] ${
                      isChecked
                        ? 'bg-[var(--color-beige)] border-[var(--color-bordo)]'
                        : 'bg-[var(--color-marfil)] border-[var(--color-taupe)]/40 hover:border-[var(--color-taupe)]'
                    }`}
                  >
                    <input
                      id={`signal-${signal.id}`}
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleSignal(signal.id)}
                      className="sr-only"
                    />

                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? 'bg-[var(--color-bordo)] border-[var(--color-bordo)] text-[var(--color-blanco)]'
                          : 'bg-[var(--color-blanco)] border-[var(--color-taupe)] text-transparent'
                      }`}
                    >
                      <Check className="w-4 h-4" strokeWidth={2.5} />
                    </span>

                    <div className="flex-1 flex items-baseline gap-3">
                      <span className="font-display text-xs font-bold text-[var(--color-bordo)] tabular-nums shrink-0">
                        0{signal.id}.
                      </span>
                      <span className="font-sans text-sm sm:text-base font-medium text-[var(--color-carbon)] leading-snug">
                        {signal.text}
                      </span>
                    </div>
                  </label>
                );
              })}
            </fieldset>
          </div>
        </div>
      </div>
    </section>
  );
}
