import type { Lang } from './i18n';
import type { HubId } from './hubs';

export interface HubHighlight {
  title: string;
  text: string;
}

export interface HubGuideItem {
  title: string;
  text: string;
}

export interface HubFaq {
  q: string;
  a: string;
}

export interface HubCopy {
  label: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  teaser: string;
  heroEyebrow: string;
  lead: string;
  intro: string;
  highlights: HubHighlight[];
  bookKicker: string;
  bookHeading: string;
  guideEyebrow: string;
  guideTitle: string;
  guideItems: HubGuideItem[];
  faqEyebrow: string;
  faqTitle: string;
  faqs: HubFaq[];
  otherHubsEyebrow: string;
  otherHubsTitle: string;
  ctaTitle: string;
  ctaText: string;
  ctaAuthor: string;
  ctaCatalog: string;
  bookSingular: string;
  bookPlural: string;
}

export interface HubNavCopy {
  eyebrow: string;
  title: string;
  intro: string;
  cta: string;
}

export const hubNavCopy: Record<Lang, HubNavCopy> = {
  es: {
    eyebrow: 'Explora por temática',
    title: '¿Por dónde quieres empezar?',
    intro:
      'Cinco grupos para encontrar tu próximo libro sin recorrer los 18: pasatiempos, humor cubano, idiomas y planificación, cuentos infantiles y logopedia.',
    cta: 'Ver temática',
  },
  en: {
    eyebrow: 'Browse by topic',
    title: 'Where would you like to start?',
    intro:
      'Five groups to help you find your next book without scrolling through all 18: puzzles, Cuban humor, languages and planning, kids’ books, and speech therapy workbooks.',
    cta: 'Explore topic',
  },
};

export const hubCopy: Record<HubId, Record<Lang, HubCopy>> = {
  puzzles: {
    es: {
      label: 'Pasatiempos',
      title: 'Pasatiempos en letra grande',
      metaTitle: 'Pasatiempos en letra grande: sopas y sudoku | Jason Guerra',
      metaDescription:
        'Sopas de letras y sudokus en español con letra grande y soluciones. Tres libros para disfrutar sin prisa y regalar. Disponibles en Amazon.',
      teaser: 'Sopas de letras y sudokus con letra grande y soluciones, para disfrutar sin prisa o regalar.',
      heroEyebrow: 'Temática · Pasatiempos',
      lead:
        'Tres libros de pasatiempos en español, con letra grande y soluciones incluidas, para disfrutar sin prisa y sin pantallas.',
      intro:
        'Aquí están los pasatiempos publicados hasta ahora: dos volúmenes de Sopa de Letras en Letra Grande y un Sudoku en Letra Grande. Cada libro reúne 150 pasatiempos con sus soluciones, así que puedes alternar entre palabras y números o elegir el que mejor encaje con quien va a disfrutarlo. Esta sección irá creciendo cuando haya nuevos títulos.',
      highlights: [
        {
          title: 'Letra grande',
          text: 'Pensados para leer con comodidad, sin prisa y sin entrecerrar los ojos.',
        },
        {
          title: 'Soluciones incluidas',
          text: 'Puedes comprobar cada respuesta y seguir jugando sin quedarte atascado.',
        },
        {
          title: 'Para regalar o regalarte',
          text: 'Una opción práctica para mamá, la abuela, una amiga o para darte un gusto.',
        },
      ],
      bookKicker: 'Disponibles ahora',
      bookHeading: 'Los pasatiempos',
      guideEyebrow: 'Cómo elegir',
      guideTitle: '¿Cuál empiezo?',
      guideItems: [
        {
          title: 'Si te gustan las palabras',
          text: 'Empieza por Sopa de Letras en Letra Grande. El Vol. 1 tiene 150 sopas de temas variados; el Vol. 2 añade otras 150 nuevas con la misma letra grande.',
        },
        {
          title: 'Si prefieres números',
          text: 'Ve a Sudoku Vol. 1: 150 sudokus de nivel fácil, medio y difícil, con soluciones para comprobar tus respuestas.',
        },
        {
          title: 'Si ya terminaste un volumen',
          text: 'Sigue con el Vol. 2 de Sopa de Letras. Son 150 pasatiempos nuevos, no una repetición del primero.',
        },
      ],
      faqEyebrow: 'Preguntas frecuentes',
      faqTitle: 'Antes de elegir',
      faqs: [
        {
          q: '¿Los pasatiempos están en español?',
          a: 'Sí. Las sopas de letras y sus títulos están en español; el sudoku usa números y reglas sencillas.',
        },
        {
          q: '¿Los libros incluyen las soluciones?',
          a: 'Sí. Los tres títulos traen soluciones para que puedas comprobar las respuestas.',
        },
        {
          q: '¿Cuántos pasatiempos trae cada volumen?',
          a: '150 por libro: 150 sopas en cada volumen de Sopa de Letras y 150 sudokus en Sudoku Vol. 1.',
        },
        {
          q: '¿Habrá más pasatiempos?',
          a: 'Esta sección está pensada para crecer. Por ahora estos son los títulos disponibles y se añadirán aquí los nuevos volúmenes cuando estén publicados.',
        },
        {
          q: '¿Cuál es mejor para regalar?',
          a: 'Cualquiera de los tres funciona como regalo práctico. Si dudas, una sopa de letras suele gustar a quien disfruta con palabras, y el sudoku a quien prefiere retos con números.',
        },
      ],
      otherHubsEyebrow: 'Sigue explorando',
      otherHubsTitle: 'Otras temáticas',
      ctaTitle: '¿Ya sabes cuál quieres?',
      ctaText:
        'Puedes ver los demás libros del catálogo o entrar en mi página de autor de Amazon para descubrir todos los títulos.',
      ctaAuthor: 'Visitar mi página de autor',
      ctaCatalog: 'Volver al catálogo',
      bookSingular: 'libro',
      bookPlural: 'libros',
    },
    en: {
      label: 'Puzzles',
      title: 'Large-print puzzles',
      metaTitle: 'Large-Print Puzzles: Word Searches & Sudoku | Jason Guerra',
      metaDescription:
        'Spanish-language word searches and sudoku in large print, with solutions. Three puzzle books to enjoy unhurried and give as gifts. Available on Amazon.',
      teaser: 'Large-print Spanish word searches and sudoku, with solutions, for unhurried fun or a practical gift.',
      heroEyebrow: 'Topic · Puzzles',
      lead:
        'Three Spanish-language puzzle books with large print and included solutions, made for unhurried enjoyment and screen-free time.',
      intro:
        'This is the puzzle collection as it stands today: two volumes of Sopa de Letras en Letra Grande and one Sudoku en Letra Grande. Each book includes 150 puzzles with solutions, so you can switch between words and numbers or pick the one that fits the person who will enjoy it. More titles will be added here as they are published.',
      highlights: [
        {
          title: 'Large print',
          text: 'Easy-to-read letters and numbers, so you can play at your own pace.',
        },
        {
          title: 'Solutions included',
          text: 'Check your answers and keep playing without getting stuck.',
        },
        {
          title: 'A practical gift',
          text: 'A simple option for mom, grandma, a friend, or yourself.',
        },
      ],
      bookKicker: 'Available now',
      bookHeading: 'The puzzle books',
      guideEyebrow: 'How to choose',
      guideTitle: 'Where should I start?',
      guideItems: [
        {
          title: 'If you like words',
          text: 'Start with Sopa de Letras en Letra Grande. Vol. 1 has 150 word searches on varied themes; Vol. 2 adds 150 brand-new ones in the same large print.',
        },
        {
          title: 'If you prefer numbers',
          text: 'Go for Sudoku en Letra Grande Vol. 1: 150 sudokus from easy to hard, with solutions. Sudoku needs no Spanish.',
        },
        {
          title: 'If you finished a volume',
          text: 'Continue with Sopa de Letras Vol. 2: 150 new puzzles, not a repeat of the first book.',
        },
      ],
      faqEyebrow: 'Frequently asked questions',
      faqTitle: 'Before you choose',
      faqs: [
        {
          q: 'Are the puzzles in English?',
          a: 'The word searches are in Spanish. Sudoku uses numbers, so it works regardless of language.',
        },
        {
          q: 'Do the books include solutions?',
          a: 'Yes. All three titles include solutions so you can check your answers.',
        },
        {
          q: 'How many puzzles are in each book?',
          a: '150 per book: 150 word searches in each Sopa de Letras volume and 150 sudokus in Sudoku Vol. 1.',
        },
        {
          q: 'Will there be more puzzle books?',
          a: 'This section is designed to grow. These are the titles available now, and new volumes will be added here once published.',
        },
        {
          q: 'Which one makes a good gift?',
          a: 'Any of the three works as a practical gift. If in doubt, word searches tend to please word lovers, while sudoku suits people who enjoy number challenges.',
        },
      ],
      otherHubsEyebrow: 'Keep exploring',
      otherHubsTitle: 'Other topics',
      ctaTitle: 'Know which one you want?',
      ctaText:
        'Browse the rest of the catalog or visit my Amazon author page to discover every title.',
      ctaAuthor: 'Visit my author page',
      ctaCatalog: 'Back to the catalog',
      bookSingular: 'book',
      bookPlural: 'books',
    },
  },
  humor: {
    es: {
      label: 'Humor y manuales',
      title: 'Humor cubano y Manuales del cubano',
      metaTitle: 'Humor cubano y Manuales del cubano | Jason Guerra',
      metaDescription:
        'Terapia de abuela y los cinco Manuales del cubano recién llegado (México, Canadá, Miami, España y Alemania): humor en español para reír. En Amazon.',
      teaser: 'Terapia de abuela y cinco manuales por país: humor cubano para reír y sobrevivir al recién llegado.',
      heroEyebrow: 'Temática · Humor y manuales',
      lead:
        'La Abuela Cuca y los recién llegados: seis libros de humor en español para reír con la familia, los trámites y la vida en otro país.',
      intro:
        'Esta es la línea de humor cubano del catálogo. Por un lado, Terapia de abuela reúne 101 sesiones con la única terapeuta que no cobra y siempre tiene razón. Por otro, los Manuales del cubano recién llegado acompañan a quien aterriza en México, Canadá, Miami, España o Alemania con 88 lecciones por país para sobrevivir a la burocracia, el clima y las costumbres sin perder el acento. Son libros para reír, no guías oficiales de trámites. El Manual de Alemania está disponible por ahora en ebook Kindle.',
      highlights: [
        {
          title: '101 sesiones de humor',
          text: 'Terapia de abuela: la abuela atiende sin cita, no cobra y siempre tiene razón.',
        },
        {
          title: 'Un Manual para tu país',
          text: 'México, Canadá, Miami, España o Alemania: elige el que te toca o el que te hace más gracia.',
        },
        {
          title: 'En español',
          text: 'Los seis títulos están escritos en español, con humor de Cuba y de la diáspora.',
        },
      ],
      bookKicker: 'La colección',
      bookHeading: 'Los libros de humor',
      guideEyebrow: 'Cómo elegir',
      guideTitle: '¿Por cuál empiezo?',
      guideItems: [
        {
          title: 'Si quieres empezar por la abuela',
          text: 'Terapia de abuela es el punto de partida natural: 101 sesiones breves de humor que puedes leer salteadas o en orden.',
        },
        {
          title: 'Si acabas de llegar a un país',
          text: 'Elige el Manual de tu destino. México, Canadá, Miami, España y Alemania tienen su propio volumen con 88 lecciones y chistes locales.',
        },
        {
          title: 'Si es para regalar',
          text: 'Terapia de abuela funciona como regalo casi universal; si la persona vive o va a vivir en otro país, añade el Manual correspondiente.',
        },
      ],
      faqEyebrow: 'Preguntas frecuentes',
      faqTitle: 'Antes de elegir',
      faqs: [
        {
          q: '¿Qué incluye Terapia de abuela?',
          a: '101 sesiones de humor con la abuela como terapeuta improvisada: la única que no cobra y siempre tiene razón.',
        },
        {
          q: '¿Los Manuales son guías migratorias?',
          a: 'No. Son libros de humor con lecciones y escenas sobre la vida del recién llegado. Para trámites, consulta siempre fuentes oficiales.',
        },
        {
          q: '¿Cuál Manual elijo?',
          a: 'El del país que te interesa: México, Canadá, Miami, España o Alemania. Cada uno tiene su propio contenido y sus 88 lecciones.',
        },
        {
          q: '¿Hay un Manual para Alemania?',
          a: 'Sí. Manual del cubano recién llegado a Alemania sigue el mismo formato de 88 lecciones y, por ahora, está disponible en ebook Kindle.',
        },
        {
          q: '¿Están en inglés?',
          a: 'No. Los seis libros de esta temática están en español.',
        },
        {
          q: '¿Puedo leerlos en cualquier orden?',
          a: 'Sí. Terapia de abuela es independiente de los Manuales, y cada Manual se centra en un país.',
        },
      ],
      otherHubsEyebrow: 'Sigue explorando',
      otherHubsTitle: 'Otras temáticas',
      ctaTitle: '¿Te apetece reír un rato?',
      ctaText:
        'Mira el resto del catálogo o entra en mi página de autor de Amazon para encontrar todos mis libros.',
      ctaAuthor: 'Visitar mi página de autor',
      ctaCatalog: 'Volver al catálogo',
      bookSingular: 'libro',
      bookPlural: 'libros',
    },
    en: {
      label: 'Cuban humor & guides',
      title: 'Cuban humor and newcomer guides',
      metaTitle: 'Cuban Humor & Newcomer Guides | Jason Guerra',
      metaDescription:
        'Terapia de abuela and five Manual del cubano recién llegado books (Mexico, Canada, Miami, Spain & Germany): Spanish-language humor. On Amazon.',
      teaser: 'Grandma therapy and five country guides: Cuban humor to laugh at family, paperwork, and starting over.',
      heroEyebrow: 'Topic · Cuban humor & guides',
      lead:
        'La Abuela Cuca and the newcomers: six Spanish-language humor books about family, bureaucracy, and life in a new country.',
      intro:
        'This is the Cuban humor side of the catalog. Terapia de abuela collects 101 sessions with the therapist who never charges and is always right. The Manual del cubano recién llegado series follows newcomers to Mexico, Canada, Miami, Spain, or Germany with 88 country-specific lessons on surviving paperwork, weather, and local customs with your accent intact. These are humor books, not official immigration or relocation guides. All six titles are written in Spanish. The Germany guide is currently available as a Kindle ebook.',
      highlights: [
        {
          title: '101 humor sessions',
          text: 'Terapia de abuela: the grandma who sees you without an appointment, never charges, and is always right.',
        },
        {
          title: 'One Manual per country',
          text: 'Mexico, Canada, Miami, Spain, or Germany: pick the destination that fits.',
        },
        {
          title: 'Written in Spanish',
          text: 'All six titles are in Spanish, with Cuban humor at home and abroad.',
        },
      ],
      bookKicker: 'The collection',
      bookHeading: 'The humor books',
      guideEyebrow: 'How to choose',
      guideTitle: 'Which one should I start with?',
      guideItems: [
        {
          title: 'Start with the grandma',
          text: 'Terapia de abuela is the natural entry point: 101 short humor sessions you can read in order or dip into.',
        },
        {
          title: 'Just arrived in a new country',
          text: 'Choose the Manual for your destination. Mexico, Canada, Miami, Spain, and Germany each have their own volume with 88 lessons and local jokes.',
        },
        {
          title: 'Buying it as a gift',
          text: 'Terapia de abuela works for almost anyone; if they live in, or are moving to, another country, add the matching Manual.',
        },
      ],
      faqEyebrow: 'Frequently asked questions',
      faqTitle: 'Before you choose',
      faqs: [
        {
          q: 'What is Terapia de abuela?',
          a: 'A Spanish-language humor book with 101 sessions featuring the grandma as an improvised therapist: the one who never charges and is always right.',
        },
        {
          q: 'Are the Manuals immigration guides?',
          a: 'No. They are humor books with lessons and scenes about a newcomer’s life. For official procedures, always check official sources.',
        },
        {
          q: 'Which Manual should I choose?',
          a: 'The one for the country you care about: Mexico, Canada, Miami, Spain, or Germany. Each has its own content and 88 lessons.',
        },
        {
          q: 'Is there a Manual for Germany?',
          a: 'Yes. Manual del cubano recién llegado a Alemania follows the same 88-lesson format and is currently available as a Kindle ebook.',
        },
        {
          q: 'Are these books available in English?',
          a: 'No. All six titles in this section are written in Spanish; this page describes them in English so you know what you are buying.',
        },
        {
          q: 'Can they be read in any order?',
          a: 'Yes. Terapia de abuela is standalone, and each Manual focuses on one country.',
        },
      ],
      otherHubsEyebrow: 'Keep exploring',
      otherHubsTitle: 'Other topics',
      ctaTitle: 'In the mood for a laugh?',
      ctaText: 'Browse the rest of the catalog or visit my Amazon author page to find all my books.',
      ctaAuthor: 'Visit my author page',
      ctaCatalog: 'Back to the catalog',
      bookSingular: 'book',
      bookPlural: 'books',
    },
  },
  learning: {
    es: {
      label: 'Idiomas y planificación',
      title: 'Idiomas, educación y planificación',
      metaTitle: 'Idiomas, educación y planificación | Jason Guerra',
      metaDescription:
        'Aprende inglés por tu cuenta, practica español con humor, planifica tus clases en una hora y organiza tu 2027 con un planner semanal. Cuatro libros en Amazon.',
      teaser: 'Inglés por tu cuenta, español para rumanos, planificación docente y una agenda para 2027.',
      heroEyebrow: 'Temática · Idiomas y planificación',
      lead:
        'Cuatro libros para aprender un idioma, enseñar mejor y organizar tu año: inglés, español, planificación docente y el planner 2027.',
      intro:
        'Esta temática reúne los títulos de idiomas y planificación. Learn English Like a Polyglot explica en español un método para aprender inglés por tu cuenta; Ce faci, asere? trabaja el español de España con humor para rumanos; Lesson Planning for Teachers propone un sistema semanal para planificar clases en aproximadamente una hora; y 2027 Weekly Planner organiza el año con metas, hábitos y presupuesto. Son libros independientes: elige el que responda a tu momento.',
      highlights: [
        {
          title: 'Aprender inglés',
          text: 'Input comprensible, chunks, phrasal verbs y shadowing, explicado en español.',
        },
        {
          title: 'Enseñar mejor',
          text: 'Un sistema semanal sencillo para planificar tus clases en aproximadamente una hora.',
        },
        {
          title: 'Organizar el año',
          text: 'Planner semanal y mensual de enero a diciembre de 2027, con metas, hábitos y presupuesto.',
        },
      ],
      bookKicker: 'Los títulos',
      bookHeading: 'Idiomas y planificación',
      guideEyebrow: 'Cómo elegir',
      guideTitle: '¿Cuál es para ti?',
      guideItems: [
        {
          title: 'Para aprender inglés por tu cuenta',
          text: 'Learn English Like a Polyglot: un método explicado en español para hispanohablantes que quieren estudiar por su cuenta.',
        },
        {
          title: 'Para rumanos en España',
          text: 'Ce faci, asere? trabaja el español de España con humor: falsos amigos, frases de bar y primeras citas.',
        },
        {
          title: 'Para docentes',
          text: 'Lesson Planning for Teachers: un sistema semanal para planificar tus clases en aproximadamente una hora.',
        },
        {
          title: 'Para empezar 2027 con orden',
          text: '2027 Weekly Planner: planificador fechado de enero a diciembre, con vistas semanales y mensuales, metas, hábitos y presupuesto.',
        },
      ],
      faqEyebrow: 'Preguntas frecuentes',
      faqTitle: 'Antes de elegir',
      faqs: [
        {
          q: '¿En qué idioma está cada libro?',
          a: 'Learn English Like a Polyglot está explicado en español para hispanohablantes; Ce faci, asere? trabaja el español de España para rumanos; Lesson Planning for Teachers y 2027 Weekly Planner están en inglés.',
        },
        {
          q: '¿Learn English Like a Polyglot sirve para cualquier nivel?',
          a: 'El libro se centra en input comprensible, chunks, phrasal verbs y shadowing, explicado en español para hispanohablantes.',
        },
        {
          q: '¿Lesson Planning for Teachers está en inglés?',
          a: 'Sí. Es un sistema de planificación semanal para docentes, escrito en inglés.',
        },
        {
          q: '¿El planner es para 2027?',
          a: 'Sí. Está fechado de enero a diciembre de 2027 y combina vistas semanales y mensuales con páginas de metas, hábitos y presupuesto.',
        },
      ],
      otherHubsEyebrow: 'Sigue explorando',
      otherHubsTitle: 'Otras temáticas',
      ctaTitle: '¿Listo para aprender u organizarte?',
      ctaText:
        'Explora el resto del catálogo o visita mi página de autor en Amazon para ver todos los títulos disponibles.',
      ctaAuthor: 'Visitar mi página de autor',
      ctaCatalog: 'Volver al catálogo',
      bookSingular: 'libro',
      bookPlural: 'libros',
    },
    en: {
      label: 'Languages & planning',
      title: 'Languages, education, and planning',
      metaTitle: 'Languages, Education & Planning Books | Jason Guerra',
      metaDescription:
        'Learn English on your own, practice everyday Spanish, plan your lessons in an hour, and organize 2027 with a weekly planner. Four books on Amazon.',
      teaser: 'English for Spanish speakers, Spanish for Romanians, teacher lesson planning, and a 2027 weekly planner.',
      heroEyebrow: 'Topic · Languages & planning',
      lead: 'Four books to learn a language, teach with less stress, and organize your year.',
      intro:
        'This section brings together the language and planning titles. Learn English Like a Polyglot explains an English self-study method in Spanish; Ce faci, asere? teaches everyday Spanish from Spain with humor for Romanian speakers; Lesson Planning for Teachers offers a simple weekly system for planning lessons in about an hour; and the 2027 Weekly Planner organizes the year with goals, habits, and budget pages. The books are standalone: choose the one that matches your moment.',
      highlights: [
        {
          title: 'Learn English',
          text: 'Comprehensible input, chunks, phrasal verbs, and shadowing, explained in Spanish.',
        },
        {
          title: 'Teach better',
          text: 'A simple weekly system for planning your lessons in about an hour.',
        },
        {
          title: 'Plan your year',
          text: 'Dated weekly and monthly planner from January to December 2027, with goals, habits, and budget pages.',
        },
      ],
      bookKicker: 'The titles',
      bookHeading: 'Languages and planning',
      guideEyebrow: 'How to choose',
      guideTitle: 'Which one is for you?',
      guideItems: [
        {
          title: 'For learning English on your own',
          text: 'Learn English Like a Polyglot: a method explained in Spanish for Spanish speakers who want to study on their own.',
        },
        {
          title: 'For Romanian speakers in Spain',
          text: 'Ce faci, asere? teaches everyday Spanish from Spain with humor: false friends, bar phrases, and first dates.',
        },
        {
          title: 'For teachers',
          text: 'Lesson Planning for Teachers: a weekly system for planning your lessons in about an hour.',
        },
        {
          title: 'For getting 2027 in order',
          text: '2027 Weekly Planner: dated January to December, with weekly and monthly views, goals, habits, and budget pages.',
        },
      ],
      faqEyebrow: 'Frequently asked questions',
      faqTitle: 'Before you choose',
      faqs: [
        {
          q: 'What language is each book in?',
          a: 'Learn English Like a Polyglot is explained in Spanish for Spanish speakers; Ce faci, asere? teaches Spanish from Spain to Romanian speakers; Lesson Planning for Teachers and the 2027 Weekly Planner are in English.',
        },
        {
          q: 'Is Learn English Like a Polyglot for beginners?',
          a: 'The book focuses on comprehensible input, chunks, phrasal verbs, and shadowing, explained in Spanish for Spanish speakers.',
        },
        {
          q: 'Is Lesson Planning for Teachers in English?',
          a: 'Yes. It is a weekly planning system for teachers, written in English.',
        },
        {
          q: 'Is the planner dated for 2027?',
          a: 'Yes. It runs from January to December 2027 and combines weekly and monthly views with goals, habits, and budget pages.',
        },
      ],
      otherHubsEyebrow: 'Keep exploring',
      otherHubsTitle: 'Other topics',
      ctaTitle: 'Ready to learn or get organized?',
      ctaText:
        'Explore the rest of the catalog or visit my Amazon author page to see every available title.',
      ctaAuthor: 'Visit my author page',
      ctaCatalog: 'Back to the catalog',
      bookSingular: 'book',
      bookPlural: 'books',
    },
  },
  kids: {
    es: {
      label: 'Cuentos infantiles',
      title: 'Cuentos infantiles en inglés',
      metaTitle: 'Cuentos infantiles en inglés: Leo Bolt y Nova | Jason Guerra',
      metaDescription:
        'Dos cuentos infantiles en inglés para leer con niños: Leo Bolt and the Stolen Sun y Nova and the Night That Forgot to End. Aventuras y superhéroes en Amazon.',
      teaser: 'Dos cuentos en inglés para leer con niños: Leo Bolt persigue al ladrón del sol y Nova busca el amanecer.',
      heroEyebrow: 'Temática · Cuentos infantiles',
      lead:
        'Dos cuentos infantiles en inglés para la hora de dormir, la lectura en familia o una actividad en clase.',
      intro:
        'Esta temática reúne los cuentos infantiles en inglés del catálogo. Leo Bolt and the Stolen Sun sigue a Leo en una aventura de superhéroes tras el ladrón que se llevó el sol. Nova and the Night That Forgot to End es un cuento para dormir en el que la noche se olvida de terminar y Nova sale a buscar el amanecer. Son dos historias independientes, para compartir en voz alta o para la hora del cuento.',
      highlights: [
        {
          title: 'En inglés',
          text: 'Dos cuentos infantiles escritos en inglés, con aventuras de superhéroes.',
        },
        {
          title: 'Para leer juntos',
          text: 'Ideas para la hora de dormir, la lectura en familia o una actividad de clase.',
        },
        {
          title: 'Dos aventuras distintas',
          text: 'El sol robado y una noche interminable: elige la historia según el momento.',
        },
      ],
      bookKicker: 'Los cuentos',
      bookHeading: 'Cuentos en inglés',
      guideEyebrow: 'Cómo elegir',
      guideTitle: '¿Leo o Nova?',
      guideItems: [
        {
          title: 'Leo Bolt and the Stolen Sun',
          text: 'Una aventura de superhéroes en la que Leo persigue al ladrón que robó el sol.',
        },
        {
          title: 'Nova and the Night That Forgot to End',
          text: 'Un cuento de superhéroes para dormir: la noche se olvida de terminar y Nova busca el amanecer.',
        },
        {
          title: 'Si buscas para clase',
          text: 'Los dos se pueden leer en voz alta en casa o en clase; elige el que más llame la atención del grupo.',
        },
      ],
      faqEyebrow: 'Preguntas frecuentes',
      faqTitle: 'Antes de elegir',
      faqs: [
        {
          q: '¿Los cuentos están en inglés?',
          a: 'Sí, los dos títulos están escritos en inglés.',
        },
        {
          q: '¿Para qué edades son?',
          a: 'Son cuentos infantiles de superhéroes. La edad adecuada depende de cada niño y de cómo se lea el cuento; si tienes dudas, empieza leyéndolo en voz alta y adáptalo a su ritmo.',
        },
        {
          q: '¿Son historias independientes?',
          a: 'Sí. Leo Bolt y Nova protagonizan aventuras separadas; puedes leerlos en cualquier orden.',
        },
        {
          q: '¿Se pueden usar en clase?',
          a: 'Sí. Son cuentos en inglés que se pueden leer en voz alta y usar como punto de partida para conversar.',
        },
      ],
      otherHubsEyebrow: 'Sigue explorando',
      otherHubsTitle: 'Otras temáticas',
      ctaTitle: '¿Buscas un cuento para leer juntos?',
      ctaText:
        'Mira el resto del catálogo o visita mi página de autor en Amazon para descubrir todos los títulos.',
      ctaAuthor: 'Visitar mi página de autor',
      ctaCatalog: 'Volver al catálogo',
      bookSingular: 'libro',
      bookPlural: 'libros',
    },
    en: {
      label: 'Kids’ books',
      title: 'English stories for kids',
      metaTitle: 'English Stories for Kids: Leo Bolt & Nova | Jason Guerra',
      metaDescription:
        'Two English stories to read with kids: Leo Bolt and the Stolen Sun and Nova and the Night That Forgot to End. Superhero adventures for bedtime or class.',
      teaser: 'Two English stories to read with kids: Leo Bolt chases the sun thief, and Nova goes looking for morning.',
      heroEyebrow: 'Topic · Kids’ books',
      lead: 'Two children’s stories in English for bedtime, family reading, or story time in class.',
      intro:
        'This section collects the English-language books for kids. Leo Bolt and the Stolen Sun follows Leo on a superhero adventure after the thief who stole the sun. Nova and the Night That Forgot to End is a bedtime superhero story: the night forgets to end, and Nova sets out to find morning. The two books are standalone stories, ready to read aloud or share at story time.',
      highlights: [
        {
          title: 'In English',
          text: 'Two children’s stories written in English, with superhero adventures.',
        },
        {
          title: 'Read together',
          text: 'For bedtime, family reading, or a classroom activity.',
        },
        {
          title: 'Two different adventures',
          text: 'A stolen sun and an endless night: pick the story that fits the moment.',
        },
      ],
      bookKicker: 'The stories',
      bookHeading: 'Kids’ books in English',
      guideEyebrow: 'How to choose',
      guideTitle: 'Leo or Nova?',
      guideItems: [
        {
          title: 'Leo Bolt and the Stolen Sun',
          text: 'A superhero adventure in which Leo chases the thief who stole the sun.',
        },
        {
          title: 'Nova and the Night That Forgot to End',
          text: 'A bedtime superhero story: the night forgets to end, and Nova goes looking for morning.',
        },
        {
          title: 'For the classroom',
          text: 'Both books work as read-alouds at home or in class; pick the one that best fits the group.',
        },
      ],
      faqEyebrow: 'Frequently asked questions',
      faqTitle: 'Before you choose',
      faqs: [
        {
          q: 'Are the stories in English?',
          a: 'Yes, both titles are written in English.',
        },
        {
          q: 'What ages are they for?',
          a: 'These are superhero stories for kids. The right age depends on each child and on how the story is read; if in doubt, start by reading it aloud and adapt it to their pace.',
        },
        {
          q: 'Are they standalone stories?',
          a: 'Yes. Leo Bolt and Nova star in separate adventures; you can read them in any order.',
        },
        {
          q: 'Can they be used in class?',
          a: 'Yes. These English stories can be read aloud and used as a starting point for conversation.',
        },
      ],
      otherHubsEyebrow: 'Keep exploring',
      otherHubsTitle: 'Other topics',
      ctaTitle: 'Looking for a story to read together?',
      ctaText: 'Browse the rest of the catalog or visit my Amazon author page to discover every title.',
      ctaAuthor: 'Visit my author page',
      ctaCatalog: 'Back to the catalog',
      bookSingular: 'book',
      bookPlural: 'books',
    },
  },
  speech: {
    es: {
      label: 'Logopedia',
      title: 'Cuadernos de Logopedia en español',
      metaTitle: 'Cuadernos de Logopedia en español | Zelma Carballo Torres',
      metaDescription:
        'Cuadernos de logopedia en español de Zelma del Carmen Carballo Torres: afasia, dislexia infantil y estimulación cognitiva para mayores. En Amazon.',
      teaser:
        'Tres cuadernos de logopedia en español: afasia para adultos, dislexia infantil y estimulación cognitiva para mayores.',
      heroEyebrow: 'Temática · Logopedia',
      lead:
        'Tres cuadernos de ejercicios en español, creados por la logopeda Zelma del Carmen Carballo Torres para practicar en casa y en consulta: afasia, dislexia infantil y estimulación cognitiva.',
      intro:
        'Esta temática reúne los Cuadernos de Logopedia de Zelma del Carmen Carballo Torres, logopeda. Cuaderno de Afasia para Adultos propone ejercicios de lenguaje en letra grande después de un ictus o derrame cerebral. Cuaderno de Dislexia para Niños reúne actividades de conciencia fonológica, lectura fluida y escritura para niños de 6 a 10 años. Estimulación Cognitiva y Memoria para Mayores ofrece más de 100 actividades en letra grande de memoria, atención, lenguaje y cálculo. Son materiales de práctica: no sustituyen la evaluación, el diagnóstico ni el tratamiento de un profesional sanitario.',
      highlights: [
        {
          title: 'Tres cuadernos, tres etapas',
          text: 'Afasia para adultos, dislexia infantil de 6 a 10 años y estimulación cognitiva para mayores.',
        },
        {
          title: 'Letra grande y soluciones',
          text: 'Los tres cuadernos incluyen soluciones para comprobar las respuestas y están pensados para practicar con calma.',
        },
        {
          title: 'Creados por una logopeda',
          text: 'Zelma del Carmen Carballo Torres, logopeda, firma los tres cuadernos.',
        },
      ],
      bookKicker: 'Los cuadernos',
      bookHeading: 'Cuadernos de Logopedia',
      guideEyebrow: 'Cómo elegir',
      guideTitle: '¿Qué cuaderno necesitas?',
      guideItems: [
        {
          title: 'Para adultos después de un ictus',
          text: 'Cuaderno de Afasia para Adultos: ejercicios de lenguaje en letra grande, organizados en tres niveles, para practicar en casa como complemento a la terapia.',
        },
        {
          title: 'Para niños de 6 a 10 años',
          text: 'Cuaderno de Dislexia para Niños: ocho unidades con conciencia fonológica, lectura fluida y escritura; disponible en tapa blanda y ebook.',
        },
        {
          title: 'Para mayores',
          text: 'Estimulación Cognitiva y Memoria para Mayores: más de 100 actividades en letra grande de memoria, atención, lenguaje y cálculo, con soluciones.',
        },
        {
          title: 'Antes de empezar',
          text: 'Estos cuadernos son materiales de práctica. Consulta con un profesional sanitario o de logopedia cómo integrarlos en el plan de cada persona.',
        },
      ],
      faqEyebrow: 'Preguntas frecuentes',
      faqTitle: 'Antes de elegir',
      faqs: [
        {
          q: '¿Qué es la colección Cuadernos de Logopedia?',
          a: 'Son tres cuadernos de ejercicios en español firmados por la logopeda Zelma del Carmen Carballo Torres: afasia, dislexia infantil y estimulación cognitiva.',
        },
        {
          q: '¿Sustituyen la terapia de logopedia?',
          a: 'No. Son herramientas de práctica y no sustituyen la evaluación, el diagnóstico ni el tratamiento de un profesional sanitario.',
        },
        {
          q: '¿En qué idioma están?',
          a: 'Los tres cuadernos están escritos en español.',
        },
        {
          q: '¿En qué formatos están disponibles?',
          a: 'El Cuaderno de Dislexia para Niños está disponible en tapa blanda y ebook; el de Estimulación Cognitiva y Memoria para Mayores, en tapa blanda. Consulta la ficha de Amazon para ver los formatos disponibles.',
        },
        {
          q: '¿Dónde puedo comprarlos?',
          a: 'En Amazon; el botón «Ver en Amazon» de cada cuaderno te lleva a su ficha.',
        },
      ],
      otherHubsEyebrow: 'Sigue explorando',
      otherHubsTitle: 'Otras temáticas',
      ctaTitle: '¿Buscas un cuaderno de logopedia?',
      ctaText:
        'Mira los tres cuadernos en Amazon o vuelve al catálogo completo para explorar otras temáticas.',
      ctaAuthor: 'Visitar mi página de autor',
      ctaCatalog: 'Volver al catálogo',
      bookSingular: 'cuaderno',
      bookPlural: 'cuadernos',
    },
    en: {
      label: 'Speech therapy',
      title: 'Speech therapy workbooks in Spanish',
      metaTitle: 'Spanish Speech Therapy Workbooks | Zelma Carballo Torres',
      metaDescription:
        'Spanish speech therapy workbooks by Zelma del Carmen Carballo Torres: aphasia, childhood dyslexia, and cognitive stimulation for older adults. On Amazon.',
      teaser:
        'Three Spanish-language speech therapy workbooks: aphasia for adults, childhood dyslexia, and cognitive stimulation for older adults.',
      heroEyebrow: 'Topic · Speech therapy',
      lead:
        'Three exercise workbooks in Spanish by speech therapist Zelma del Carmen Carballo Torres, designed for practice at home and alongside professional care: aphasia, childhood dyslexia, and cognitive stimulation.',
      intro:
        'This section brings together the Cuadernos de Logopedia by Zelma del Carmen Carballo Torres, a speech therapist. Cuaderno de Afasia para Adultos offers large-print language exercises for practice after a stroke. Cuaderno de Dislexia para Niños gathers phonological awareness, reading fluency, and writing activities for children aged 6 to 10. Estimulación Cognitiva y Memoria para Mayores offers more than 100 large-print activities covering memory, attention, language, and calculation. These are practice materials: they do not replace assessment, diagnosis, or treatment by a healthcare professional.',
      highlights: [
        {
          title: 'Three workbooks, three stages',
          text: 'Aphasia for adults, dyslexia for children aged 6 to 10, and cognitive stimulation for older adults.',
        },
        {
          title: 'Large print and solutions',
          text: 'All three workbooks include solutions so you can check your answers; they are designed for calm, unhurried practice.',
        },
        {
          title: 'Written by a speech therapist',
          text: 'Zelma del Carmen Carballo Torres, a speech therapist, is the author of all three workbooks.',
        },
      ],
      bookKicker: 'The workbooks',
      bookHeading: 'Cuadernos de Logopedia',
      guideEyebrow: 'How to choose',
      guideTitle: 'Which workbook do you need?',
      guideItems: [
        {
          title: 'For adults after a stroke',
          text: 'Cuaderno de Afasia para Adultos: large-print language exercises organized into three levels, for practice at home alongside therapy.',
        },
        {
          title: 'For children aged 6 to 10',
          text: 'Cuaderno de Dislexia para Niños: eight units covering phonological awareness, reading fluency, and writing; available in paperback and ebook.',
        },
        {
          title: 'For older adults',
          text: 'Estimulación Cognitiva y Memoria para Mayores: more than 100 large-print activities covering memory, attention, language, and calculation, with solutions.',
        },
        {
          title: 'Before you start',
          text: 'These workbooks are practice materials. Ask a healthcare or speech-language professional how to integrate them into each person’s plan.',
        },
      ],
      faqEyebrow: 'Frequently asked questions',
      faqTitle: 'Before you choose',
      faqs: [
        {
          q: 'What is the Cuadernos de Logopedia series?',
          a: 'Three Spanish-language exercise workbooks by speech therapist Zelma del Carmen Carballo Torres: aphasia, childhood dyslexia, and cognitive stimulation.',
        },
        {
          q: 'Do they replace speech therapy?',
          a: 'No. They are practice tools and do not replace assessment, diagnosis, or treatment by a healthcare professional.',
        },
        {
          q: 'What language are they in?',
          a: 'All three workbooks are written in Spanish.',
        },
        {
          q: 'What formats are available?',
          a: 'Cuaderno de Dislexia para Niños is available in paperback and ebook, and Estimulación Cognitiva y Memoria para Mayores is available in paperback. Check each Amazon listing for current formats.',
        },
        {
          q: 'Where can I buy them?',
          a: 'On Amazon; each “View on Amazon” button opens its product page.',
        },
      ],
      otherHubsEyebrow: 'Keep exploring',
      otherHubsTitle: 'Other topics',
      ctaTitle: 'Looking for a speech therapy workbook?',
      ctaText:
        'View the three workbooks on Amazon or go back to the full catalog to explore other topics.',
      ctaAuthor: 'Visit my author page',
      ctaCatalog: 'Back to the catalog',
      bookSingular: 'workbook',
      bookPlural: 'workbooks',
    },
  },
};
