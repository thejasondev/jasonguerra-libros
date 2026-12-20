import { books, type Book, type Category } from './books';

export type HubId = 'puzzles' | 'humor' | 'learning' | 'kids' | 'speech';

export interface HubDef {
  id: HubId;
  esSegment: string;
  enSegment: string;
  esPath: string;
  enPath: string;
  categories: Category[];
}

export const HUBS: HubDef[] = [
  {
    id: 'puzzles',
    esSegment: 'pasatiempos',
    enSegment: 'puzzles',
    esPath: '/pasatiempos/',
    enPath: '/en/puzzles/',
    categories: ['puzzles'],
  },
  {
    id: 'humor',
    esSegment: 'humor-cubano',
    enSegment: 'cuban-humor',
    esPath: '/humor-cubano/',
    enPath: '/en/cuban-humor/',
    categories: ['humor'],
  },
  {
    id: 'learning',
    esSegment: 'idiomas-y-planificacion',
    enSegment: 'languages-and-planning',
    esPath: '/idiomas-y-planificacion/',
    enPath: '/en/languages-and-planning/',
    categories: ['languages', 'education', 'planners'],
  },
  {
    id: 'kids',
    esSegment: 'cuentos-en-ingles',
    enSegment: 'kids-books',
    esPath: '/cuentos-en-ingles/',
    enPath: '/en/kids-books/',
    categories: ['children'],
  },
  {
    id: 'speech',
    esSegment: 'logopedia',
    enSegment: 'speech-therapy',
    esPath: '/logopedia/',
    enPath: '/en/speech-therapy/',
    categories: ['speech'],
  },
];

const CATEGORY_TO_HUB: Record<Category, HubId> = {
  puzzles: 'puzzles',
  humor: 'humor',
  languages: 'learning',
  education: 'learning',
  planners: 'learning',
  children: 'kids',
  speech: 'speech',
};

export function getHub(id: HubId): HubDef {
  const hub = HUBS.find((item) => item.id === id);
  if (!hub) throw new Error(`Unknown hub: ${id}`);
  return hub;
}

export function hubForCategory(category: Category): HubDef {
  return getHub(CATEGORY_TO_HUB[category]);
}

export function hubPath(hub: HubDef, lang: 'es' | 'en'): string {
  return lang === 'es' ? hub.esPath : hub.enPath;
}

export function booksForHub(hub: HubDef, bookList: Book[] = books): Book[] {
  return bookList.filter((book) => hub.categories.includes(book.category));
}
