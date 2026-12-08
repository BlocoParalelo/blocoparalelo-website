import { describe, expect, it } from 'vitest';
import { getAlternateRoute, getRoutePath, ROUTES, type RouteKey } from '@/i18n/routes';
import { buildCanonicalUrl, buildOrganizationSchema } from '@/lib/seo';

describe('i18n routes and SEO helpers', () => {
  it('maps every route key between pt-br and en', () => {
    const keys = Object.keys(ROUTES) as RouteKey[];
    for (const key of keys) {
      const ptPath = getRoutePath(key, 'pt-br');
      const enPath = getRoutePath(key, 'en');
      expect(getAlternateRoute(ptPath, 'en')).toBe(enPath);
      expect(getAlternateRoute(enPath, 'pt-br')).toBe(ptPath);
    }
  });

  it('builds canonical URLs with official domain', () => {
    expect(buildCanonicalUrl('/')).toBe('https://blocoparalelo.com.br/');
    expect(buildCanonicalUrl('/projetos')).toBe('https://blocoparalelo.com.br/projetos');
    expect(buildCanonicalUrl('/en/projects/')).toBe('https://blocoparalelo.com.br/en/projects');
  });

  it('builds Organization schema with confirmed metadata', () => {
    const schema = buildOrganizationSchema('pt-br');
    expect(schema['@type']).toBe('Organization');
    expect(schema.name).toBe('Bloco Paralelo');
    expect(schema.url).toBe('https://blocoparalelo.com.br');
    expect(schema.email).toBe('contato@blocoparalelo.com.br');
  });
});
