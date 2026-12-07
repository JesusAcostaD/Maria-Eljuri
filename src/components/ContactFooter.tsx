import { FormEvent, useState } from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_CHANNELS, BRAND_IDENTITY } from '../data/editorialContent';

// Incluye CTA Final de conversión, sección de contacto directo y footer en Carbón
export function ContactFooter() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Diagnóstico de embudo y proceso comercial');
  const [message, setMessage] = useState('');
  const [openedNotice, setOpenedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const composed = `Hola María, soy ${name.trim()}. Solicito revisar mi caso sobre: ${topic}. ${message.trim()}`;
    const targetUrl = `${BRAND_CHANNELS.whatsappBase}?text=${encodeURIComponent(composed)}`;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
    setOpenedNotice(true);
  };

  return (
    <>
      {/* 7. CTA FINAL DE CONVERSIÓN */}
      <section className="bg-[var(--color-carbon)] text-[var(--color-blanco)] py-16 lg:py-20 border-t border-[var(--color-taupe)]/25">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-taupe)] font-semibold uppercase">
            Siguiente paso
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-blanco)] leading-[1.14]">
            ¿Quieres saber dónde se está frenando tu proceso comercial? Agenda un diagnóstico.
          </h2>
          <p className="font-sans text-base text-[var(--color-blanco)]/75 max-w-2xl mx-auto leading-relaxed">
            Revisamos tu embudo actual, tus mensajes de captación y tus puntos de seguimiento para darte claridad antes de seguir invirtiendo sin retorno.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BRAND_CHANNELS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-sm font-semibold hover:bg-[var(--color-bordo-hover)] transition-colors whitespace-nowrap"
            >
              Agenda un diagnóstico
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[var(--color-taupe)]/50 text-[var(--color-blanco)] font-display text-sm font-semibold hover:border-[var(--color-blanco)] transition-colors whitespace-nowrap"
            >
              Solicita una auditoría
            </a>
          </div>
        </div>
      </section>

      {/* CONTACTO DIRECTO */}
      <section
        id="contacto"
        className="bg-[var(--color-beige)] py-20 lg:py-28 border-t border-[var(--color-taupe)]/35"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Canales directos */}
            <div className="lg:col-span-6 space-y-6">
              <p className="font-display text-xs sm:text-sm tracking-[0.06em] text-[var(--color-bordo)] font-semibold uppercase">
                Contacto directo
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--color-carbon)] font-bold leading-[1.12]">
                Hablemos de tu embudo y revisemos tu caso
              </h2>
              <p className="font-sans text-base text-[var(--color-carbon)]/80 leading-relaxed max-w-lg">
                Escríbeme por WhatsApp o completa el formulario para coordinar un diagnóstico inicial enfocado en ventas y procesos comerciales.
              </p>

              <div className="pt-4 border-t border-[var(--color-taupe)]/40 space-y-4 font-sans text-sm">
                <a
                  href={BRAND_CHANNELS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-2 text-[var(--color-carbon)] hover:text-[var(--color-bordo)] transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[var(--color-bordo)] shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">WhatsApp directo:</strong>{' '}
                      {BRAND_CHANNELS.whatsappDisplay}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-bordo)] opacity-75 group-hover:opacity-100" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-3 py-2 text-[var(--color-carbon)]/80">
                  <Instagram className="w-4 h-4 text-[var(--color-bordo)] shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[var(--color-carbon)]">Instagram:</strong>{' '}
                    <span className="text-[var(--color-bordo)]">{BRAND_CHANNELS.instagramLabel}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 py-2 text-[var(--color-carbon)]/80">
                  <Mail className="w-4 h-4 text-[var(--color-bordo)] shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[var(--color-carbon)]">Correo oficial:</strong>{' '}
                    <span className="text-[var(--color-bordo)]">{BRAND_CHANNELS.emailLabel}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 py-2 text-[var(--color-carbon)]/75">
                  <MapPin className="w-4 h-4 text-[var(--color-taupe)] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CHANNELS.locationLabel}</span>
                </div>
              </div>
            </div>

            {/* Formulario directo a WhatsApp */}
            <div className="lg:col-span-6">
              <div className="bg-[var(--color-blanco)] rounded-3xl p-7 sm:p-10 border border-[var(--color-taupe)]/40 space-y-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-carbon)]">
                    Solicitar auditoría inicial
                  </h3>
                  <p className="font-sans text-sm text-[var(--color-carbon)]/70 mt-1">
                    Completa tus datos y se abrirá WhatsApp con tu consulta redactada.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="font-sans space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-display text-xs font-semibold text-[var(--color-carbon)]/80 mb-1.5"
                    >
                      Nombre y empresa
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre y el de tu empresa"
                      className="w-full px-4 py-3 rounded-2xl bg-[var(--color-marfil)] border border-[var(--color-taupe)]/45 text-sm text-[var(--color-carbon)] placeholder:text-[var(--color-carbon)]/40 focus:outline-none focus:border-[var(--color-bordo)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block font-display text-xs font-semibold text-[var(--color-carbon)]/80 mb-1.5"
                    >
                      ¿Qué necesitas destrabar primero?
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[var(--color-marfil)] border border-[var(--color-taupe)]/45 text-sm text-[var(--color-carbon)] focus:outline-none focus:border-[var(--color-bordo)]"
                    >
                      <option value="Diagnóstico de embudo y proceso comercial">
                        Diagnóstico de embudo y proceso comercial
                      </option>
                      <option value="Estrategia de contenido con intención de venta">
                        Estrategia de contenido con intención de venta
                      </option>
                      <option value="Procesos de seguimiento y calificación de prospectos">
                        Procesos de seguimiento y calificación de prospectos
                      </option>
                      <option value="Acompañamiento comercial y dirección de marketing">
                        Acompañamiento comercial y dirección de marketing
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-display text-xs font-semibold text-[var(--color-carbon)]/80 mb-1.5"
                    >
                      Breve contexto de tu situación
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="¿Dónde sientes que se pierden hoy tus oportunidades?"
                      className="w-full px-4 py-3 rounded-2xl bg-[var(--color-marfil)] border border-[var(--color-taupe)]/45 text-sm text-[var(--color-carbon)] placeholder:text-[var(--color-carbon)]/40 focus:outline-none focus:border-[var(--color-bordo)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--color-bordo)] text-[var(--color-blanco)] font-display text-sm font-semibold hover:bg-[var(--color-bordo-hover)] transition-colors"
                  >
                    Quiero revisar mi caso
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {openedNotice && (
                    <p className="text-xs text-[var(--color-bordo)] text-center font-medium">
                      Se abrió una nueva pestaña hacia WhatsApp con tu consulta lista para enviar.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pie de página en Carbón */}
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
                Consultoría de marketing, diagnóstico de embudos y ordenamiento de procesos comerciales para convertir demanda en ventas reales.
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
                  <a href="#diagnostico" className="hover:text-[var(--color-blanco)] transition-colors">
                    Diagnóstico
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-[var(--color-blanco)] transition-colors">
                    Servicios
                  </a>
                </li>
                <li>
                  <a href="#proceso" className="hover:text-[var(--color-blanco)] transition-colors">
                    Proceso
                  </a>
                </li>
                <li>
                  <a href="#proyectos" className="hover:text-[var(--color-blanco)] transition-colors">
                    Casos y prueba social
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
