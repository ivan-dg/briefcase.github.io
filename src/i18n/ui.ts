import type { Locale } from './config';

export interface UiStrings {
  skip: string;
  navLabel: string;
  work: string;
  about: string;
  contact: string;
  languageLabel: string;
  languageName: string;
  heroKicker: string;
  heroTitleA: string;
  heroTitleB: string;
  heroTitleC: string;
  heroIntro: string;
  heroPrimary: string;
  heroSecondary: string;
  heroVisualLabel: string;
  scroll: string;
  selected: string;
  workTitle: string;
  workIntro: string;
  viewProject: string;
  viewAll: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutBody: string;
  aboutLocation: string;
  aboutRole: string;
  aboutLanguages: string;
  aboutLanguagesValue: string;
  servicesTitle: string;
  services: string[];
  contactKicker: string;
  contactTitle: string;
  contactBody: string;
  email: string;
  backToTop: string;
  footerNote: string;
  projectKicker: string;
  overview: string;
  highlights: string;
  links: string;
  gallery: string;
  galleryIntro: string;
  previousImage: string;
  nextImage: string;
  openImage: string;
  closeImage: string;
  nextProject: string;
  backHome: string;
  visitWeb: string;
  appStore: string;
  googlePlay: string;
  notFoundTitle: string;
  notFoundBody: string;
  notFoundAction: string;
}

export const ui: Record<Locale, UiStrings> = {
  es: {
    skip: 'Saltar al contenido',
    navLabel: 'Navegación principal',
    work: 'Proyectos',
    about: 'Perfil',
    contact: 'Contacto',
    languageLabel: 'Cambiar idioma',
    languageName: 'EN',
    heroKicker: 'Ivan Gustin · Ingeniero de software',
    heroTitleA: 'Productos',
    heroTitleB: 'digitales con',
    heroTitleC: 'carácter.',
    heroIntro:
      'Desarrollo aplicaciones y experiencias web que convierten ideas en productos útiles, claros y memorables.',
    heroPrimary: 'Explorar proyectos',
    heroSecondary: 'Hablemos',
    heroVisualLabel: 'Selección de proyectos de Ivan Gustin',
    scroll: 'Desliza para descubrir',
    selected: 'Trabajo seleccionado · 2026',
    workTitle: 'Ideas convertidas en experiencias.',
    workIntro:
      'Aplicaciones móviles y plataformas web para conectar personas, simplificar decisiones y acercar servicios.',
    viewProject: 'Ver proyecto',
    viewAll: 'Ver todos los proyectos',
    aboutKicker: 'Perfil · Enfoque',
    aboutTitle: 'Tecnología clara. Experiencias humanas.',
    aboutBody:
      'Mi trabajo se centra en transformar necesidades reales en productos digitales intuitivos. Me interesa el punto donde la ingeniería, el contenido y una buena experiencia visual avanzan en la misma dirección.',
    aboutLocation: 'Pasto, Colombia',
    aboutRole: 'Ingeniero de software',
    aboutLanguages: 'Idiomas',
    aboutLanguagesValue: 'Español · English',
    servicesTitle: 'Áreas de trabajo',
    services: ['Aplicaciones móviles', 'Experiencias web', 'Productos digitales'],
    contactKicker: '¿Tienes una idea?',
    contactTitle: 'Hagamos que suceda.',
    contactBody:
      'Cuéntame qué quieres construir. Estoy a un mensaje de distancia.',
    email: 'Escribir un email',
    backToTop: 'Volver arriba',
    footerNote: 'Diseñado y desarrollado con intención.',
    projectKicker: 'Caso de proyecto',
    overview: 'El proyecto',
    highlights: 'Qué aporta',
    links: 'Explorar el producto',
    gallery: 'Una mirada más cercana',
    galleryIntro: 'Recorre las pantallas y descubre la experiencia.',
    previousImage: 'Imagen anterior',
    nextImage: 'Imagen siguiente',
    openImage: 'Ampliar imagen',
    closeImage: 'Cerrar imagen ampliada',
    nextProject: 'Siguiente proyecto',
    backHome: 'Volver al inicio',
    visitWeb: 'Visitar sitio web',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    notFoundTitle: 'Esta página no existe.',
    notFoundBody: 'El proyecto que buscas pudo cambiar de dirección.',
    notFoundAction: 'Volver al portafolio',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    work: 'Work',
    about: 'About',
    contact: 'Contact',
    languageLabel: 'Change language',
    languageName: 'ES',
    heroKicker: 'Ivan Gustin · Software Engineer',
    heroTitleA: 'Digital products',
    heroTitleB: 'with a point',
    heroTitleC: 'of view.',
    heroIntro:
      'I build apps and web experiences that turn ideas into useful, clear and memorable products.',
    heroPrimary: 'Explore selected work',
    heroSecondary: 'Let’s talk',
    heroVisualLabel: 'A selection of projects by Ivan Gustin',
    scroll: 'Scroll to discover',
    selected: 'Selected work · 2026',
    workTitle: 'Ideas turned into experiences.',
    workIntro:
      'Mobile apps and web platforms that connect people, simplify decisions and bring services closer.',
    viewProject: 'View project',
    viewAll: 'View all projects',
    aboutKicker: 'About · Approach',
    aboutTitle: 'Clear technology. Human experiences.',
    aboutBody:
      'My work focuses on turning real needs into intuitive digital products. I am interested in the place where engineering, content and thoughtful visual experiences move in the same direction.',
    aboutLocation: 'Pasto, Colombia',
    aboutRole: 'Software Engineer',
    aboutLanguages: 'Languages',
    aboutLanguagesValue: 'Spanish · English',
    servicesTitle: 'Areas of work',
    services: ['Mobile applications', 'Web experiences', 'Digital products'],
    contactKicker: 'Have an idea?',
    contactTitle: 'Let’s make it happen.',
    contactBody: 'Tell me what you want to build. I am just a message away.',
    email: 'Send an email',
    backToTop: 'Back to top',
    footerNote: 'Designed and built with intention.',
    projectKicker: 'Project story',
    overview: 'The project',
    highlights: 'What it brings',
    links: 'Explore the product',
    gallery: 'A closer look',
    galleryIntro: 'Browse the screens and discover the experience.',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    openImage: 'Enlarge image',
    closeImage: 'Close enlarged image',
    nextProject: 'Next project',
    backHome: 'Back to home',
    visitWeb: 'Visit website',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    notFoundTitle: 'This page does not exist.',
    notFoundBody: 'The project you are looking for may have moved.',
    notFoundAction: 'Back to the portfolio',
  },
};
