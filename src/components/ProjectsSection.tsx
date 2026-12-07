import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, ProjectCase } from '../data/editorialContent';

type FilterType = 'all' | 'negocios' | 'estrategia' | 'influencers';

const FILTERS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'negocios', label: 'Negocios digitales' },
  { id: 'estrategia', label: 'Estrategia y creatividad' },
  { id: 'influencers', label: 'Influencers y marcas' },
];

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
    <section id="proyectos" className="bg-[#F4EFE8] py-20 lg:py-28 border-t border-[#1C1917]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm tracking-wide text-[#5C1A28] font-medium">
              Proyectos y experiencia
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#1A1215] font-semibold leading-[1.12]">
              Casos reales, alianzas e iniciativas digitales
            </h2>
            <p className="text-base text-[#1C1917]/75 leading-relaxed">
              Esta sección reúne proyectos propios y colaboraciones documentadas con resultados verificados. Los espacios señalados con [A COMPLETAR] quedan listos para sumar tus próximos casos reales, enlaces y métricas.
            </p>
          </div>

          {/* Controles interactivos de filtro */}
          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FAF7F2] rounded-2xl border border-[#1C1917]/10 self-start lg:self-auto"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#5C1A28] text-[#FAF7F2]'
                      : 'text-[#1C1917]/75 hover:text-[#1C1917]'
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
              className="bg-[#FAF7F2] rounded-3xl border border-[#1C1917]/10 p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                {project.imageSrc ? (
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F4EFE8]">
                    <img
                      src={project.imageSrc}
                      alt={project.imageAlt ?? project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top rounded-2xl"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] rounded-2xl bg-[#F4EFE8] border border-dashed border-[#5C1A28]/30 flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-xs font-medium text-[#5C1A28]">
                      [A COMPLETAR]
                    </span>
                    <p className="font-editorial text-xl text-[#1A1215] mt-1">
                      Fotografía o portada del caso real
                    </p>
                  </div>
                )}

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#1C1917]/60">
                    <span className="tabular-nums font-medium text-[#5C1A28]">
                      0{index + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold text-[#1A1215] leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs font-medium text-[#1C1917]/65">
                    {project.subtitle}
                  </p>

                  <p className="text-sm text-[#1C1917]/80 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1C1917]/10 space-y-3">
                <div className="text-xs text-[#1C1917]/75 space-y-1">
                  <p>
                    <span className="font-medium text-[#1A1215]">Rol:</span> {project.role}
                  </p>
                  <p>
                    <span className="font-medium text-[#1A1215]">Resultado:</span>{' '}
                    <span className={project.realResult.includes('[A COMPLETAR') ? 'text-[#5C1A28]' : ''}>
                      {project.realResult}
                    </span>
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-medium text-[#5C1A28] hover:text-[#47121E] underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    Ver ficha editorial
                  </button>

                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1C1917] hover:text-[#5C1A28] whitespace-nowrap"
                    >
                      {project.externalLabel}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-[#1C1917]/55 truncate">
                      {project.externalLabel}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal de ficha editorial del proyecto */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#1A1215]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#FAF7F2] rounded-3xl max-w-2xl w-full p-6 sm:p-9 border border-[#1C1917]/10 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1C1917]/10 pb-4">
              <div>
                <p className="text-xs text-[#5C1A28] font-medium">{selectedProject.categoryLabel}</p>
                <h3
                  id="project-modal-title"
                  className="font-editorial text-3xl font-semibold text-[#1A1215] mt-1"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar ficha"
                className="p-2 rounded-full border border-[#1C1917]/15 text-[#1C1917] hover:border-[#5C1A28] hover:text-[#5C1A28] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedProject.imageSrc && (
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#F4EFE8]">
                <img
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt ?? selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top rounded-2xl"
                />
              </div>
            )}

            <div className="space-y-4 text-sm text-[#1C1917]/80 leading-relaxed">
              <p>{selectedProject.summary}</p>
              <div className="bg-[#F4EFE8] rounded-2xl p-5 space-y-2 border border-[#1C1917]/10">
                <p>
                  <strong className="text-[#1A1215]">Rol desempeñado:</strong> {selectedProject.role}
                </p>
                <p>
                  <strong className="text-[#1A1215]">Resultados verificados:</strong>{' '}
                  {selectedProject.realResult}
                </p>
                <p>
                  <strong className="text-[#1A1215]">Enlace del proyecto:</strong>{' '}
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
