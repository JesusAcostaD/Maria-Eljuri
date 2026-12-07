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

export const BRAND_CHANNELS = {
  whatsappUrl:
    'https://wa.me/5491125953981?text=Hola%20Mar%C3%ADa%2C%20vi%20tu%20web%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20un%20proyecto.',
  whatsappDisplay: '+54 9 11 2595-3981',
  instagramLabel: '@[A COMPLETAR — usuario oficial de María Eljuri]',
  emailLabel: '[A COMPLETAR — correo oficial de María Eljuri]',
  locationLabel: 'Buenos Aires, Argentina · Proyectos en la región',
  innovaMention: 'Fundadora y directora estratégica de Innova.ar',
};

export const PILLARS: PillarItem[] = [
  {
    number: '01.',
    title: 'Estrategia y creatividad',
    kicker: 'Identidad · Dirección · Criterio comercial',
    summary:
      'Convierto ideas iniciales en conceptos claros y accionables. Trabajo desde la lectura de oportunidad hasta el tono visual y editorial para que cada proyecto tenga coherencia y propósito.',
    focus: [
      'Posicionamiento y narrativa de marca personal o comercial',
      'Dirección creativa y curaduría de contenido con intención',
      'Lectura de audiencias y oportunidades de diferenciación',
    ],
  },
  {
    number: '02.',
    title: 'Negocios digitales',
    kicker: 'Ecosistemas propios · Innova.ar · Ejecución',
    summary:
      'Construyo y dirijo proyectos digitales pensados para sostenerse en el tiempo. Uno producto, presencia online, posicionamiento y conversión sin caer en fórmulas genéricas.',
    focus: [
      'Dirección estratégica de Innova.ar',
      'Arquitectura digital orientada a oportunidades reales',
      '[A COMPLETAR — líneas o iniciativas digitales propias activas]',
    ],
  },
  {
    number: '03.',
    title: 'Influencers y marcas',
    kicker: 'Alianzas · Contenido · Talento',
    summary:
      'Conecto creadores, referentes y marcas desde la afinidad real. Diseño colaboraciones y formatos que respetan la voz del talento mientras cumplen objetivos concretos de marca.',
    focus: [
      'Curaduría de vínculos estratégicos entre creadores y empresas',
      'Guionado creativo y supervisión de campañas con rostro humano',
      '[A COMPLETAR — detalle de colaboraciones o red de talentos]',
    ],
  },
  {
    number: '04.',
    title: 'Mi mundo',
    kicker: 'Inspiración · Viajes · Detrás de escena',
    summary:
      'Un espacio más cercano donde comparto lo que nutre mi mirada: viajes, referencias visuales, rutinas de trabajo, aprendizajes personales y procesos creativos fuera del guion.',
    focus: [
      'Bitácora visual de ciudades, espacios y estética cotidiana',
      'Reflexiones sobre emprender y liderar proyectos propios',
      '[A COMPLETAR — enlaces o notas editoriales personales]',
    ],
  },
];

export const PROJECTS: ProjectCase[] = [
  {
    id: 'innova-ar',
    category: 'negocios',
    categoryLabel: 'Negocio digital propio',
    title: 'Innova.ar',
    subtitle: 'Estudio y sistema de estrategia digital, contenido y posicionamiento',
    role: 'Fundadora y Dirección Estratégica',
    summary:
      'Proyecto fundado para ayudar a marcas y negocios a ordenar su presencia digital con estrategia, producción audiovisual, SEO/GEO y campañas orientadas a oportunidades reales.',
    realResult: '[A COMPLETAR CON DATO REAL — métricas o hitos verificados de Innova.ar]',
    externalUrl: null,
    externalLabel: '[A COMPLETAR — enlace oficial a Innova.ar]',
    imageSrc: '/assets/aistudio/mariacontenido.jpeg',
    imageAlt: 'María Eljuri trabajando en dirección estratégica para Innova.ar',
    isPendingData: false,
  },
  {
    id: 'caso-estrategia-pendiente',
    category: 'estrategia',
    categoryLabel: 'Estrategia y creatividad',
    title: '[A COMPLETAR CON CASO REAL] Proyecto de marca o reposicionamiento',
    subtitle: '[A COMPLETAR — Cliente, sector o lanzamiento real]',
    role: '[A COMPLETAR — Rol de María en el proyecto]',
    summary:
      'Espacio reservado para documentar un caso real de dirección creativa, lanzamiento o estrategia comercial con contexto auténtico y resultados comprobables.',
    realResult: '[A COMPLETAR CON CASO REAL — resultado concreto o aprendizaje clave]',
    externalUrl: null,
    externalLabel: '[A COMPLETAR — enlace al caso o publicación]',
    imageSrc: '/assets/aistudio/mariacobertura.jpeg',
    imageAlt: 'María Eljuri en reunión estratégica de proyecto',
    isPendingData: true,
  },
  {
    id: 'caso-influencers-pendiente',
    category: 'influencers',
    categoryLabel: 'Influencers y marcas',
    title: '[A COMPLETAR CON CASO REAL] Alianza entre creadores y marca',
    subtitle: '[A COMPLETAR — Campaña, creador o marca participante]',
    role: '[A COMPLETAR — Curaduría, dirección o producción]',
    summary:
      'Espacio preparado para mostrar una colaboración real entre influencers y marcas: enfoque editorial, ejecución audiovisual y retorno real obtenido.',
    realResult: '[A COMPLETAR CON CASO REAL — alcance, impacto o resultados reales]',
    externalUrl: null,
    externalLabel: '[A COMPLETAR — enlace a la campaña o material]',
    isPendingData: true,
  },
];

export const UNIVERSE_GALLERY: UniverseItem[] = [
  {
    id: 'universo-estudio',
    label: 'Detrás de escena',
    title: 'Sesiones de trabajo y creación',
    caption: 'Maquetas, cuadernos, café y dirección de proyectos desde el estudio.',
    imageSrc: '/assets/aistudio/mariacontenido.jpeg',
    imageAlt: 'María Eljuri en su escritorio con laptop y cuaderno de notas',
    layoutClass: 'md:col-span-7 md:row-span-2',
    isPendingPhoto: false,
  },
  {
    id: 'universo-lifestyle-1',
    label: 'Cotidiano y estilo',
    title: 'Comunicación cercana y en movimiento',
    caption: 'Entre rodajes, reuniones y notas rápidas desde el teléfono.',
    imageSrc: '/assets/aistudio/mariagrafico.jpeg',
    imageAlt: 'María Eljuri sonriendo con su teléfono en sesión editorial',
    layoutClass: 'md:col-span-5',
    isPendingPhoto: false,
  },
  {
    id: 'universo-viajes-pendiente',
    label: 'Viajes · [A COMPLETAR]',
    title: 'Bitácora de viajes e inspiración',
    caption: '[A COMPLETAR CON FOTO REAL DE MARÍA — destinos, cafés, arquitectura o momentos de viaje]',
    layoutClass: 'md:col-span-5',
    isPendingPhoto: true,
  },
  {
    id: 'universo-equipo',
    label: 'Encuentros y eventos',
    title: 'Conversaciones que abren proyectos',
    caption: 'Mesas de trabajo, lanzamientos y alianzas presenciales.',
    imageSrc: '/assets/aistudio/mariacobertura.jpeg',
    imageAlt: 'María Eljuri conversando en una mesa de trabajo',
    layoutClass: 'md:col-span-6',
    isPendingPhoto: false,
  },
  {
    id: 'universo-backstage-pendiente',
    label: 'Backstage · [A COMPLETAR]',
    title: 'Detrás de cámara y vida diaria',
    caption: '[A COMPLETAR CON FOTO REAL DE MARÍA — rodajes, moodboards o momentos personales]',
    layoutClass: 'md:col-span-6',
    isPendingPhoto: true,
  },
];
