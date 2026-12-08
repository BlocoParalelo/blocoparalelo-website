# Arquitetura — Bloco Paralelo Website

## Princípios arquiteturais

1. **Geração estática (SSG) por padrão:** zero backend, zero banco de dados e mínimo JavaScript no cliente (apenas interações essenciais: tema, menu mobile, filtro de projetos e cópia de e-mail).
2. **Separação de responsabilidades:**
   - `src/data/`: dados institucionais centralizados (`site.ts`, `areas.ts`, `projects.ts`, `lab.ts`).
   - `src/i18n/`: dicionários de interface (`ui.ts`) e mapeamento bilíngue de rotas (`routes.ts`).
   - `src/lib/`: funções puras testáveis para SEO (`seo.ts`) e filtragem (`projects.ts`).
   - `src/components/views/`: templates de página compartilhados entre PT-BR e EN.
   - `src/pages/`: rotas estáticas PT-BR (`/`) e EN (`/en`), além de `404.astro` e rotas dinâmicas de blog (`[slug].astro`).
   - `src/content/blog/`: coleção tipada para artigos em Markdown/MDX.
3. **Privacidade e segurança:** sem cookies de rastreamento, sem analytics externos e cabeçalhos HTTP configurados via `public/_headers`.

## Estrutura de diretórios

```text
src/
├── components/
│   └── views/
├── content/
│   └── blog/
├── data/
├── i18n/
├── layouts/
├── lib/
├── pages/
│   ├── blog/
│   └── en/
│       └── blog/
└── styles/
public/
tests/
├── unit/
└── e2e/
docs/
.github/
└── workflows/
```
