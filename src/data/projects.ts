import type { Locale } from './site';

export type ProjectCategory = 'software' | 'data' | 'ai' | 'automation' | 'games' | 'business';
export type ProjectStatus = 'active' | 'in-development' | 'research' | 'archived';

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  description: Record<Locale, string>;
  technologies: string[];
  repoUrl?: string;
  demoUrl?: string;
}

/**
 * Catálogo centralizado de projetos públicos da organização BlocoParalelo.
 * Auditado com base nos repositórios públicos oficiais em https://github.com/BlocoParalelo.
 * Não expõe repositórios privados nem inventa produtos concluídos.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'blocoparalelo-website',
    name: 'blocoparalelo-website',
    category: 'software',
    status: 'active',
    featured: true,
    description: {
      'pt-br':
        'Site institucional da Bloco Paralelo desenvolvido com geração estática, suporte bilíngue (PT-BR/EN), acessibilidade e preparação para Cloudflare Pages.',
      en: 'Official Bloco Paralelo institutional website built with static generation, bilingual support (PT-BR/EN), accessibility, and Cloudflare Pages readiness.',
    },
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'Vitest', 'Playwright'],
    repoUrl: 'https://github.com/BlocoParalelo/blocoparalelo-website',
    demoUrl: 'https://blocoparalelo.com.br',
  },
  {
    id: 'blocoparalelo-github-profile',
    name: 'BlocoParalelo/.github',
    category: 'automation',
    status: 'active',
    featured: true,
    description: {
      'pt-br':
        'Repositório público de perfil e apresentação institucional da organização Bloco Paralelo no GitHub.',
      en: 'Public organization profile and institutional presentation repository for Bloco Paralelo on GitHub.',
    },
    technologies: ['Markdown', 'GitHub Organization'],
    repoUrl: 'https://github.com/BlocoParalelo/.github',
  },
];

export const PROJECT_CATEGORIES: Record<ProjectCategory, Record<Locale, string>> = {
  software: { 'pt-br': 'Software', en: 'Software' },
  data: { 'pt-br': 'Dados & BI', en: 'Data & BI' },
  ai: { 'pt-br': 'Inteligência Artificial', en: 'Artificial Intelligence' },
  automation: { 'pt-br': 'Automação', en: 'Automation' },
  games: { 'pt-br': 'Jogos & Simulações', en: 'Games & Simulations' },
  business: { 'pt-br': 'Soluções Empresariais', en: 'Business Solutions' },
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, Record<Locale, string>> = {
  active: { 'pt-br': 'Publicado', en: 'Published' },
  'in-development': { 'pt-br': 'Em desenvolvimento', en: 'In development' },
  research: { 'pt-br': 'Em pesquisa', en: 'In research' },
  archived: { 'pt-br': 'Arquivado', en: 'Archived' },
};
