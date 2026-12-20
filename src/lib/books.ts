import type { ImageMetadata } from 'astro';
import type { Lang } from './i18n';

import terapiaCover from '../assets/covers/terapia-abuela.jpg';
import manualMexicoCover from '../assets/covers/manual-mexico.jpg';
import manualCanadaCover from '../assets/covers/manual-canada.jpg';
import manualMiamiCover from '../assets/covers/manual-miami.jpg';
import manualEspanaCover from '../assets/covers/manual-espana.jpg';
import manualAlemaniaCover from '../assets/covers/manual-alemania.jpg';
import sopaVol1Cover from '../assets/covers/sopa-vol1.jpg';
import sopaVol2Cover from '../assets/covers/sopa-vol2.jpg';
import sudokuVol1Cover from '../assets/covers/sudoku-vol1.jpg';
import polyglotCover from '../assets/covers/learn-english-polyglot.jpg';
import ceFaciCover from '../assets/covers/ce-faci-asere.jpg';
import lessonPlanningCover from '../assets/covers/lesson-planning.jpg';
import weeklyPlannerCover from '../assets/covers/planner-2027-weekly.jpg';
import leoCover from '../assets/covers/leo-bolt.jpg';
import novaCover from '../assets/covers/nova-night.jpg';
import afasiaCover from '../assets/covers/cuaderno-afasia.jpg';
import dislexiaCover from '../assets/covers/cuaderno-dislexia.jpg';
import estimulacionCover from '../assets/covers/estimulacion-cognitiva.jpg';

export type Category =
  | 'humor'
  | 'puzzles'
  | 'languages'
  | 'education'
  | 'planners'
  | 'children'
  | 'speech';

export const CATEGORY_ORDER: Category[] = [
  'humor',
  'puzzles',
  'languages',
  'education',
  'planners',
  'children',
  'speech',
];

export interface Book {
  id: string;
  title: string;
  volume?: string;
  author?: string;
  category: Category;
  language: Lang;
  cover: ImageMetadata;
  blurb: Record<Lang, string>;
  url: string;
  linkKind: 'amazon' | 'books2read';
}

export const AUTHOR_PAGE = 'https://www.amazon.com/author/jasonguerra';

export const books: Book[] = [
  {
    id: 'terapia-abuela',
    title: 'Terapia de abuela',
    category: 'humor',
    language: 'es',
    cover: terapiaCover,
    blurb: {
      es: '101 sesiones de humor con la única terapeuta que no cobra y siempre tiene razón.',
      en: '101 sessions of Cuban-grandma humor with the therapist who never charges and is always right.',
    },
    url: 'https://books2read.com/terapiadeabuela',
    linkKind: 'books2read',
  },
  {
    id: 'manual-mexico',
    title: 'Manual del cubano recién llegado a México',
    category: 'humor',
    language: 'es',
    cover: manualMexicoCover,
    blurb: {
      es: '88 lecciones para sobrevivir a la COMAR, al chile y al «ahorita» sin perder el acento.',
      en: '88 lessons to survive Mexican paperwork, the chile, and the famous «ahorita» — accent intact.',
    },
    url: 'https://books2read.com/manualmexico',
    linkKind: 'books2read',
  },
  {
    id: 'manual-canada',
    title: 'Manual del cubano recién llegado a Canadá',
    category: 'humor',
    language: 'es',
    cover: manualCanadaCover,
    blurb: {
      es: '88 lecciones para sobrevivir al invierno, al francés y al «sorry» sin perder el acento.',
      en: '88 lessons to survive the winter, the French, and the Canadian «sorry» — accent intact.',
    },
    url: 'https://books2read.com/manualcanada',
    linkKind: 'books2read',
  },
  {
    id: 'manual-miami',
    title: 'Manual del cubano recién llegado a Miami',
    category: 'humor',
    language: 'es',
    cover: manualMiamiCover,
    blurb: {
      es: '88 lecciones para sobrevivir al crédito, los taxes y el aire acondicionado sin perder el acento.',
      en: '88 lessons to survive credit, taxes, and the air conditioning — accent intact.',
    },
    url: 'https://books2read.com/manualmiami',
    linkKind: 'books2read',
  },
  {
    id: 'manual-espana',
    title: 'Manual del cubano recién llegado a España',
    category: 'humor',
    language: 'es',
    cover: manualEspanaCover,
    blurb: {
      es: '88 lecciones para sobrevivir al NIE, al frío y a la cena a las diez sin perder el acento.',
      en: '88 lessons to survive the NIE, the cold, and dinner at ten — accent intact.',
    },
    url: 'https://books2read.com/manualespana',
    linkKind: 'books2read',
  },
  {
    id: 'manual-alemania',
    title: 'Manual del cubano recién llegado a Alemania',
    category: 'humor',
    language: 'es',
    cover: manualAlemaniaCover,
    blurb: {
      es: '88 lecciones para sobrevivir al alemán, al Termin y al domingo cerrado sin perder el acento.',
      en: '88 lessons to survive the German language, the Termin, and closed Sundays — accent intact.',
    },
    url: 'https://www.amazon.com/dp/B0HX1LK13Z',
    linkKind: 'amazon',
  },
  {
    id: 'sopa-vol1',
    title: 'Sopa de Letras en Letra Grande',
    volume: 'Vol. 1',
    category: 'puzzles',
    language: 'es',
    cover: sopaVol1Cover,
    blurb: {
      es: '150 sopas de letras de temas variados, con soluciones y letra grande para disfrutar sin prisa.',
      en: '150 large-print Spanish word searches on varied themes, with solutions.',
    },
    url: 'https://www.amazon.com/dp/B0HR76PPTV',
    linkKind: 'amazon',
  },
  {
    id: 'sopa-vol2',
    title: 'Sopa de Letras en Letra Grande',
    volume: 'Vol. 2',
    category: 'puzzles',
    language: 'es',
    cover: sopaVol2Cover,
    blurb: {
      es: '150 sopas nuevas de temas variados, con soluciones y la misma letra grande del Vol. 1.',
      en: '150 brand-new large-print Spanish word searches on varied themes, with solutions.',
    },
    url: 'https://www.amazon.com/dp/B0HT8CVHVF',
    linkKind: 'amazon',
  },
  {
    id: 'sudoku-vol1',
    title: 'Sudoku en Letra Grande',
    volume: 'Vol. 1',
    category: 'puzzles',
    language: 'es',
    cover: sudokuVol1Cover,
    blurb: {
      es: '150 sudokus de nivel fácil, medio y difícil, con números grandes y soluciones.',
      en: '150 large-print sudokus from easy to hard, with solutions.',
    },
    url: 'https://www.amazon.com/dp/B0HVY1R8T4',
    linkKind: 'amazon',
  },
  {
    id: 'english-polyglot',
    title: 'Learn English Like a Polyglot',
    category: 'languages',
    language: 'es',
    cover: polyglotCover,
    blurb: {
      es: 'Aprende inglés por tu cuenta: input comprensible, chunks, phrasal verbs y shadowing, explicado en español.',
      en: 'Learn English on your own: comprehensible input, chunks, phrasal verbs, and shadowing for Spanish speakers.',
    },
    url: 'https://www.amazon.com/dp/B0HVY266R5',
    linkKind: 'amazon',
  },
  {
    id: 'ce-faci-asere',
    title: 'Ce faci, asere?',
    category: 'languages',
    language: 'es',
    cover: ceFaciCover,
    blurb: {
      es: 'Español de España con humor para rumanos: falsos amigos, frases de bar y primera cita.',
      en: 'Everyday Spanish from Spain with humor for Romanian speakers: false friends, bar phrases, and first dates.',
    },
    url: 'https://www.amazon.es/dp/B0HV5BSYJ9',
    linkKind: 'amazon',
  },
  {
    id: 'lesson-planning',
    title: 'Lesson Planning for Teachers',
    category: 'education',
    language: 'en',
    cover: lessonPlanningCover,
    blurb: {
      es: 'Un sistema semanal sencillo para planificar tus clases en aproximadamente una hora.',
      en: 'A simple weekly system for planning your lessons in about an hour.',
    },
    url: 'https://www.amazon.com/dp/B0HRS55L4D',
    linkKind: 'amazon',
  },
  {
    id: 'weekly-planner-2027',
    title: '2027 Weekly Planner',
    category: 'planners',
    language: 'en',
    cover: weeklyPlannerCover,
    blurb: {
      es: 'Planificador semanal y mensual de enero a diciembre, con metas, hábitos y presupuesto.',
      en: 'Dated weekly and monthly planner from January to December, with goals and budget pages.',
    },
    url: 'https://www.amazon.com/dp/B0HRSRDPLW',
    linkKind: 'amazon',
  },
  {
    id: 'leo-bolt',
    title: 'Leo Bolt and the Stolen Sun',
    category: 'children',
    language: 'en',
    cover: leoCover,
    blurb: {
      es: 'Un cuento infantil en inglés: Leo Bolt persigue al ladrón del sol en una aventura de superhéroes.',
      en: 'A superhero storybook for kids: Leo Bolt sets off after the thief who stole the sun.',
    },
    url: 'https://www.amazon.com/dp/B0HR7T3LDP',
    linkKind: 'amazon',
  },
  {
    id: 'nova-night',
    title: 'Nova and the Night That Forgot to End',
    category: 'children',
    language: 'en',
    cover: novaCover,
    blurb: {
      es: 'Un cuento infantil en inglés para dormir: la noche se olvidó de terminar y Nova va a buscarla.',
      en: 'A superhero bedtime story: the night forgot to end, and Nova goes looking for morning.',
    },
    url: 'https://www.amazon.com/dp/B0HRG3QSFV',
    linkKind: 'amazon',
  },
  {
    id: 'cuaderno-afasia',
    title: 'Cuaderno de Afasia para Adultos',
    author: 'Zelma del Carmen Carballo Torres',
    category: 'speech',
    language: 'es',
    cover: afasiaCover,
    blurb: {
      es: 'Ejercicios de lenguaje en letra grande para practicar en casa después de un ictus o derrame cerebral.',
      en: 'Large-print Spanish language exercises to practice at home after a stroke.',
    },
    url: 'https://books2read.com/afasia',
    linkKind: 'books2read',
  },
  {
    id: 'cuaderno-dislexia',
    title: 'Cuaderno de Dislexia para Niños',
    author: 'Zelma del Carmen Carballo Torres',
    category: 'speech',
    language: 'es',
    cover: dislexiaCover,
    blurb: {
      es: 'Actividades de conciencia fonológica, lectura fluida y escritura para practicar en casa y en la escuela. También en ebook.',
      en: 'Phonological awareness, reading fluency, and writing activities to practice at home and at school. Also available as an ebook.',
    },
    url: 'https://www.amazon.com/dp/B0HX1CXX6K',
    linkKind: 'amazon',
  },
  {
    id: 'estimulacion-cognitiva',
    title: 'Estimulación Cognitiva y Memoria para Mayores',
    author: 'Zelma del Carmen Carballo Torres',
    category: 'speech',
    language: 'es',
    cover: estimulacionCover,
    blurb: {
      es: 'Más de 100 actividades en letra grande de memoria, atención, lenguaje y cálculo, con soluciones.',
      en: 'More than 100 large-print activities covering memory, attention, language, and calculation, with solutions.',
    },
    url: 'https://www.amazon.com/dp/B0HX1879F1',
    linkKind: 'amazon',
  },
];

export const bookCount = books.length;

export function bookDisplayTitle(book: Book): string {
  return book.volume ? `${book.title} (${book.volume})` : book.title;
}
