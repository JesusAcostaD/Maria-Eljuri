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
    <section id="mi-universo" className="bg-[#FAF7F2] py-20 lg:py-28 border-t border-[#1C1917]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm tracking-wide text-[#5C1A28] font-medium">
              Mi universo
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#1A1215] font-semibold leading-[1.12]">
              Lifestyle, viajes, inspiración y detrás de escena
            </h2>
          </div>
          <p className="text-sm text-[#1C1917]/70 max-w-sm leading-relaxed">
            La curaduría personal que alimenta mis ideas: momentos cotidianos de estudio y espacios reservados para futuras postales reales de viaje y backstage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {UNIVERSE_GALLERY.map((item) =>
            item.isPendingPhoto ? (
              <div
                key={item.id}
                className={`${item.layoutClass} min-h-[260px] rounded-3xl bg-[#F4EFE8] border border-dashed border-[#5C1A28]/35 p-7 sm:p-8 flex flex-col justify-between`}
              >
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#5C1A28]">{item.label}</p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#1A1215]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-[#1C1917]/70 leading-relaxed max-w-md pt-6">
                  {item.caption}
                </p>
              </div>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`${item.layoutClass} group relative rounded-3xl overflow-hidden bg-[#F4EFE8] text-left min-h-[280px] sm:min-h-[320px] focus-visible:ring-2 focus-visible:ring-[#5C1A28]`}
              >
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top rounded-3xl transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1215]/85 via-[#1A1215]/25 to-transparent" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF7F2]/90 text-[#1A1215] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-[#FAF7F2]">
                  <p className="text-xs text-[#FAF7F2]/80">{item.label}</p>
                  <h3 className="font-editorial text-2xl font-semibold mt-1">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#FAF7F2]/80 mt-1 max-w-md">
                    {item.caption}
                  </p>
                </div>
              </button>
            )
          )}
        </div>
      </div>

      {/* Lightbox fullscreen editorial */}
      {lightboxItem && lightboxItem.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#1A1215]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[#FAF7F2]">
              <div>
                <p className="text-xs text-[#FAF7F2]/70">{lightboxItem.label}</p>
                <h3 className="font-editorial text-2xl font-semibold">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Cerrar imagen"
                className="p-2.5 rounded-full bg-[#FAF7F2]/10 text-[#FAF7F2] hover:bg-[#5C1A28] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-3xl overflow-hidden bg-[#1C1917] max-h-[75vh]">
              <img
                src={lightboxItem.imageSrc}
                alt={lightboxItem.imageAlt ?? lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[75vh] object-contain mx-auto"
              />
            </div>
            <p className="text-sm text-[#FAF7F2]/80">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
