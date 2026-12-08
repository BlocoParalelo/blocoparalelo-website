export const SITE_CONFIG = {
  name: 'Bloco Paralelo',
  domain: 'blocoparalelo.com.br',
  url: 'https://blocoparalelo.com.br',
  email: 'contato@blocoparalelo.com.br',
  githubOrg: 'https://github.com/BlocoParalelo',
  githubReposUrl: 'https://github.com/orgs/BlocoParalelo/repositories',
  githubRepo: 'https://github.com/BlocoParalelo/blocoparalelo-website',
  location: {
    'pt-br': 'Brasil',
    en: 'Brazil',
  },
  slogan: {
    'pt-br': 'Ideias que viram impacto.',
    en: 'Ideas that turn into impact.',
  },
  defaultLocale: 'pt-br' as const,
  locales: ['pt-br', 'en'] as const,
} as const;

export type Locale = (typeof SITE_CONFIG.locales)[number];
