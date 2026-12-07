import { FormEvent, useState } from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND_CHANNELS } from '../data/editorialContent';

export function ContactFooter() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Estrategia y creatividad');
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
      <section id="contacto" className="bg-[#F4EFE8] py-20 lg:py-28 border-t border-[#1C1917]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Canales directos */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm tracking-wide text-[#5C1A28] font-medium">
                Contacto
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#1A1215] font-semibold leading-[1.1]">
                Conversemos sobre tu proyecto o próxima colaboración
              </h2>
              <p className="text-base text-[#1C1917]/80 leading-relaxed max-w-lg">
                Si buscas dirección estratégica, desarrollar un negocio digital, explorar alianzas entre marcas y creadores o vincularte con Innova.ar, puedes escribirme por aquí.
              </p>

              <div className="pt-4 border-t border-[#1C1917]/10 space-y-4 text-sm">
                <a
                  href={BRAND_CHANNELS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-2 text-[#1C1917] hover:text-[#5C1A28] transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[#5C1A28] shrink-0" />
                    <span>
                      <strong className="font-medium">WhatsApp directo:</strong>{' '}
                      {BRAND_CHANNELS.whatsappDisplay}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#5C1A28] opacity-70 group-hover:opacity-100" />
                </a>

                <div className="flex items-center gap-3 py-2 text-[#1C1917]/80">
                  <Instagram className="w-4 h-4 text-[#5C1A28] shrink-0" />
                  <span>
                    <strong className="font-medium text-[#1C1917]">Instagram:</strong>{' '}
                    <span className="text-[#5C1A28]">{BRAND_CHANNELS.instagramLabel}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 py-2 text-[#1C1917]/80">
                  <Mail className="w-4 h-4 text-[#5C1A28] shrink-0" />
                  <span>
                    <strong className="font-medium text-[#1C1917]">Correo oficial:</strong>{' '}
                    <span className="text-[#5C1A28]">{BRAND_CHANNELS.emailLabel}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 py-2 text-[#1C1917]/75">
                  <MapPin className="w-4 h-4 text-[#5C1A28] shrink-0" />
                  <span>{BRAND_CHANNELS.locationLabel}</span>
                </div>
              </div>
            </div>

            {/* Formulario editorial directo a WhatsApp */}
            <div className="lg:col-span-6">
              <div className="bg-[#FAF7F2] rounded-3xl p-7 sm:p-10 border border-[#1C1917]/10 space-y-6">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A1215]">
                    Enviar un mensaje directo
                  </h3>
                  <p className="text-sm text-[#1C1917]/70 mt-1">
                    Se abrirá WhatsApp con tu consulta redactada para conversar directamente.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#1C1917]/75 mb-1.5"
                    >
                      Nombre o marca
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre o el de tu proyecto"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F4EFE8]/70 border border-[#1C1917]/15 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:outline-none focus:border-[#5C1A28]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-[#1C1917]/75 mb-1.5"
                    >
                      Motivo de contacto
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F4EFE8]/70 border border-[#1C1917]/15 text-sm text-[#1C1917] focus:outline-none focus:border-[#5C1A28]"
                    >
                      <option value="Estrategia y creatividad">Estrategia y creatividad</option>
                      <option value="Negocios digitales e Innova.ar">Negocios digitales e Innova.ar</option>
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
                      className="block text-xs font-medium text-[#1C1917]/75 mb-1.5"
                    >
                      Cuéntame brevemente tu idea
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="¿Qué proyecto tienes en mente o cómo te gustaría colaborar?"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F4EFE8]/70 border border-[#1C1917]/15 text-sm text-[#1C1917] placeholder:text-[#1C1917]/40 focus:outline-none focus:border-[#5C1A28]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#5C1A28] text-[#FAF7F2] text-sm font-medium hover:bg-[#47121E] transition-colors"
                  >
                    Continuar por WhatsApp
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {openedNotice && (
                    <p className="text-xs text-[#5C1A28] text-center">
                      Se abrió una nueva pestaña hacia WhatsApp con tu mensaje listo para enviar.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer editorial profundo */}
      <footer className="bg-[#1A1215] text-[#FAF7F2] py-14 border-t border-[#5C1A28]/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF7F2]/10">
            <div className="md:col-span-5 space-y-3">
              <a href="#inicio" className="font-editorial text-3xl font-semibold text-[#FAF7F2]">
                María Eljuri
              </a>
              <p className="text-sm text-[#FAF7F2]/75 max-w-sm leading-relaxed">
                Marca personal enfocada en creatividad, estrategia comercial, negocios digitales y colaboraciones con propósito.
              </p>
              <p className="text-xs text-[#FAF7F2]/60 pt-1">
                {BRAND_CHANNELS.innovaMention}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-medium text-[#FAF7F2]/60">Secciones</p>
              <ul className="space-y-2 text-sm text-[#FAF7F2]/80">
                <li>
                  <a href="#inicio" className="hover:text-[#FAF7F2] transition-colors">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#sobre-mi" className="hover:text-[#FAF7F2] transition-colors">
                    Sobre mí
                  </a>
                </li>
                <li>
                  <a href="#que-hago" className="hover:text-[#FAF7F2] transition-colors">
                    Qué hago
                  </a>
                </li>
                <li>
                  <a href="#proyectos" className="hover:text-[#FAF7F2] transition-colors">
                    Proyectos
                  </a>
                </li>
                <li>
                  <a href="#mi-universo" className="hover:text-[#FAF7F2] transition-colors">
                    Mi universo
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-medium text-[#FAF7F2]/60">Contacto directo</p>
              <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
                <li>
                  <a
                    href={BRAND_CHANNELS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FAF7F2] transition-colors"
                  >
                    WhatsApp · {BRAND_CHANNELS.whatsappDisplay}
                  </a>
                </li>
                <li className="text-[#FAF7F2]/70">Instagram · {BRAND_CHANNELS.instagramLabel}</li>
                <li className="text-[#FAF7F2]/70">Correo · {BRAND_CHANNELS.emailLabel}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/55">
            <p>© {new Date().getFullYear()} María Eljuri. Todos los derechos reservados.</p>
            <p>Estrategia · Creatividad · Negocios digitales · Mi universo</p>
          </div>
        </div>
      </footer>
    </>
  );
}
