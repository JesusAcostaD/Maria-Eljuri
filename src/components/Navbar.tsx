import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CHANNELS, BRAND_IDENTITY } from '../data/editorialContent';

// Enlaces limpios de navegación orientados al flujo de conversión
const NAV_ITEMS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Diagnóstico', href: '#diagnostico' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Casos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-marfil)]/95 backdrop-blur-md border-b border-[var(--color-taupe)]/35">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Logotipo tipográfico oficial en Manrope */}
        <a
          href="#inicio"
          className="flex flex-col justify-center whitespace-nowrap shrink-0"
        >
          <span className="font-display text-base sm:text-lg font-bold tracking-[0.06em] text-[var(--color-carbon)] leading-none">
            {BRAND_IDENTITY.name}
          </span>
          <span className="font-display text-[8px] sm:text-[9px] font-medium tracking-[0.12em] text-[var(--color-bordo)] leading-tight mt-1">
            {BRAND_IDENTITY.subtitle}
          </span>
        </a>

        {/* Navegación de escritorio */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 font-display text-sm font-medium text-[var(--color-carbon)]/80"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[var(--color-bordo)] hover:text-[var(--color-bordo)] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA principal de cabecera */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BRAND_CHANNELS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-xs font-semibold tracking-wide hover:bg-[var(--color-bordo-hover)] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Agenda un diagnóstico
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-full border border-[var(--color-taupe)]/50 text-[var(--color-carbon)] hover:border-[var(--color-bordo)] hover:text-[var(--color-bordo)] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="lg:hidden bg-[var(--color-marfil)] border-t border-[var(--color-taupe)]/35 px-5 py-5 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 font-display text-base font-medium text-[var(--color-carbon)] hover:text-[var(--color-bordo)] transition-colors border-b border-[var(--color-taupe)]/20 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href={BRAND_CHANNELS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center px-5 py-3 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-sm font-semibold"
            >
              Agenda un diagnóstico
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
