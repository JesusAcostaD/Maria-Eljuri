import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PROJECTS,
  ProjectCase,
  SOCIAL_PROOF_LOGOS,
  TESTIMONIALS,
} from '../data/editorialContent';

type FilterType = 'all' | 'diagnostico' | 'contenido' | 'seguimiento';

const FILTERS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'diagnostico', label: 'Diagnóstico & Embudo' },
  { id: 'contenido', label: 'Contenido de venta' },
  { id: 'seguimiento', label: 'Seguimiento & Dirección' },
];

// Sección de prueba social y casos reales con placeholders transparentes (sin inventar datos)
export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="proyectos"
      className="bg-[var(--color-blanco)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Bloque de Prueba Social: Logos y Testimonios con placeholders claros */}
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
                Prueba social y casos
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.14]">
                Respaldo preparado para testimonios y casos verificados
              </h2>
              <p className="font-sans text-base text-[var(--color-carbon)]/75 leading-relaxed">
                Cada espacio está diseñado para publicar únicamente clientes, métricas y testimonios reales verificados, sin cifras inventadas.
              </p>
            </div>
          </div>

          {/* Fila de espacios reservados para logos reales */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SOCIAL_PROOF_LOGOS.map((logoLabel) => (
              <div
                key={logoLabel}
                className="rounded-2xl bg-[var(--color-marfil)] border border-dashed border-[var(--color-taupe)] py-5 px-4 text-center font-display text-xs font-semibold text-[var(--color-bordo)]"
              >
                {logoLabel}
              </div>
            ))}
          </div>

          {/* Tarjetas de testimonios reales pendientes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[var(--color-beige)]/70 rounded-3xl p-7 sm:p-8 border border-[var(--color-taupe)]/40 flex flex-col justify-between gap-5"
              >
                <p className="font-sans text-sm sm:text-base text-[var(--color-carbon)]/85 leading-relaxed">
                  {item.quote}
                </p>
                <footer className="pt-4 border-t border-[var(--color-taupe)]/35 flex items-center justify-between gap-4 font-display text-xs">
                  <span className="font-semibold text-[var(--color-carbon)]">{item.author}</span>
                  <span className="text-[var(--color-bordo)] font-semibold">
                    {item.companyLogoLabel}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Casos filtrables */}
        <div className="space-y-8 pt-6 border-t border-[var(--color-taupe)]/30">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-carbon)]">
              Estructura de casos documentados
            </h3>

            {/* Controles interactivos de filtro */}
            <div
              role="group"
              aria-label="Filtrar casos por categoría"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[var(--color-marfil)] rounded-2xl border border-[var(--color-taupe)]/40 self-start lg:self-auto"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`px-3.5 py-2 rounded-xl font-display text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[var(--color-bordo)] text-[var(--color-blanco)]'
                        : 'text-[var(--color-carbon)]/75 hover:text-[var(--color-carbon)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {visibleProjects.map((project, index) => (
              <article
                key={project.id}
                className="bg-[var(--color-marfil)] rounded-3xl border border-[var(--color-taupe)]/40 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-5">
                  {project.imageSrc ? (
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--color-beige)]">
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt ?? project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top rounded-2xl"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] rounded-2xl bg-[var(--color-beige)] border border-dashed border-[var(--color-taupe)] flex flex-col items-center justify-center p-6 text-center">
                      <span className="font-display text-xs font-semibold text-[var(--color-bordo)]">
                        [CASO REAL]
                      </span>
                      <p className="font-display text-lg font-semibold text-[var(--color-carbon)] mt-1">
                        Portada del caso pendiente de carga
                      </p>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 font-display text-xs text-[var(--color-carbon)]/65">
                      <span className="tabular-nums font-bold text-[var(--color-bordo)]">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true" className="text-[var(--color-taupe)]">
                        ·
                      </span>
                      <span>{project.categoryLabel}</span>
                    </div>

                    <h4 className="font-display text-xl sm:text-2xl font-bold text-[var(--color-carbon)] leading-snug">
                      {project.title}
                    </h4>

                    <p className="font-sans text-xs font-medium text-[var(--color-carbon)]/65">
                      {project.subtitle}
                    </p>

                    <p className="font-sans text-sm text-[var(--color-carbon)]/80 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--color-taupe)]/30 space-y-3">
                  <div className="font-sans text-xs text-[var(--color-carbon)]/75 space-y-1">
                    <p>
                      <span className="font-semibold text-[var(--color-carbon)]">Rol:</span>{' '}
                      {project.role}
                    </p>
                    <p>
                      <span className="font-semibold text-[var(--color-carbon)]">Resultado:</span>{' '}
                      <span className="text-[var(--color-bordo)] font-medium">
                        {project.realResult}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="font-display text-xs font-semibold text-[var(--color-bordo)] hover:text-[var(--color-bordo-hover)] underline underline-offset-4 transition-colors whitespace-nowrap"
                    >
                      Ver ficha del caso
                    </button>

                    {project.externalUrl ? (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-display text-xs font-semibold text-[var(--color-carbon)] hover:text-[var(--color-bordo)] whitespace-nowrap"
                      >
                        {project.externalLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-sans text-[11px] text-[var(--color-carbon)]/55 truncate">
                        {project.externalLabel}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de ficha del caso */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[var(--color-carbon)]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[var(--color-marfil)] rounded-3xl max-w-2xl w-full p-6 sm:p-9 border border-[var(--color-taupe)]/40 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-taupe)]/35 pb-4">
              <div>
                <p className="font-display text-xs text-[var(--color-bordo)] font-semibold uppercase tracking-wider">
                  {selectedProject.categoryLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-carbon)] mt-1"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar ficha"
                className="p-2 rounded-full border border-[var(--color-taupe)]/50 text-[var(--color-carbon)] hover:border-[var(--color-bordo)] hover:text-[var(--color-bordo)] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedProject.imageSrc && (
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[var(--color-beige)]">
                <img
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt ?? selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top rounded-2xl"
                />
              </div>
            )}

            <div className="font-sans space-y-4 text-sm text-[var(--color-carbon)]/80 leading-relaxed">
              <p>{selectedProject.summary}</p>
              <div className="bg-[var(--color-blanco)] rounded-2xl p-5 space-y-2 border border-[var(--color-taupe)]/35">
                <p>
                  <strong className="text-[var(--color-carbon)]">Rol desempeñado:</strong>{' '}
                  {selectedProject.role}
                </p>
                <p>
                  <strong className="text-[var(--color-carbon)]">Resultados verificados:</strong>{' '}
                  {selectedProject.realResult}
                </p>
                <p>
                  <strong className="text-[var(--color-carbon)]">Enlace del caso:</strong>{' '}
                  {selectedProject.externalLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
