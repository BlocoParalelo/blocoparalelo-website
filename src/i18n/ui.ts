import type { Locale } from '@/data/site';

export const UI_TEXT: Record<
  Locale,
  {
    skipToContent: string;
    nav: {
      home: string;
      about: string;
      areas: string;
      projects: string;
      lab: string;
      blog: string;
      contact: string;
      openMenu: string;
      closeMenu: string;
      themeToggle: string;
      langToggle: string;
    };
    footer: {
      tagline: string;
      navigation: string;
      institutional: string;
      channels: string;
      privacy: string;
      sitemap: string;
      rights: string;
      builtWith: string;
    };
    common: {
      learnMore: string;
      viewProjects: string;
      contactUs: string;
      viewRepo: string;
      viewDemo: string;
      backHome: string;
      all: string;
      filterBy: string;
      copied: string;
      copyEmail: string;
      openEmail: string;
    };
  }
> = {
  'pt-br': {
    skipToContent: 'Pular para o conteúdo principal',
    nav: {
      home: 'Início',
      about: 'Sobre',
      areas: 'Áreas',
      projects: 'Projetos',
      lab: 'Laboratório',
      blog: 'Blog',
      contact: 'Contato',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      themeToggle: 'Alternar tema claro/escuro',
      langToggle: 'EN — Switch to English',
    },
    footer: {
      tagline:
        'Iniciativa independente de desenvolvimento tecnológico e inovação, estruturada para transformar ideias em software, dados e produtos digitais.',
      navigation: 'Navegação',
      institutional: 'Institucional',
      channels: 'Canais',
      privacy: 'Política de Privacidade',
      sitemap: 'Índice de Navegação',
      rights: 'Bloco Paralelo. Conteúdo institucional sob licença aberta do repositório.',
      builtWith: 'Estático, acessível e sem rastreadores.',
    },
    common: {
      learnMore: 'Saiba mais',
      viewProjects: 'Conhecer projetos',
      contactUs: 'Entrar em contato',
      viewRepo: 'Repositório',
      viewDemo: 'Demonstração',
      backHome: 'Voltar ao início',
      all: 'Todos',
      filterBy: 'Filtrar por categoria',
      copied: 'E-mail copiado',
      copyEmail: 'Copiar e-mail',
      openEmail: 'Enviar e-mail',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      areas: 'Areas',
      projects: 'Projects',
      lab: 'Lab',
      blog: 'Blog',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      themeToggle: 'Toggle light/dark theme',
      langToggle: 'PT-BR — Mudar para Português',
    },
    footer: {
      tagline:
        'Independent technology development and innovation initiative built to turn ideas into software, data systems, and digital products.',
      navigation: 'Navigation',
      institutional: 'Institutional',
      channels: 'Channels',
      privacy: 'Privacy Policy',
      sitemap: 'Site Index',
      rights: 'Bloco Paralelo. Institutional content under repository license.',
      builtWith: 'Static, accessible, and tracker-free.',
    },
    common: {
      learnMore: 'Learn more',
      viewProjects: 'Explore projects',
      contactUs: 'Get in touch',
      viewRepo: 'Repository',
      viewDemo: 'Live demo',
      backHome: 'Back to home',
      all: 'All',
      filterBy: 'Filter by category',
      copied: 'Email copied',
      copyEmail: 'Copy email',
      openEmail: 'Send email',
    },
  },
};
