export interface PillarItem {
  number: string;
  title: string;
  kicker: string;
  summary: string;
  focus: string[];
}

export interface ProjectCase {
  id: string;
  category: 'negocios' | 'estrategia' | 'influencers';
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
  isPendingData: boolean;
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
  whatsappUrl:
    'https://wa.me/5491125953981?text=Hola%20Mar%C3%ADa%2C%20vi%20tu%20sitio%20web%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20un%20proyecto.',
  whatsappDisplay: '+54 9 11 2595-3981',
  instagramLabel: '@[A COMPLETAR — usuario oficial de María Eljuri]',
  emailLabel: '[A COMPLETAR — correo oficial de María Eljuri]',
  locationLabel: 'Buenos Aires, Argentina · Consultoría en la región',
};

export const PILLARS: PillarItem[] = [
  {
    number: '01.',
    title: 'Estrategia y creatividad',
    kicker: 'Identidad · Dirección · Criterio comercial',
    summary:
      'Transformo ideas iniciales en propuestas claras y accionables. Trabajo desde la detección de oportunidades hasta la arquitectura de marca y el relato comercial para impulsar crecimiento real.',
    focus: [
      'Posicionamiento estratégico y propuesta de valor',
      'Dirección creativa con enfoque empresarial y coherencia visual',
      'Lectura de mercado y diferenciación competitiva',
    ],
  },
  {
    number: '02.',
    title: 'Negocios digitales',
    kicker: 'Ecosistemas · Tecnología · Ejecución',
    summary:
      'Diseño e implemento soluciones digitales pensadas para escalar con orden. Integro producto, presencia web, posicionamiento orgánico y conversión sin fórmulas genéricas.',
    focus: [
      'Consultoría estratégica para proyectos y marcas digitales',
      'Ecosistemas web y embudos orientados a oportunidades comerciales',
      '[A COMPLETAR — iniciativas y desarrollos propios activos]',
    ],
  },
  {
    number: '03.',
    title: 'Influencers y marcas',
    kicker: 'Alianzas · Talento · Campañas',
    summary:
      'Articulo colaboraciones estratégicas entre creadores, referentes y empresas desde la afinidad real. Superviso dirección creativa y objetivos para generar impacto medible.',
    focus: [
      'Curaduría de alianzas entre talentos y marcas',
      'Dirección conceptual y guionado de campañas con rostro humano',
      '[A COMPLETAR — detalle de colaboraciones o red de talentos]',
    ],
  },
  {
    number: '04.',
    title: 'Mi mundo',
    kicker: 'Cultura visual · Viajes · Detrás de escena',
    summary:
      'Un registro cercano de lo que alimenta mi perspectiva: ciudades, arquitectura, mesas de trabajo, aprendizajes de negocio y procesos creativos fuera de agenda.',
    focus: [
      'Referencias estéticas, espacios y cultura contemporánea',
      'Reflexiones sobre liderazgo y construcción de marca personal',
      '[A COMPLETAR — notas o archivos personales destacados]',
    ],
  },
];

export const PROJECTS: ProjectCase[] = [
  {
    id: 'consultoria-estrategica',
    category: 'negocios',
    categoryLabel: 'Consultoría & Soluciones Digitales',
    title: 'Consultoría Estratégica & Ecosistemas Digitales',
    subtitle: 'Dirección integral para negocios en expansión',
    role: 'Consultora Principal & Directora Estratégica',
    summary:
      'Acompañamiento directo para empresas y marcas personales que buscan ordenar su propuesta de valor, profesionalizar su presencia tecnológica y convertir visibilidad en oportunidades comerciales.',
    realResult: '[A COMPLETAR CON DATO REAL — métricas o hitos verificados del caso]',
    externalUrl: null,
    externalLabel: '[A COMPLETAR — enlace o presentación oficial]',
    imageSrc: '/assets/aistudio/mariacontenido.jpeg',
    imageAlt: 'María Eljuri trabajando en consultoría estratégica y soluciones digitales',
    isPendingData: false,
  },
  {
    id: 'caso-estrategia-pendiente',
    category: 'estrategia',
    categoryLabel: 'Estrategia y creatividad',
    title: '[A COMPLETAR CON CASO REAL] Reposicionamiento y dirección estratégica',
    subtitle: '[A COMPLETAR — Cliente, industria o proyecto real]',
    role: '[A COMPLETAR — Rol específico de María Eljuri]',
    summary:
      'Bloque preparado para documentar un caso real de consultoría estratégica, arquitectura de marca o transformación digital con resultados comprobables.',
    realResult: '[A COMPLETAR CON CASO REAL — resultado concreto o impacto medido]',
    externalUrl: null,
    externalLabel: '[A COMPLETAR — enlace al caso o documento]',
    imageSrc: '/assets/aistudio/mariacobertura.jpeg',
    imageAlt: 'María Eljuri en reunión ejecutiva de planificación estratégica',
    isPendingData: true,
  },
  {
    id: 'caso-influencers-pendiente',
    category: 'influencers',
    categoryLabel: 'Influencers y marcas',
    title: '[A COMPLETAR CON CASO REAL] Alianza estratégica entre marca y creadores',
    subtitle: '[A COMPLETAR — Marca, campaña o talento vinculado]',
    role: '[A COMPLETAR — Estrategia, curaduría o dirección]',
    summary:
      'Espacio reservado para presentar una colaboración real entre marcas y creadores de contenido: planteo estratégico, ejecución y resultados obtenidos.',
    realResult: '[A COMPLETAR CON CASO REAL — alcance o retorno real verificado]',
    externalUrl: null,
    externalLabel: '[A COMPLETAR — enlace a la campaña real]',
    isPendingData: true,
  },
];

export const UNIVERSE_GALLERY: UniverseItem[] = [
  {
    id: 'universo-estudio',
    label: 'Estudio & estrategia',
    title: 'Sesiones de planificación y trabajo',
    caption: 'Análisis, estructura de proyectos y dirección digital en escritorio.',
    imageSrc: '/assets/aistudio/mariacontenido.jpeg',
    imageAlt: 'María Eljuri trabajando con laptop y cuaderno de notas en estudio',
    layoutClass: 'md:col-span-7 md:row-span-2',
    isPendingPhoto: false,
  },
  {
    id: 'universo-lifestyle-1',
    label: 'Comunicación y presencia',
    title: 'Agenda activa y dirección móvil',
    caption: 'Seguimiento ágil de proyectos, reuniones y coordinación de equipos.',
    imageSrc: '/assets/aistudio/mariagrafico.jpeg',
    imageAlt: 'María Eljuri en retrato profesional con teléfono móvil',
    layoutClass: 'md:col-span-5',
    isPendingPhoto: false,
  },
  {
    id: 'universo-viajes-pendiente',
    label: 'Viajes · [A COMPLETAR]',
    title: 'Bitácora de viajes y arquitectura',
    caption: '[A COMPLETAR CON FOTO REAL DE MARÍA — destinos, reuniones internacionales o inspiración cotidiana]',
    layoutClass: 'md:col-span-5',
    isPendingPhoto: true,
  },
  {
    id: 'universo-equipo',
    label: 'Mesas de trabajo',
    title: 'Consultoría y alianzas presenciales',
    caption: 'Conversaciones estratégicas junto a clientes, equipos y socios.',
    imageSrc: '/assets/aistudio/mariacobertura.jpeg',
    imageAlt: 'María Eljuri dirigiendo una reunión estratégica de negocios',
    layoutClass: 'md:col-span-6',
    isPendingPhoto: false,
  },
  {
    id: 'universo-backstage-pendiente',
    label: 'Detrás de escena · [A COMPLETAR]',
    title: 'Backstage de consultoría y eventos',
    caption: '[A COMPLETAR CON FOTO REAL DE MARÍA — conferencias, rodajes o procesos creativos]',
    layoutClass: 'md:col-span-6',
    isPendingPhoto: true,
  },
];
