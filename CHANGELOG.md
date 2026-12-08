# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-08

### Added

- Initial Astro + TypeScript (strict) + Tailwind CSS v4 institutional website for Bloco Paralelo.
- Bilingual routes in Portuguese (`pt-br`) and English (`en`) with `hreflang` and canonical URLs.
- Light and dark theme switcher with persistent `localStorage` preference and reduced-motion support.
- Pages: Home, About, Focus Areas, Projects (with category filter), Lab, Blog (MD/MDX ready), Contact, Privacy Policy, Site Index, and custom 404.
- Centralized data layer for institutional config, focus areas, audited public projects, and lab experiments.
- Security headers (`_headers`), redirects (`_redirects`), `robots.txt`, XML sitemap, and Schema.org `Organization` metadata.
- Unit tests (Vitest), E2E/accessibility tests (Playwright + Axe), ESLint, Prettier, and GitHub Actions CI workflow.
- Cloudflare Pages deployment documentation (`docs/DEPLOY-CLOUDFLARE.md`).
