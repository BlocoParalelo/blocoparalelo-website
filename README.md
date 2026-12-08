# Bloco Paralelo — Website Institucional / Institutional Website

> **Ideias que viram impacto.** · _Ideas that turn into impact._

Site institucional oficial da **Bloco Paralelo** (`https://blocoparalelo.com.br`), desenvolvido com geração estática, suporte bilíngue (PT-BR / EN), tema claro/escuro, acessibilidade e preparação para deploy no Cloudflare Pages.

[Português](#português) · [English](#english)

---

## Português

### Visão geral

Este repositório contém o código-fonte do site institucional da **Bloco Paralelo**, uma iniciativa independente de desenvolvimento tecnológico e inovação voltada à construção de software, dados, Business Intelligence, inteligência artificial e automação.

### Stack tecnológica

- **Framework:** [Astro](https://astro.build/) (SSG)
- **Linguagem:** TypeScript (`strict`)
- **Estilização:** Tailwind CSS v4
- **Ícones:** Lucide (`lucide-astro`)
- **Qualidade:** ESLint, Prettier, `astro check`
- **Testes:** Vitest (unitários) e Playwright + Axe (E2E e acessibilidade)
- **CI/CD:** GitHub Actions

### Instalação e execução local

Pré-requisitos: Node.js 20+ e npm.

```bash
git clone https://github.com/BlocoParalelo/blocoparalelo-website.git
cd blocoparalelo-website
npm install
npm run dev
```

Acesse `http://localhost:4321`.

### Comandos disponíveis

| Comando                | Descrição                                                  |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento local                          |
| `npm run build`        | Verificação de tipos e build estático em `dist/`           |
| `npm run preview`      | Pré-visualização local do build de produção                |
| `npm run typecheck`    | Checagem TypeScript e Astro                                |
| `npm run lint`         | Verificação de lint (ESLint + jsx-a11y)                    |
| `npm run format:check` | Verificação de formatação (Prettier)                       |
| `npm test`             | Testes unitários com Vitest                                |
| `npm run test:e2e`     | Testes E2E, responsividade e acessibilidade com Playwright |

### Documentação adicional

- [Arquitetura do projeto](docs/ARCHITECTURE.md)
- [Guia de deploy no Cloudflare Pages](docs/DEPLOY-CLOUDFLARE.md)
- [Política de contribuição](CONTRIBUTING.md)
- [Política de segurança](SECURITY.md)
- [Histórico de alterações](CHANGELOG.md)

---

## English

### Overview

This repository hosts the official institutional website of **Bloco Paralelo**, an independent technology development and innovation initiative focused on software engineering, data & Business Intelligence, artificial intelligence, and automation.

### Tech stack

- **Framework:** [Astro](https://astro.build/) (static site generation)
- **Language:** TypeScript (`strict`)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide (`lucide-astro`)
- **Quality:** ESLint, Prettier, `astro check`
- **Testing:** Vitest (unit) and Playwright + Axe (E2E & accessibility)
- **CI/CD:** GitHub Actions

### Local setup

Prerequisites: Node.js 20+ and npm.

```bash
git clone https://github.com/BlocoParalelo/blocoparalelo-website.git
cd blocoparalelo-website
npm install
npm run dev
```

Open `http://localhost:4321`.

### Additional documentation

- [Architecture guide](docs/ARCHITECTURE.md)
- [Cloudflare Pages deployment guide](docs/DEPLOY-CLOUDFLARE.md)
- [Contributing guide](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md)
