import { FormEvent, useState } from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_CHANNELS, BRAND_IDENTITY } from '../data/editorialContent';

export function ContactFooter() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Consultoría estratégica');
  const [message, setMessage] = useState('');
  const [openedNotice, setOpenedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const composed = `Hola María, soy ${name.trim()}. Te escribo por: ${topic}. ${message.trim()}`;
    const targetUrl = `https://wa.me/5491125953981?text=${encodeURIComponent(composed)}`;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    setOpenedNotice(true);
  };

  return (
    <>
      <section
        id="contacto"
        className="bg-[var(--color-blanco)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Canales directos */}
            <div className="lg:col-span-6 space-y-6">
              <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
                Contacto
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.12]">
                Conversemos sobre tu proyecto o próxima colaboración
              </h2>
              <p className="font-sans text-base text-[var(--color-carbon)]/80 leading-relaxed max-w-lg">
                Si buscas consultoría estratégica, soluciones digitales para tu negocio o desarrollar alianzas entre marcas y creadores, podemos conversar directamente por aquí.
              </p>

              <div className="pt-4 border-t border-[var(--color-taupe)]/35 space-y-4 font-sans text-sm">
                <a
                  href={BRAND_CHANNELS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-2 text-[var(--color-carbon)] hover:text-[var(--color-bordo)] transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[var(--color-bordo)] shrink-0" />
                    <span>
                      <strong className="font-semibold">WhatsApp directo:</strong>{' '}
                      {BRAND_CHANNELS.whatsappDisplay}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-bordo)] opacity-75 group-hover:opacity-100" />
                </a>

                <div className="flex items-center gap-3 py-2 text-[var(--color-carbon)]/80">
                  <Instagram className="w-4 h-4 text-[var(--color-bordo)] shrink-0" />
                  <span>
                    <strong className="font-semibold text-[var(--color-carbon)]">Instagram:</strong>{' '}
                    <span className="text-[var(--color-bordo)]">{BRAND_CHANNELS.instagramLabel}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 py-2 text-[var(--color-carbon)]/80">
                  <Mail className="w-4 h-4 text-[var(--color-bordo)] shrink-0" />
                  <span>
                    <strong className="font-semibold text-[var(--color-carbon)]">Correo oficial:</strong>{' '}
                    <span className="text-[var(--color-bordo)]">{BRAND_CHANNELS.emailLabel}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 py-2 text-[var(--color-carbon)]/75">
                  <MapPin className="w-4 h-4 text-[var(--color-taupe)] shrink-0" />
                  <span>{BRAND_CHANNELS.locationLabel}</span>
                </div>
              </div>
            </div>

            {/* Formulario de contacto directo a WhatsApp */}
            <div className="lg:col-span-6">
              <div className="bg-[var(--color-marfil)] rounded-3xl p-7 sm:p-10 border border-[var(--color-taupe)]/40 space-y-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-carbon)]">
                    Enviar un mensaje directo
                  </h3>
                  <p className="font-sans text-sm text-[var(--color-carbon)]/70 mt-1">
                    Se abrirá WhatsApp con tu consulta redactada para conversar directamente.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="font-sans space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-display text-xs font-semibold text-[var(--color-carbon)]/80 mb-1.5"
                    >
                      Nombre o empresa
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre o el de tu empresa"
                      className="w-full px-4 py-3 rounded-2xl bg-[var(--color-blanco)] border border-[var(--color-taupe)]/45 text-sm text-[var(--color-carbon)] placeholder:text-[var(--color-carbon)]/40 focus:outline-none focus:border-[var(--color-bordo)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block font-display text-xs font-semibold text-[var(--color-carbon)]/80 mb-1.5"
                    >
                      Motivo de contacto
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[var(--color-blanco)] border border-[var(--color-taupe)]/45 text-sm text-[var(--color-carbon)] focus:outline-none focus:border-[var(--color-bordo)]"
                    >
                      <option value="Consultoría estratégica">Consultoría estratégica</option>
                      <option value="Soluciones digitales y negocio">
                        Soluciones digitales y negocio
                      </option>
                      <option value="Colaboración entre influencers y marcas">
                        Colaboración entre influencers y marcas
                      </option>
                      <option value="Prensa, charlas u otro proyecto">
                        Prensa, charlas u otro proyecto
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-display text-xs font-semibold text-[var(--color-carbon)]/80 mb-1.5"
                    >
                      Cuéntame brevemente tu proyecto
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="¿Qué objetivo o idea quieres trabajar?"
                      className="w-full px-4 py-3 rounded-2xl bg-[var(--color-blanco)] border border-[var(--color-taupe)]/45 text-sm text-[var(--color-carbon)] placeholder:text-[var(--color-carbon)]/40 focus:outline-none focus:border-[var(--color-bordo)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-sm font-semibold hover:bg-[var(--color-bordo-hover)] transition-colors"
                  >
                    Continuar por WhatsApp
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {openedNotice && (
                    <p className="text-xs text-[var(--color-bordo)] text-center font-medium">
                      Se abrió una nueva pestaña hacia WhatsApp con tu mensaje listo para enviar.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pie de página en Carbón con textos blancos y detalles en Taupe */}
      <footer className="bg-[var(--color-carbon)] text-[var(--color-blanco)] py-14 border-t border-[var(--color-taupe)]/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--color-taupe)]/20">
            <div className="md:col-span-5 space-y-3">
              <a href="#inicio" className="inline-flex flex-col">
                <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.06em] text-[var(--color-blanco)] leading-none">
                  {BRAND_IDENTITY.name}
                </span>
                <span className="font-display text-[10px] font-medium tracking-[0.12em] text-[var(--color-taupe)] mt-1.5">
                  {BRAND_IDENTITY.subtitle}
                </span>
              </a>
              <p className="font-sans text-sm text-[var(--color-blanco)]/75 max-w-sm leading-relaxed pt-1">
                Consultoría estratégica, desarrollo de negocios digitales, alianzas entre marcas y creadores y visión empresarial contemporánea.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="font-display text-xs font-semibold tracking-wider text-[var(--color-taupe)] uppercase">
                Secciones
              </p>
              <ul className="font-display space-y-2 text-sm text-[var(--color-blanco)]/80">
                <li>
                  <a href="#inicio" className="hover:text-[var(--color-blanco)] transition-colors">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#sobre-mi" className="hover:text-[var(--color-blanco)] transition-colors">
                    Sobre mí
                  </a>
                </li>
                <li>
                  <a href="#que-hago" className="hover:text-[var(--color-blanco)] transition-colors">
                    Qué hago
                  </a>
                </li>
                <li>
                  <a href="#proyectos" className="hover:text-[var(--color-blanco)] transition-colors">
                    Proyectos
                  </a>
                </li>
                <li>
                  <a href="#mi-universo" className="hover:text-[var(--color-blanco)] transition-colors">
                    Mi universo
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-display text-xs font-semibold tracking-wider text-[var(--color-taupe)] uppercase">
                Contacto directo
              </p>
              <ul className="font-sans space-y-2.5 text-sm text-[var(--color-blanco)]/80">
                <li>
                  <a
                    href={BRAND_CHANNELS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-blanco)] transition-colors"
                  >
                    WhatsApp · {BRAND_CHANNELS.whatsappDisplay}
                  </a>
                </li>
                <li className="text-[var(--color-blanco)]/70">
                  Instagram · {BRAND_CHANNELS.instagramLabel}
                </li>
                <li className="text-[var(--color-blanco)]/70">
                  Correo · {BRAND_CHANNELS.emailLabel}
                </li>
              </ul>
            </div>
          </div>

          <div className="font-sans flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-taupe)]">
            <p>© {new Date().getFullYear()} {BRAND_IDENTITY.name}. Todos los derechos reservados.</p>
            <p>{BRAND_IDENTITY.subtitle}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
