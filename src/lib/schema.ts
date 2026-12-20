import { AUTHOR_PAGE, bookDisplayTitle, books } from './books';
import { booksForHub, type HubDef } from './hubs';
import { hubCopy } from './hubContent';
import { copy, type Lang } from './i18n';

export function buildHomeSchema(lang: Lang, site: URL) {
  const c = copy[lang];
  const base = site.href.replace(/\/$/, '');
  const pagePath = lang === 'es' ? '/' : '/en/';
  const pageUrl = new URL(pagePath, site).href;
  const personId = `${base}/#person`;
  const websiteId = `${base}/#website`;

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: 'Jason Guerra Gutierrez',
    url: `${base}/`,
    image: {
      '@type': 'ImageObject',
      url: `${base}/icon-512.png`,
      width: 512,
      height: 512,
    },
    jobTitle: lang === 'es' ? 'Autor' : 'Author',
    description: c.seo.bio,
    knowsLanguage: ['es', 'en'],
    sameAs: [AUTHOR_PAGE],
  };

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${base}/`,
    name: c.seo.siteName,
    inLanguage: c.htmlLang,
    publisher: { '@id': personId },
  };

  const bookList = {
    '@type': 'ItemList',
    '@id': `${pageUrl}#books`,
    name: c.seo.listName,
    numberOfItems: books.length,
    itemListElement: books.map((book, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Book',
        name: bookDisplayTitle(book),
        url: book.url,
        inLanguage: book.language,
        genre: c.categories[book.category],
        author: book.author ? { '@type': 'Person', name: book.author } : { '@id': personId },
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [person, website, bookList],
  };
}

export function buildHubSchema(lang: Lang, hub: HubDef, site: URL) {
  const hc = hubCopy[hub.id][lang];
  const c = copy[lang];
  const base = site.href.replace(/\/$/, '');
  const homePath = lang === 'es' ? '/' : '/en/';
  const pagePath = lang === 'es' ? hub.esPath : hub.enPath;
  const pageUrl = new URL(pagePath, site).href;
  const homeUrl = new URL(homePath, site).href;
  const hubBooks = booksForHub(hub);

  const itemList = {
    '@type': 'ItemList',
    '@id': `${pageUrl}#books`,
    name: hc.bookHeading,
    numberOfItems: hubBooks.length,
    itemListElement: hubBooks.map((book, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Book',
        name: bookDisplayTitle(book),
        url: book.url,
        inLanguage: book.language,
        genre: hc.label,
        author: book.author
          ? { '@type': 'Person', name: book.author }
          : { '@type': 'Person', name: 'Jason Guerra Gutierrez', url: `${base}/` },
      },
    })),
  };

  const collection = {
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: hc.title,
    description: hc.metaDescription,
    inLanguage: c.htmlLang,
    isPartOf: { '@type': 'WebSite', name: c.seo.siteName, url: homeUrl },
    about: { '@type': 'Person', name: 'Jason Guerra Gutierrez', url: `${base}/` },
    mainEntity: { '@id': `${pageUrl}#books` },
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: lang === 'es' ? 'Inicio' : 'Home',
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: hc.label,
        item: pageUrl,
      },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [collection, itemList, breadcrumb],
  };
}
