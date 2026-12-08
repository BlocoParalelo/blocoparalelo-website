import type { Locale } from '@/data/site';

export type RouteKey =
  'home' | 'about' | 'areas' | 'projects' | 'lab' | 'blog' | 'contact' | 'privacy' | 'sitemap';

export const ROUTES: Record<RouteKey, Record<Locale, string>> = {
  home: { 'pt-br': '/', en: '/en' },
  about: { 'pt-br': '/sobre', en: '/en/about' },
  areas: { 'pt-br': '/areas', en: '/en/areas' },
  projects: { 'pt-br': '/projetos', en: '/en/projects' },
  lab: { 'pt-br': '/laboratorio', en: '/en/lab' },
  blog: { 'pt-br': '/blog', en: '/en/blog' },
  contact: { 'pt-br': '/contato', en: '/en/contact' },
  privacy: { 'pt-br': '/privacidade', en: '/en/privacy' },
  sitemap: { 'pt-br': '/indice', en: '/en/site-index' },
};

export function getRoutePath(key: RouteKey, locale: Locale): string {
  return ROUTES[key][locale];
}

export function getAlternateRoute(currentPath: string, targetLocale: Locale): string {
  const normalized = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');
  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (ROUTES[key]['pt-br'] === normalized || ROUTES[key].en === normalized) {
      return ROUTES[key][targetLocale];
    }
  }
  return targetLocale === 'en' ? '/en' : '/';
}
