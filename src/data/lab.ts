import type { Locale } from './site';

export interface LabExperiment {
  id: string;
  code: string;
  stage: 'exploration' | 'prototype' | 'validation';
  title: Record<Locale, string>;
  hypothesis: Record<Locale, string>;
  stack: string[];
}

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'rag-local-docs',
    code: 'EXP-01',
    stage: 'exploration',
    title: {
      'pt-br': 'Indexação semântica para documentação técnica',
      en: 'Semantic indexing for technical documentation',
    },
    hypothesis: {
      'pt-br':
        'Avaliação de recuperação contextual com baixa latência e citações verificáveis em bases de conhecimento enxutas.',
      en: 'Evaluating low-latency contextual retrieval with verifiable citations across lean knowledge bases.',
    },
    stack: ['Python', 'Embeddings', 'Evaluation'],
  },
  {
    id: 'dimensional-bi-templates',
    code: 'EXP-02',
    stage: 'prototype',
    title: {
      'pt-br': 'Modelos dimensionais reutilizáveis para PMEs',
      en: 'Reusable dimensional models for SMBs',
    },
    hypothesis: {
      'pt-br':
        'Padronização de esquemas estrela e métricas financeiras/operacionais para acelerar análises sem perder governança.',
      en: 'Standardizing star schemas and operational/financial metrics to speed up analytics without losing governance.',
    },
    stack: ['SQL', 'Star Schema', 'Power BI'],
  },
  {
    id: 'web-simulation-loops',
    code: 'EXP-03',
    stage: 'exploration',
    title: {
      'pt-br': 'Simulações determinísticas leves no navegador',
      en: 'Lightweight deterministic browser simulations',
    },
    hypothesis: {
      'pt-br':
        'Estudo de loops de simulação desacoplados da camada visual para protótipos educativos e jogos 2D.',
      en: 'Studying simulation loops decoupled from the rendering layer for educational prototypes and 2D games.',
    },
    stack: ['TypeScript', 'Canvas API', 'State Machines'],
  },
];

export const LAB_STAGE_LABELS: Record<LabExperiment['stage'], Record<Locale, string>> = {
  exploration: { 'pt-br': 'Exploração', en: 'Exploration' },
  prototype: { 'pt-br': 'Protótipo', en: 'Prototype' },
  validation: { 'pt-br': 'Em validação', en: 'In validation' },
};
