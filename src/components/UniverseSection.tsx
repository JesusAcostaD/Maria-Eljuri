import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { UNIVERSE_GALLERY, UniverseItem } from '../data/editorialContent';

export function UniverseSection() {
  const [lightboxItem, setLightboxItem] = useState<UniverseItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="mi-universo"
      className="bg-[var(--color-marfil)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
              Mi universo
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.14]">
              Lifestyle, viajes, inspiración y detrás de escena
            </h2>
          </div>
          <p className="font-sans text-sm text-[var(--color-carbon)]/70 max-w-sm leading-relaxed">
            La curaduría personal que alimenta mis proyectos: escenas reales de trabajo y espacios preparados para futuras fotografías de viajes y backstage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {UNIVERSE_GALLERY.map((item) =>
            item.isPendingPhoto ? (
              <div
                key={item.id}
                className={`${item.layoutClass} min-h-[260px] rounded-3xl bg-[var(--color-beige)] border border-dashed border-[var(--color-taupe)] p-7 sm:p-8 flex flex-col justify-between`}
              >
                <div className="space-y-2">
                  <p className="font-display text-xs font-semibold text-[var(--color-bordo)]">
                    {item.label}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[var(--color-carbon)]">
                    {item.title}
                  </h3>
                </div>
                <p className="font-sans text-sm text-[var(--color-carbon)]/75 leading-relaxed max-w-md pt-6">
                  {item.caption}
                </p>
              </div>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`${item.layoutClass} group relative rounded-3xl overflow-hidden bg-[var(--color-beige)] border border-[var(--color-taupe)]/30 text-left min-h-[280px] sm:min-h-[320px] focus-visible:ring-2 focus-visible:ring-[var(--color-bordo)]`}
              >
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top rounded-3xl transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#252321]/85 via-[#252321]/25 to-transparent" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[var(--color-blanco)]/90 text-[var(--color-carbon)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-[var(--color-blanco)]">
                  <p className="font-display text-xs text-[var(--color-blanco)]/80 font-medium">
                    {item.label}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold mt-1">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[var(--color-blanco)]/85 mt-1 max-w-md">
                    {item.caption}
                  </p>
                </div>
              </button>
            )
          )}
        </div>
      </div>

      {/* Lightbox en Carbón con texto Blanco */}
      {lightboxItem && lightboxItem.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[var(--color-carbon)]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div className="max-w-4xl w-full space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between text-[var(--color-blanco)]">
              <div>
                <p className="font-display text-xs text-[var(--color-taupe)] font-medium">
                  {lightboxItem.label}
                </p>
                <h3 className="font-display text-2xl font-bold">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Cerrar imagen"
                className="p-2.5 rounded-full bg-[var(--color-blanco)]/10 text-[var(--color-blanco)] hover:bg-[var(--color-bordo)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-3xl overflow-hidden bg-[var(--color-carbon)] border border-[var(--color-taupe)]/30 max-h-[75vh]">
              <img
                src={lightboxItem.imageSrc}
                alt={lightboxItem.imageAlt ?? lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[75vh] object-contain mx-auto"
              />
            </div>
            <p className="font-sans text-sm text-[var(--color-blanco)]/85">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
