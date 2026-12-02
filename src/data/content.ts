// Todo el texto de la web está aquí. Para cambiar algo, edita este archivo.

export type Lang = 'es' | 'en';

export const profile = {
  name: 'Hugo Rodríguez Barreiro',
  shortName: 'Hugo',
  email: 'hugoplasencia94@gmail.com',
  github: 'HugoRB94',
  // Pon aquí la URL de tu perfil de LinkedIn para que aparezca el enlace.
  linkedin: 'https://www.linkedin.com/in/hugo-rodr%C3%ADguez-barreiro-a447371b8',
  // Coloca tu foto en public/img/hugo.jpg. Si no existe, se muestran tus iniciales.
  photo: '/img/hugo.jpg',
};

export interface Project {
  slug: string;
  name: string;
  year: string;
  kind: { es: string; en: string };
  tagline: { es: string; en: string };
  built: { es: string; en: string };
  highlights: { es: string[]; en: string[] };
  stack: string[];
  repo?: string;
  // Capturas en public/img. Las de proyectos de empresa están hechas con datos de ejemplo.
  images?: { src: string; alt: { es: string; en: string }; width?: number; height?: number }[];
  role?: { es: string; en: string };
}

// Proyectos destacados, en el orden en que aparecen.
// Los repos de la empresa no tienen enlace: son privados.
export const projects: Project[] = [
  {
    slug: 'mrs-chippy',
    name: 'Mrs. Chippy',
    year: '2026',
    kind: { es: 'Profesional · Shackleton Innovation', en: 'Professional · Shackleton Innovation' },
    role: { es: 'Desarrollo en equipo', en: 'Team development' },
    tagline: {
      es: 'Gestor de redes sociales con IA para el equipo de marketing: crear, programar y medir publicaciones de varios proyectos desde un solo sitio.',
      en: 'A social media manager that uses AI to help the marketing team: write, schedule and measure posts for several projects from one place.',
    },
    built: {
      es: 'Frontend en React 19 con Vite y Tailwind v4. API en Node.js con Express y Prisma sobre MySQL, con tareas programadas que publican a su hora. Un microservicio en Python (FastAPI) se encarga de la IA con DeepSeek.',
      en: 'React 19 frontend with Vite and Tailwind v4. Node.js API with Express and Prisma on MySQL, with scheduled jobs that publish on time. A Python microservice (FastAPI) handles the AI layer with DeepSeek.',
    },
    highlights: {
      es: [
        'Publica en X, Facebook, Instagram, LinkedIn y en blogs a través de sus APIs',
        'La IA redacta, reescribe y adapta cada texto al tono y al límite de cada red',
        'Calendario compartido, tablero de tareas por proyecto y analítica de cada post',
        'Credenciales y tokens cifrados con AES-256-GCM y avisos por correo',
      ],
      en: [
        'Publishes to X, Facebook, Instagram, LinkedIn and blogs through their APIs',
        'AI drafts, rewrites and adapts each post to every network’s tone and limits',
        'Shared calendar, task board for each project and analytics for each post',
        'Credentials and tokens encrypted with AES-256-GCM, plus email notifications',
      ],
    },
    stack: ['React', 'Tailwind', 'Node.js', 'Express', 'Prisma', 'MySQL', 'Python', 'FastAPI', 'DeepSeek'],
    images: [
      { src: '/img/mrs-chippy-calendario.webp', alt: { es: 'Calendario editorial de Mrs. Chippy con posts programados en varias redes', en: 'Mrs. Chippy editorial calendar with posts scheduled across networks' } },
      { src: '/img/mrs-chippy-analitica.webp', alt: { es: 'Panel de analítica de Mrs. Chippy con métricas por red y por temática', en: 'Mrs. Chippy analytics dashboard with metrics by network and topic' } },
    ],
  },
  {
    slug: 'worsley',
    name: 'Worsley',
    year: '2026',
    kind: { es: 'Profesional · Shackleton Innovation', en: 'Professional · Shackleton Innovation' },
    role: { es: 'Desarrollo principal', en: 'Lead developer' },
    tagline: {
      es: 'Herramienta comercial que encuentra negocios locales, analiza su web, los puntúa y deja listo un primer mensaje. Siempre lo revisa y lo envía una persona.',
      en: 'A sales tool that finds local businesses, analyses their website, scores them and drafts a first message. A person always reviews and sends it.',
    },
    built: {
      es: 'Tres módulos: interfaz en React con Vite, Tailwind y Leaflet; API en Node.js con Express y MySQL, con cola de búsquedas, permisos y webhooks; y un servicio en Python (FastAPI) que analiza las webs y puntúa con reglas explicables. La IA solo redacta el borrador.',
      en: 'Three modules: a React UI with Vite, Tailwind and Leaflet; a Node.js API with Express and MySQL, with a search queue, permissions and webhooks; and a Python service (FastAPI) that analyses websites and scores them with explainable rules. AI only writes the draft.',
    },
    highlights: {
      es: [
        'Cada puntuación se apoya en hechos comprobables, sin caja negra',
        'Cartera por comercial con reglas aplicadas en el servidor',
        'Vista de lista, tablero y mapa, pensada para el móvil e instalable como app',
        'Informes en CSV y PDF, licitaciones públicas y un correo diario con las tareas pendientes',
      ],
      en: [
        'Every score is backed by verifiable facts, no black box',
        'Individual sales portfolios with rules enforced on the server',
        'List, board and map views, designed for mobile and installable as an app',
        'CSV and PDF reports, public tenders and a daily email with the pending tasks',
      ],
    },
    stack: ['React', 'Tailwind', 'Leaflet', 'Node.js', 'Express', 'MySQL', 'Python', 'FastAPI'],
    images: [
      { src: '/img/worsley-tablero.webp', alt: { es: 'Tablero de Worsley con negocios de ejemplo por estado', en: 'Worsley board with sample businesses by status' } },
      { src: '/img/worsley-mapa.webp', alt: { es: 'Mapa de Worsley con los negocios coloreados por puntuación', en: 'Worsley map with businesses coloured by score' } },
    ],
  },
  {
    slug: 'hourplay',
    name: 'HourPlay',
    year: '2026',
    kind: { es: 'Proyecto académico', en: 'Academic project' },
    tagline: {
      es: 'Tu biblioteca de videojuegos con recomendaciones según el tiempo libre que tienes hoy.',
      en: 'Your video game library, with recommendations based on how much free time you have today.',
    },
    built: {
      es: 'Aplicación con cliente y servidor: React, Vite y Tailwind en el cliente; Node.js, Express y Prisma con MySQL en el servidor. Se alimenta de dos fuentes externas: RAWG para el catálogo y HowLongToBeat para las duraciones.',
      en: 'App with a client and a server: React, Vite and Tailwind on the client; Node.js, Express and Prisma with MySQL on the server. It pulls from two external sources: RAWG for the catalogue and HowLongToBeat for play times.',
    },
    highlights: {
      es: [
        'Biblioteca personal con los datos del catálogo de RAWG',
        'Planificador de sesiones de juego',
        'Recomendaciones que encajan en el tiempo disponible',
      ],
      en: [
        'Personal library backed by the RAWG catalogue',
        'Gaming session planner',
        'Recommendations that fit the time you have',
      ],
    },
    stack: ['React', 'Tailwind', 'Node.js', 'Express', 'Prisma', 'MySQL', 'RAWG API'],
    repo: 'https://github.com/HugoRB94/HourPlay',
    images: [
      { src: '/img/hourplay-biblioteca.webp', alt: { es: 'Biblioteca de HourPlay con juegos, estados y progreso', en: 'HourPlay library with games, statuses and progress' } },
      { src: '/img/hourplay-recomendador.webp', alt: { es: 'Recomendador de HourPlay sugiriendo un juego para dos horas', en: 'HourPlay recommender suggesting a game for two hours' } },
    ],
  },
  {
    slug: 'thomasforever',
    name: 'ThomasForever',
    year: '2026',
    kind: { es: 'Proyecto personal', en: 'Personal project' },
    tagline: {
      es: 'Una mascota de escritorio para Windows hecha con las fotos de tu propia mascota. Pasea, duerme, maúlla y se sube a tus ventanas.',
      en: 'A Windows desktop pet made from photos of your own pet. It walks, sleeps, meows and climbs onto your windows.',
    },
    built: {
      es: 'Aplicación de escritorio con Electron y PixiJS para la animación. Quita el fondo de las fotos en el propio equipo con un modelo ONNX y detecta las ventanas de Windows con llamadas nativas (koffi). No usa cuentas ni servidores.',
      en: 'Desktop app built with Electron, with PixiJS for animation. It removes photo backgrounds directly on the device with an ONNX model and tracks Windows windows through native calls (koffi). No accounts, no servers.',
    },
    highlights: {
      es: [
        'Ventana transparente que deja pasar los clics',
        'Reacciona cuando mueves, minimizas o cierras ventanas',
        'Todo se procesa en local: tus fotos no salen del equipo',
      ],
      en: [
        'Transparent window that lets clicks through',
        'Reacts when you move, minimise or close windows',
        'Everything runs locally: your photos never leave your computer',
      ],
    },
    stack: ['Electron', 'PixiJS', 'ONNX Runtime', 'JavaScript'],
    repo: 'https://github.com/HugoRB94/ThomasForever',
    images: [
      { src: '/img/thomasforever-escritorio.webp', alt: { es: 'Escritorio de Windows con Thomas sentado encima de una ventana, otro caminando y otro durmiendo en una esquina', en: 'Windows desktop with Thomas sitting on top of a window, another walking and another sleeping in a corner' }, width: 1280, height: 800 },
      { src: '/img/thomasforever-poses.webp', alt: { es: 'Las cuatro poses de Thomas: sentado, maullando, caminando y durmiendo', en: 'Thomas’s four poses: sitting, meowing, walking and sleeping' }, width: 1280, height: 800 },
    ],
  },
];

export interface Entry {
  period: { es: string; en: string };
  title: { es: string; en: string };
  place: string;
  text: { es: string; en: string };
}

export const experience: Entry[] = [
  {
    period: { es: 'Sept. 2026 – feb. 2027', en: 'Sep 2026 – Feb 2027' },
    title: { es: 'Desarrollador web en prácticas', en: 'Web developer intern' },
    place: 'Shackleton Innovation',
    text: {
      es: 'Desarrollo de herramientas internas para los equipos de marketing y ventas (Mrs. Chippy, Worsley) con React, Node.js, MySQL y servicios en Python.',
      en: 'Building internal tools for the marketing and sales teams (Mrs. Chippy, Worsley) with React, Node.js, MySQL and Python services.',
    },
  },
  {
    period: { es: '2021 – sept. 2026', en: '2021 – Sep 2026' },
    title: { es: 'Gestor de contenidos web', en: 'Web content manager' },
    place: 'Retabet',
    text: {
      es: 'Carga, actualización y validación de contenidos y datos deportivos en la plataforma web. Control de calidad y resolución de errores e inconsistencias, con plazos ajustados.',
      en: 'Loading, updating and validating sports content and data on the web platform. Quality control and fixing errors and inconsistencies under tight deadlines.',
    },
  },
];

export const education: Entry[] = [
  {
    period: { es: '2024 – 2026', en: '2024 – 2026' },
    title: { es: 'CFGS Desarrollo de Aplicaciones Web', en: 'Higher Diploma in Web Application Development' },
    place: 'ILERNA',
    text: {
      es: 'Frontend y backend, programación orientada a objetos, bases de datos, interfaces y despliegue, con criterios de usabilidad, accesibilidad y seguridad.',
      en: 'Frontend and backend development, programming with objects, databases, interfaces and deployment, with a focus on usability, accessibility and security.',
    },
  },
  {
    period: { es: '2015 – 2020', en: '2015 – 2020' },
    title: { es: 'Grado en Administración y Dirección de Empresas', en: 'BSc in Business Administration and Management' },
    place: 'Universidad de Extremadura',
    text: {
      es: 'Finanzas, contabilidad, marketing y análisis de procesos: una visión global del negocio.',
      en: 'Finance, accounting, marketing and process analysis: a global view of the business.',
    },
  },
];

export const skills = {
  code: ['JavaScript', 'React', 'Node.js', 'Express', 'PHP', 'Java', 'Python', 'HTML', 'CSS', 'Tailwind', 'MySQL', 'Prisma', 'Git'],
  other: {
    es: ['Modelos de lenguaje aplicados al desarrollo', 'Diseño responsive', 'Depuración', 'Microsoft 365', 'Inglés B2'],
    en: ['LLMs in software development', 'Responsive design', 'Debugging', 'Microsoft 365', 'English B2'],
  },
};

export const t = {
  es: {
    htmlLang: 'es',
    title: 'Hugo Rodríguez · Desarrollador web',
    description: 'Portfolio de Hugo Rodríguez Barreiro, desarrollador web con formación en administración de empresas.',
    nav: { work: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
    switchLang: 'EN',
    switchHref: '/en/',
    theme: 'Cambiar tema',
    hello: 'Hola, soy Hugo.',
    role: 'Desarrollador web',
    sides: [
      { label: 'Código', text: 'Técnico Superior en DAW. Me gusta llevar una idea de la base de datos a la pantalla y dejarla lista para producción.' },
      { label: 'Negocio', text: 'Graduado en ADE. Antes de escribir código, pregunto para qué sirve y a quién le ahorra tiempo.' },
    ],
    intro: 'Hago aplicaciones web que un equipo usa cada día: claras, rápidas y fáciles de mantener.',
    ctaWork: 'Ver proyectos',
    ctaContact: 'Escríbeme',
    teaser: 'Mi supervisor de calidad ha revisado esta página.',
    teaserLink: 'Ver su informe',
    teaserAlt: 'Cara de Thomas, mi gato',
    photoAlt: 'Hugo Rodríguez Barreiro, sonriendo con los brazos cruzados frente al mar',
    workTitle: 'Proyectos',
    workLead: 'Lo que he construido, de herramientas de empresa a experimentos personales.',
    howBuilt: 'Cómo está hecho',
    privateRepo: 'Repositorio privado de la empresa',
    viewCode: 'Ver código',
    moreTitle: 'Más en GitHub',
    moreLink: 'Ver mi perfil',
    aboutTitle: 'Sobre mí',
    about: [
      'Llegué a la programación desde la empresa. Estudié ADE y trabajé con contenidos y datos en plataformas web. Ahí vi que lo que más me gustaba era entender cómo funcionaban por dentro.',
      'Soy Técnico Superior en Desarrollo de Aplicaciones Web y estoy en busca de un equipo donde aportar, aprender y seguir creciendo en proyectos reales.',
    ],
    expTitle: 'Experiencia',
    eduTitle: 'Formación',
    skillsTitle: 'Herramientas',
    contactTitle: '¿Tomamos un café?',
    contactLead: 'Si tienes un puesto, un proyecto o una pregunta, escríbeme.',
    catQuote: '¡Miau! ¡Miau! ¡Miau! Traducción: superviso su trabajo a diario, normalmente desde el teclado. Puedo dar fe de que es constante, aprende rápido y cuida cada detalle. Mi única queja: a veces el código va antes que mi comida. Lo recomiendo sin reservas.',
    catSign: 'Thomas Rodríguez Barreiro · Supervisor de calidad',
    // Los {n} y {total} se sustituyen por lo que mide la inspección.
    review: {
      run: 'Pedirle una inspección',
      again: 'Repetir inspección',
      back: 'Volver',
      title: 'Informe de calidad de esta página',
      working: 'Thomas está revisando la página.',
      load: 'Carga', noData: 'sin datos',
      images: 'Imágenes', imagesValue: '{n} de {total} con descripción',
      headings: 'Encabezados', headingsOk: 'en orden', headingsBad: 'por ordenar',
      links: 'Enlaces', linksValue: '{n} de {total} correctos',
      food: 'Comida', foodValue: 'cuenco vacío', foodServed: 'cuenco lleno', foodEating: 'comiendo…', foodDone: 'ni una miga',
      feed: 'Añadir comida al cuenco',
      thanks: '{n} fallos. Muchas gracias, pero sigo teniendo hambre.',
      thanksOne: '{n} fallo. Muchas gracias, pero sigo teniendo hambre.',
      pass: 'Hay una cosa que mejorar: más comida en el cuenco, por favor.',
      fail: 'Hay {n} cosas que mejorar, y una es poner más comida en el cuenco, por favor.',
    },
  },
  en: {
    htmlLang: 'en',
    title: 'Hugo Rodríguez · Web developer',
    description: 'Portfolio of Hugo Rodríguez Barreiro, a web developer with a background in business administration.',
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    switchLang: 'ES',
    switchHref: '/',
    theme: 'Toggle theme',
    hello: 'Hi, I’m Hugo.',
    role: 'Web developer',
    sides: [
      { label: 'Code', text: 'Web application developer by training. I like taking an idea from the database to the screen and leaving it ready for production.' },
      { label: 'Business', text: 'Business graduate. Before writing code I ask what it’s for and whose time it saves.' },
    ],
    intro: 'I build web apps that teams use every day: clear, fast and easy to maintain.',
    ctaWork: 'See my work',
    ctaContact: 'Get in touch',
    teaser: 'My quality supervisor has inspected this page.',
    teaserLink: 'See his report',
    teaserAlt: 'Face of Thomas, my cat',
    photoAlt: 'Hugo Rodríguez Barreiro, smiling with his arms crossed in front of the sea',
    workTitle: 'Work',
    workLead: 'Things I’ve built, from company tools to personal experiments.',
    howBuilt: 'How it’s built',
    privateRepo: 'Private company repository',
    viewCode: 'View code',
    moreTitle: 'More on GitHub',
    moreLink: 'See my profile',
    aboutTitle: 'About',
    about: [
      'I came to programming from the business side. I studied Business Administration and worked with content and data on web platforms, where I realised what I enjoyed most was understanding how they worked under the hood.',
      'I hold a Higher Diploma in Web Application Development and I’m looking for a team where I can contribute, learn and keep growing on real projects.',
    ],
    expTitle: 'Experience',
    eduTitle: 'Education',
    skillsTitle: 'Toolkit',
    contactTitle: 'Fancy a coffee?',
    contactLead: 'Got a role, a project or a question? Drop me a line.',
    catQuote: 'Meow! Meow! Meow! Translation: I review his work every day, usually from the keyboard. I can vouch that he’s consistent, learns fast and cares about every detail. My only complaint: sometimes the code comes before my dinner. Highly recommended.',
    catSign: 'Thomas Rodríguez Barreiro · Quality Supervisor',
    // {n} and {total} are replaced with what the inspection measures.
    review: {
      run: 'Ask for an inspection',
      again: 'Inspect again',
      back: 'Back',
      title: 'Quality report for this page',
      working: 'Thomas is inspecting the page.',
      load: 'Load', noData: 'no data',
      images: 'Images', imagesValue: '{n} of {total} described',
      headings: 'Headings', headingsOk: 'in order', headingsBad: 'out of order',
      links: 'Links', linksValue: '{n} of {total} correct',
      food: 'Food', foodValue: 'bowl empty', foodServed: 'bowl full', foodEating: 'eating…', foodDone: 'not a crumb left',
      feed: 'Add food to the bowl',
      thanks: '{n} faults. Thank you very much, but I’m still hungry.',
      thanksOne: '{n} fault. Thank you very much, but I’m still hungry.',
      pass: 'One thing to improve: more food in the bowl, please.',
      fail: '{n} things to improve, and one is more food in the bowl, please.',
    },
  },
} as const;
