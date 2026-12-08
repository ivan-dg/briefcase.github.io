import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/config';

const imageModules = import.meta.glob<ImageMetadata>('../../assets/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

function asset(filename: string): ImageMetadata {
  const key = `../../assets/${filename}`;
  const image = imageModules[key];
  if (!image) {
    throw new Error(`Project image not found: ${filename}`);
  }
  return image;
}

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export interface Project {
  slug: string;
  title: string;
  category: LocalizedText;
  summary: LocalizedText;
  description: Record<Locale, string[]>;
  features: LocalizedList;
  note?: LocalizedText;
  cover: ImageMetadata;
  coverPosition?: string;
  gallery: ImageMetadata[];
  accent: string;
  galleryInk: 'light' | 'dark';
  links: {
    web?: string;
    apple?: string;
    android?: string;
  };
}

export const projects: Project[] = [
  {
    slug: 'menu-restaurante',
    title: 'Menú Digital',
    category: { es: 'Gastronomía · Web', en: 'Food and dining · Web' },
    summary: {
      es: 'Un menú digital para consultar platos, precios y categorías desde cualquier dispositivo.',
      en: 'A digital menu to browse dishes, prices and categories from any device.',
    },
    description: {
      es: [
        'Menú Digital presenta la carta del local en una interfaz clara, pensada para consultarse desde el móvil en la mesa o antes de visitar el restaurante.',
        'Los platos se organizan por categorías con sus precios, de modo que el cliente encuentra lo que busca sin depender de una carta impresa.',
      ],
      en: [
        'Menú Digital presents the venue’s menu in a clear interface designed to be browsed on a phone at the table or before visiting the restaurant.',
        'Dishes are organized by category with their prices, so guests find what they want without relying on a printed menu.',
      ],
    },
    features: {
      es: ['Carta organizada por categorías', 'Precios y detalles de cada plato', 'Diseño adaptado a móvil y escritorio'],
      en: ['Menu organized by category', 'Prices and details for each dish', 'Layout adapted to mobile and desktop'],
    },
    cover: asset('restaurante_1.png'),
    gallery: ['restaurante_2.png', 'restaurante_3.png', 'restaurante_4.png', 'restaurante_5.png', 'restaurante_6.png', 'restaurante_7.png'].map(asset),
    accent: '#b45309',
    galleryInk: 'light',
    links: { web: 'https://menu-resta.netlify.app/' },
  },
  {
    slug: 'sqwabl',
    title: 'Sqwabl',
    category: { es: 'Decisiones en grupo · App social', en: 'Group decisions · Social app' },
    summary: {
      es: 'Votaciones visuales y listas compartidas para convertir planes de grupo en decisiones.',
      en: 'Visual polls and shared lists that turn group plans into decisions.',
    },
    description: {
      es: [
        'Sqwabl reúne opciones, votos y listas compartidas en una sola experiencia. La app ayuda a grupos a elegir películas, juegos, destinos o planes sin recorrer conversaciones interminables.',
        'Su propuesta combina encuestas rápidas con organización colaborativa para que decidir en grupo resulte más claro y entretenido.',
      ],
      en: [
        'Sqwabl brings options, votes and shared lists into one experience. The app helps groups choose movies, games, destinations or plans without scrolling through endless conversations.',
        'Quick polls and collaborative organization make group decisions clearer and more enjoyable.',
      ],
    },
    features: {
      es: ['Encuestas visuales y votación en grupo', 'Listas compartidas para organizar ideas', 'Gestión de planes y eventos en un mismo lugar'],
      en: ['Visual polls and group voting', 'Shared lists to organize ideas', 'Plan and event management in one place'],
    },
    cover: asset('sqwabl_1.png'),
    gallery: ['sqwabl_2.png', 'sqwabl_5.png', 'sqwabl_3.png', 'sqwabl_4.png', 'sqwabl_6.png'].map(asset),
    accent: '#7c3aed',
    galleryInk: 'light',
    links: { web: 'https://www.sqwabl.com/' },
  },
  {
    slug: 'athlete-arcade',
    title: 'Athlete Arcade',
    category: { es: 'Deporte y comunidad · App', en: 'Sports and community · App' },
    summary: {
      es: 'Torneos, partidas y estadísticas para vivir el pickleball como una comunidad.',
      en: 'Tournaments, matches and stats to experience pickleball as a community.',
    },
    description: {
      es: [
        'Athlete Arcade es un punto de encuentro para jugadores de pickleball. Permite crear torneos, organizar partidas y conectar con personas de distintos niveles.',
        'Las estadísticas, los perfiles y los logros convierten cada partido en una oportunidad para seguir el progreso y compartir la experiencia.',
      ],
      en: [
        'Athlete Arcade is a meeting point for pickleball players. It lets people create tournaments, organize matches and connect with players at different levels.',
        'Stats, profiles and achievements turn every match into an opportunity to track progress and share the experience.',
      ],
    },
    features: {
      es: ['Creación y gestión de torneos', 'Partidas con jugadores de todos los niveles', 'Estadísticas, perfiles, medallas y logros'],
      en: ['Tournament creation and management', 'Matches with players at every level', 'Stats, profiles, medals and achievements'],
    },
    cover: asset('athl_ar_1.jpg'),
    gallery: ['athl_ar_5.png', 'athl_ar_2.png', 'athl_ar_3.png', 'athl_ar_4.png'].map(asset),
    accent: '#087f5b',
    galleryInk: 'light',
    links: {},
  },
  {
    slug: 'doc-ia',
    title: 'Doc IA',
    category: { es: 'Salud e inteligencia artificial · Web', en: 'Health and artificial intelligence · Web' },
    summary: {
      es: 'Un asistente conversacional para resolver preguntas generales sobre salud y bienestar.',
      en: 'A conversational assistant for general health and wellbeing questions.',
    },
    description: {
      es: [
        'Doc IA explora cómo una interfaz conversacional puede facilitar el acceso a información general sobre síntomas, prevención y hábitos saludables.',
        'La experiencia está diseñada para ofrecer respuestas accesibles y orientar al usuario, dejando claro que la atención profesional sigue siendo esencial.',
      ],
      en: [
        'Doc IA explores how a conversational interface can make general information about symptoms, prevention and healthy habits easier to access.',
        'The experience provides approachable answers and guidance while making it clear that professional care remains essential.',
      ],
    },
    features: {
      es: ['Consultas mediante una interfaz conversacional', 'Información sobre bienestar y prevención', 'Orientación inicial clara y accesible'],
      en: ['Questions through a conversational interface', 'Wellbeing and prevention information', 'Clear, approachable initial guidance'],
    },
    note: {
      es: 'Proyecto informativo. No sustituye la valoración, el diagnóstico ni el tratamiento de un profesional de la salud.',
      en: 'This is an informational project. It does not replace assessment, diagnosis or treatment by a healthcare professional.',
    },
    cover: asset('doctor_ia_1.jpg'),
    coverPosition: '65% center',
    gallery: ['doctor_ia_2.png', 'doctor_ia_3.png', 'doctor_ia_4.png'].map(asset),
    accent: '#0891b2',
    galleryInk: 'dark',
    links: { web: 'https://medico-virtual-a1e7d.web.app/' },
  },
  {
    slug: 'pubs',
    title: 'Pubs',
    category: { es: 'Ocio y descubrimiento · App + Web', en: 'Nightlife and discovery · App + Web' },
    summary: {
      es: 'Lugares, eventos y música participativa para descubrir la ciudad de otra manera.',
      en: 'Places, events and participatory music for a new way to discover the city.',
    },
    description: {
      es: [
        'Pubs conecta a las personas con bares, menús, eventos y promociones de su ciudad. La experiencia reúne descubrimiento y participación en una misma plataforma.',
        'Las votaciones musicales añaden una capa social: cada persona puede pedir sus canciones favoritas y influir en lo que suena en el lugar.',
      ],
      en: [
        'Pubs connects people with bars, menus, events and promotions in their city. Discovery and participation come together in one platform.',
        'Music voting adds a social layer: everyone can request favorite songs and influence what plays at the venue.',
      ],
    },
    features: {
      es: ['Descubrimiento de bares y pubs', 'Menús, eventos y promociones', 'Petición y votación de canciones'],
      en: ['Bar and pub discovery', 'Menus, events and promotions', 'Song requests and voting'],
    },
    cover: asset('bar.webp'),
    gallery: ['pubs_1.png', 'pubs_2.png', 'pubs_3.png', 'pubs_4.png'].map(asset),
    accent: '#d9f99d',
    galleryInk: 'dark',
    links: {
      web: 'https://pubsco.com/',
      android: 'https://play.google.com/store/apps/details?id=com.disruptive.pubs&hl=en',
      apple: 'https://apps.apple.com/app/pubs/id6670232317',
    },
  },
  {
    slug: 'trippster',
    title: 'Trippster',
    category: { es: 'Viajes y experiencias · App', en: 'Travel and experiences · App' },
    summary: {
      es: 'Conexiones auténticas entre viajeros y experiencias para conocer el mundo.',
      en: 'Authentic connections between travelers and experiences around the world.',
    },
    description: {
      es: [
        'Trippster nace para acercar a viajeros de distintos lugares y ayudarles a compartir experiencias auténticas.',
        'La propuesta combina comunidad y descubrimiento para inspirar nuevas rutas, destinos e historias que merecen ser contadas.',
      ],
      en: [
        'Trippster was created to connect travelers from different places and help them share authentic experiences.',
        'The proposal combines community and discovery to inspire new routes, destinations and stories worth telling.',
      ],
    },
    features: {
      es: ['Comunidad internacional de viajeros', 'Descubrimiento de experiencias y destinos', 'Contenido pensado para inspirar nuevos viajes'],
      en: ['An international traveler community', 'Experience and destination discovery', 'Content designed to inspire new journeys'],
    },
    cover: asset('trippster_6.png'),
    gallery: ['trippster_1.png', 'trippster_3.png', 'trippster_5.png', 'trippster_4.png', 'trippster_2.png'].map(asset),
    accent: '#16a34a',
    galleryInk: 'dark',
    links: {},
  },
  {
    slug: 'mepet',
    title: 'MePet',
    category: { es: 'Mascotas y adopción · App', en: 'Pets and adoption · App' },
    summary: {
      es: 'Productos, servicios y adopción reunidos en una experiencia para amantes de las mascotas.',
      en: 'Products, services and adoption in one experience for pet lovers.',
    },
    description: {
      es: [
        'MePet reúne alimentos, juguetes, medicinas y otros productos para mascotas en una sola plataforma.',
        'Su sección de adopción amplía el propósito del proyecto: ayudar a que más animales encuentren un hogar y facilitar el proceso a quienes quieren adoptar o publicar una mascota.',
      ],
      en: [
        'MePet brings food, toys, medicine and other pet products together in one platform.',
        'Its adoption section gives the project a broader purpose: helping more animals find a home and making the process easier for people adopting or listing a pet.',
      ],
    },
    features: {
      es: ['Catálogo de productos para mascotas', 'Publicación y exploración de adopciones', 'Una comunidad alrededor del bienestar animal'],
      en: ['Pet product catalog', 'Adoption listing and discovery', 'A community around animal wellbeing'],
    },
    cover: asset('mepet_1.png'),
    gallery: ['mepet_2.png', 'mepet_3.png', 'mepet_4.png', 'mepet_5.png'].map(asset),
    accent: '#c7d2fe',
    galleryInk: 'dark',
    links: {},
  },
  {
    slug: 'consultorio-virtual',
    title: 'Consultorio Virtual',
    category: { es: 'Seguimiento de salud · App', en: 'Health tracking · App' },
    summary: {
      es: 'Indicadores, recordatorios y evolución personal para cuidar la salud cada día.',
      en: 'Health indicators, reminders and personal progress for everyday care.',
    },
    description: {
      es: [
        'Consultorio Virtual ayuda a reunir indicadores de salud como peso, presión arterial y ritmo cardíaco en un historial personal.',
        'Los recordatorios, gráficos y recomendaciones permiten seguir la evolución y organizar información que puede compartirse con profesionales de la salud.',
      ],
      en: [
        'Consultorio Virtual helps bring health indicators such as weight, blood pressure and heart rate into a personal history.',
        'Reminders, charts and recommendations make it easier to track progress and organize information that can be shared with healthcare professionals.',
      ],
    },
    features: {
      es: ['Registro de indicadores de salud', 'Recordatorios de medicación y chequeos', 'Gráficos, evolución e información compartible'],
      en: ['Health indicator tracking', 'Medication and checkup reminders', 'Charts, progress and shareable information'],
    },
    note: {
      es: 'Herramienta de seguimiento personal. Ante una emergencia o una decisión clínica, consulta siempre a un profesional.',
      en: 'This is a personal tracking tool. For an emergency or clinical decision, always consult a professional.',
    },
    cover: asset('cons_virt_1.jpg'),
    gallery: ['cons_virt_2.png', 'cons_virt_3.png', 'cons_virt_5.png', 'cons_virt_4.png'].map(asset),
    accent: '#2a52a3',
    galleryInk: 'light',
    links: {},
  },
];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function nextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
