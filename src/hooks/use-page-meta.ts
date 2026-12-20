import { useEffect } from 'react';

const SITE = 'https://designbyaarav.in';

const upsert = (selector: string, create: () => HTMLElement) => {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
};

const metaTag = (attr: 'name' | 'property', key: string) => () => {
  const m = document.createElement('meta');
  m.setAttribute(attr, key);
  return m;
};

/** Sets the page title, meta description, Open Graph tags and canonical URL for SEO. */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const url = SITE + path;
    document.title = title;
    upsert('meta[name="description"]', metaTag('name', 'description')).setAttribute('content', description);
    upsert('meta[property="og:title"]', metaTag('property', 'og:title')).setAttribute('content', title);
    upsert('meta[property="og:description"]', metaTag('property', 'og:description')).setAttribute('content', description);
    upsert('meta[property="og:url"]', metaTag('property', 'og:url')).setAttribute('content', url);
    upsert('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.setAttribute('rel', 'canonical');
      return l;
    }).setAttribute('href', url);
  }, [title, description, path]);
}
