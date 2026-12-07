import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Qué hago', href: '#que-hago' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Mi universo', href: '#mi-universo' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#1C1917]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Zona 1: Marca principal única */}
        <a
          href="#inicio"
          className="font-editorial text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#1A1215] whitespace-nowrap shrink-0"
        >
          María Eljuri
        </a>

        {/* Zona 2: Navegación editorial limpia */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#1C1917]/80"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#5C1A28] hover:text-[#5C1A28] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción primaria única */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contacto"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#5C1A28] text-[#FAF7F2] text-xs font-medium tracking-wide hover:bg-[#47121E] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Contacto directo
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-full border border-[#1C1917]/15 text-[#1C1917] hover:border-[#5C1A28] hover:text-[#5C1A28] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-t border-[#1C1917]/10 px-5 py-5 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-medium text-[#1C1917] hover:text-[#5C1A28] transition-colors border-b border-[#1C1917]/5 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center px-5 py-3 rounded-full bg-[#5C1A28] text-[#FAF7F2] text-sm font-medium"
            >
              Contacto directo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
