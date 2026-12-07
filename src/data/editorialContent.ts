// Datos centrales de la landing de consultoría estratégica y CRO de María Eljuri.
// Los bloques sin datos reales verificados usan marcadores explícitos [A COMPLETAR] / [CASO REAL] / [TESTIMONIO REAL].

export interface DiagnosticSignal {
  id: number;
  text: string;
}

export interface ResultService {
  number: string;
  title: string;
  problemSolved: string;
  targetOutcome: string;
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectCase {
  id: string;
  category: 'diagnostico' | 'contenido' | 'seguimiento';
  categoryLabel: string;
  title: string;
  subtitle: string;
  role: string;
  summary: string;
  realResult: string;
  externalUrl: string | null;
  externalLabel: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface TestimonialSlot {
  id: string;
  quote: string;
  author: string;
  companyLogoLabel: string;
}

export interface UniverseItem {
  id: string;
  label: string;
  title: string;
  caption: string;
  imageSrc?: string;
  imageAlt?: string;
  layoutClass: string;
  isPendingPhoto: boolean;
}

export const BRAND_IDENTITY = {
  name: 'MARÍA ELJURI',
  subtitle: 'CONSULTORÍA ESTRATÉGICA & SOLUCIONES DIGITALES',
};

export const BRAND_CHANNELS = {
  whatsappBase: 'https://wa.me/5491125953981',
  whatsappUrl:
    'https://wa.me/5491125953981?text=Hola%20Mar%C3%ADa%2C%20quiero%20agendar%20un%20diagn%C3%B3stico%20para%20revisar%20mi%20embudo%20y%20proceso%20comercial.',
  whatsappAuditUrl:
    'https://wa.me/5491125953981?text=Hola%20Mar%C3%ADa%2C%20quiero%20solicitar%20una%20auditor%C3%ADa%20de%20mi%20marketing%20y%20proceso%20comercial.',
  whatsappDisplay: '+54 9 11 2595-3981',
  instagramLabel: '@[A COMPLETAR — usuario oficial de María Eljuri]',
  emailLabel: '[A COMPLETAR — correo oficial de María Eljuri]',
  locationLabel: 'Buenos Aires, Argentina · Consultoría en la región',
};

// 8 señales exactas para la sección interactiva de autodiagnóstico
export const DIAGNOSTIC_SIGNALS: DiagnosticSignal[] = [
  { id: 1, text: 'Recibes consultas, pero pocas terminan en ventas.' },
  { id: 2, text: 'Te preguntan el precio y después desaparecen.' },
  { id: 3, text: 'El seguimiento depende de cada vendedor.' },
  { id: 4, text: 'Hay prospectos, pero no sabes exactamente dónde se pierden.' },
  { id: 5, text: 'La dirección comercial está absorbida por la operación.' },
  { id: 6, text: 'El equipo trabaja mucho, pero la meta no avanza.' },
  { id: 7, text: 'No existe un proceso comercial claramente definido.' },
  { id: 8, text: 'Tus publicaciones generan interacción, pero no oportunidades reales.' },
];

export const STAGNATION_STAGES = [
  {
    number: '01',
    title: 'Atracción',
    description:
      'Cuando el mensaje atrae curiosos en lugar de compradores, el volumen sube pero la calidad de las consultas cae.',
  },
  {
    number: '02',
    title: 'Calificación',
    description:
      'Sin filtros ni criterios previos, tu equipo dedica tiempo a responder presupuestos que nunca estuvieron listos para cerrar.',
  },
  {
    number: '03',
    title: 'Seguimiento',
    description:
      'Si el seguimiento depende del ánimo o la memoria de cada persona, las oportunidades tibias se enfrían en silencio.',
  },
  {
    number: '04',
    title: 'Cierre',
    description:
      'Sin un recorrido claro hacia la decisión, la conversación termina en "lo pienso" o desaparece después del precio.',
  },
];

export const STAGNATION_MICROCOPY = [
  '“No necesitas más contenido, necesitas claridad.”',
  '“No se trata de trabajar más, sino de saber dónde se pierde la venta.”',
  '“Primero diagnosticamos, luego proponemos.”',
];

// Servicios orientados a resultado: cada uno responde problema y resultado
export const RESULT_SERVICES: ResultService[] = [
  {
    number: '01.',
    title: 'Diagnóstico de embudo y proceso comercial',
    problemSolved:
      'Resuelve la ceguera operativa cuando entran consultas pero no sabes en qué paso se enfrían o abandonan el proceso.',
    targetOutcome:
      'Busca darte un mapa claro de cuellos de botella, métricas base y prioridades inmediatas antes de invertir más tiempo o pauta.',
    ctaLabel: 'Solicita una auditoría',
  },
  {
    number: '02.',
    title: 'Estrategia de contenido y publicaciones con intención de venta',
    problemSolved:
      'Resuelve el publicar "para estar presente" con likes e interacción que no se traducen en conversaciones comerciales.',
    targetOutcome:
      'Busca alinear cada pieza de contenido con objeciones reales, posicionamiento de valor y llamados concretos a consulta.',
    ctaLabel: 'Hablemos de tu embudo',
  },
  {
    number: '03.',
    title: 'Procesos de seguimiento y calificación de prospectos',
    problemSolved:
      'Resuelve la dependencia individual de cada vendedor y la pérdida de oportunidades después de enviar un precio o propuesta.',
    targetOutcome:
      'Busca estandarizar etapas, criterios de calificación y cadencias de seguimiento para elevar la tasa de cierre.',
    ctaLabel: 'Quiero revisar mi caso',
  },
  {
    number: '04.',
    title: 'Acompañamiento comercial y dirección de marketing',
    problemSolved:
      'Resuelve la saturación de la dirección comercial atrapada en la urgencia operativa sin tiempo para liderar estrategia.',
    targetOutcome:
      'Busca instalar criterio continuo, tableros de decisión y coordinación real entre marketing y ventas semana a semana.',
    ctaLabel: 'Agenda un diagnóstico',
  },
];

// Proceso de trabajo en 4 pasos secuenciales
export const WORK_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Diagnóstico',
    description:
      'Auditamos tus canales de captación, mensajes, puntos de contacto y proceso comercial actual para detectar exactamente dónde se frena la venta.',
  },
  {
    number: '02',
    title: 'Plan de acción',
    description:
      'Definimos prioridades concretas, criterios de calificación, ajustes de contenido y secuencia comercial sin proponer tareas de relleno.',
  },
  {
    number: '03',
    title: 'Implementación',
    description:
      'Ordenamos embudo, guiones, seguimiento y arquitectura digital junto a tu equipo para que el sistema opere de forma repetible.',
  },
  {
    number: '04',
    title: 'Medición y ajuste',
    description:
      'Seguimos indicadores reales de consultas calificadas, propuestas estancadas y cierres para optimizar el rendimiento continuo.',
  },
];

// Prueba social con placeholders explícitos (sin inventar clientes ni métricas)
export const SOCIAL_PROOF_LOGOS: string[] = [
  '[LOGO CLIENTE 01]',
  '[LOGO CLIENTE 02]',
  '[LOGO CLIENTE 03]',
  '[LOGO CLIENTE 04]',
];

export const TESTIMONIALS: TestimonialSlot[] = [
  {
    id: 'testimonio-1',
    quote:
      '[TESTIMONIO REAL — Cita verificada del cliente sobre cómo ordenó su embudo y seguimiento comercial.]',
    author: '[CASO REAL — Nombre, cargo y empresa]',
    companyLogoLabel: '[LOGO CLIENTE]',
  },
  {
    id: 'testimonio-2',
    quote:
      '[TESTIMONIO REAL — Experiencia verificada tras implementar diagnóstico y estrategia orientada a ventas.]',
    author: '[CASO REAL — Nombre, cargo y empresa]',
    companyLogoLabel: '[LOGO CLIENTE]',
  },
];

export const PROJECTS: ProjectCase[] = [
  {
    id: 'caso-diagnostico',
    category: 'diagnostico',
    categoryLabel: 'Diagnóstico & Embudo',
    title: '[CASO REAL] Auditoría de embudo y proceso comercial',
    subtitle: '[LOGO CLIENTE] · Sector / Industria [A COMPLETAR]',
    role: 'Diagnóstico estratégico y rediseño de flujo comercial',
    summary:
      'Espacio estructurado para documentar el problema inicial del cliente, los puntos de fuga detectados y las decisiones implementadas en el embudo.',
    realResult: '[MÉTRICA VERIFICADA — variación real en tasa de cierre o consultas calificadas]',
    externalUrl: null,
    externalLabel: '[CASO REAL — enlace a detalle]',
    imageSrc: '/assets/aistudio/mariacontenido.jpeg',
    imageAlt: 'María Eljuri analizando métricas y embudos comerciales',
  },
  {
    id: 'caso-contenido',
    category: 'contenido',
    categoryLabel: 'Contenido con intención de venta',
    title: '[CASO REAL] Reordenamiento de mensaje y captación orgánica',
    subtitle: '[LOGO CLIENTE] · Marca o equipo comercial [A COMPLETAR]',
    role: 'Estrategia de contenido y conversión',
    summary:
      'Espacio preparado para mostrar cómo se pasó de publicaciones con interacción sin ventas a un sistema de contenido orientado a demanda real.',
    realResult: '[MÉTRICA VERIFICADA — incremento real en oportunidades comerciales]',
    externalUrl: null,
    externalLabel: '[CASO REAL — enlace a detalle]',
    imageSrc: '/assets/aistudio/mariacobertura.jpeg',
    imageAlt: 'María Eljuri en mesa de trabajo revisando estrategia con equipo',
  },
  {
    id: 'caso-seguimiento',
    category: 'seguimiento',
    categoryLabel: 'Seguimiento & Dirección',
    title: '[CASO REAL] Sistema de calificación y seguimiento comercial',
    subtitle: '[LOGO CLIENTE] · Empresa de servicios o B2B [A COMPLETAR]',
    role: 'Acompañamiento comercial y dirección de marketing',
    summary:
      'Bloque reservado para detallar la estandarización del seguimiento comercial y la recuperación de propuestas estancadas.',
    realResult: '[MÉTRICA VERIFICADA — reducción de propuestas sin respuesta]',
    externalUrl: null,
    externalLabel: '[CASO REAL — enlace a detalle]',
  },
];

export const UNIVERSE_GALLERY: UniverseItem[] = [
  {
    id: 'universo-estudio',
    label: 'Estudio & estrategia',
    title: 'Sesiones de análisis y arquitectura comercial',
    caption: 'Revisión de embudos, procesos de venta y dirección estratégica.',
    imageSrc: '/assets/aistudio/mariacontenido.jpeg',
    imageAlt: 'María Eljuri trabajando con laptop y cuaderno de notas en estudio',
    layoutClass: 'md:col-span-7 md:row-span-2',
    isPendingPhoto: false,
  },
  {
    id: 'universo-lifestyle-1',
    label: 'Dirección activa',
    title: 'Seguimiento cercano con marcas y equipos',
    caption: 'Acompañamiento ágil y decisiones comerciales en tiempo real.',
    imageSrc: '/assets/aistudio/mariagrafico.jpeg',
    imageAlt: 'María Eljuri en retrato profesional con teléfono móvil',
    layoutClass: 'md:col-span-5',
    isPendingPhoto: false,
  },
  {
    id: 'universo-viajes-pendiente',
    label: 'Bitácora · [A COMPLETAR]',
    title: 'Viajes y encuentros profesionales',
    caption: '[A COMPLETAR CON FOTO REAL DE MARÍA — reuniones, charlas o viajes de trabajo]',
    layoutClass: 'md:col-span-5',
    isPendingPhoto: true,
  },
  {
    id: 'universo-equipo',
    label: 'Mesas de trabajo',
    title: 'Auditorías y planificación junto a equipos',
    caption: 'Alineación presencial entre dirección, marketing y ventas.',
    imageSrc: '/assets/aistudio/mariacobertura.jpeg',
    imageAlt: 'María Eljuri dirigiendo una reunión estratégica de negocios',
    layoutClass: 'md:col-span-6',
    isPendingPhoto: false,
  },
  {
    id: 'universo-backstage-pendiente',
    label: 'Detrás de escena · [A COMPLETAR]',
    title: 'Sesiones y talleres comerciales',
    caption: '[A COMPLETAR CON FOTO REAL DE MARÍA — workshops o trabajo con equipos]',
    layoutClass: 'md:col-span-6',
    isPendingPhoto: true,
  },
];
