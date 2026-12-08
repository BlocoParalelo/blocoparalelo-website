import type { Locale } from './site';

export interface FocusArea {
  id: string;
  icon: 'code-2' | 'bar-chart-3' | 'sparkles' | 'workflow' | 'gamepad-2' | 'building-2';
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  objectives: Record<Locale, string[]>;
  applications: Record<Locale, string[]>;
  possibilities: Record<Locale, string>;
}

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'software',
    icon: 'code-2',
    title: {
      'pt-br': 'Desenvolvimento de software',
      en: 'Software development',
    },
    summary: {
      'pt-br':
        'Arquitetura e construção de aplicações web, APIs e ferramentas digitais com foco em clareza, desempenho e manutenção.',
      en: 'Architecture and engineering of web applications, APIs, and digital tools focused on clarity, performance, and maintainability.',
    },
    objectives: {
      'pt-br': [
        'Construir bases de código modulares, tipadas e fáceis de evoluir.',
        'Priorizar desempenho, acessibilidade e boas práticas de segurança desde o início.',
      ],
      en: [
        'Build modular, strongly typed codebases that are easy to evolve.',
        'Prioritize performance, accessibility, and security best practices from day one.',
      ],
    },
    applications: {
      'pt-br': [
        'Aplicações web estáticas e dinâmicas',
        'APIs REST e microsserviços',
        'Ferramentas de linha de comando e utilitários',
      ],
      en: [
        'Static and dynamic web applications',
        'REST APIs and microservices',
        'CLI tools and developer utilities',
      ],
    },
    possibilities: {
      'pt-br': 'Base técnica para futuros produtos digitais próprios e soluções sob medida.',
      en: 'Technical foundation for future proprietary digital products and tailored solutions.',
    },
  },
  {
    id: 'data-bi',
    icon: 'bar-chart-3',
    title: {
      'pt-br': 'Dados e Business Intelligence',
      en: 'Data & Business Intelligence',
    },
    summary: {
      'pt-br':
        'Organização, modelagem dimensional e visualização de dados para transformar registros dispersos em leitura clara e apoio à decisão.',
      en: 'Data organization, dimensional modeling, and visualization to turn scattered records into clear insights and decision support.',
    },
    objectives: {
      'pt-br': [
        'Estruturar fluxos de ingestão, tratamento e validação de dados.',
        'Criar painéis objetivos que respondam a perguntas reais de negócio.',
      ],
      en: [
        'Structure data ingestion, transformation, and validation pipelines.',
        'Design focused dashboards that answer real operational and business questions.',
      ],
    },
    applications: {
      'pt-br': [
        'Modelagem dimensional (Star Schema)',
        'Dashboards analíticos',
        'Relatórios automatizados e indicadores',
      ],
      en: [
        'Dimensional modeling (Star Schema)',
        'Analytical dashboards',
        'Automated reporting and KPIs',
      ],
    },
    possibilities: {
      'pt-br':
        'Integração entre fontes operacionais, pipelines analíticos e camadas de inteligência.',
      en: 'Integration between operational sources, analytical pipelines, and intelligence layers.',
    },
  },
  {
    id: 'ai',
    icon: 'sparkles',
    title: {
      'pt-br': 'Inteligência artificial',
      en: 'Artificial intelligence',
    },
    summary: {
      'pt-br':
        'Pesquisa e desenvolvimento de aplicações com modelos de linguagem e técnicas de IA aplicadas com critério técnico.',
      en: 'Research and development of applications using language models and applied AI techniques with engineering rigor.',
    },
    objectives: {
      'pt-br': [
        'Explorar casos de uso em que a IA agrega utilidade real, sem exageros.',
        'Avaliar precisão, latência, privacidade e custo operacional em cada protótipo.',
      ],
      en: [
        'Explore use cases where AI adds genuine utility without hype.',
        'Evaluate accuracy, latency, privacy, and operational cost in every prototype.',
      ],
    },
    applications: {
      'pt-br': [
        'Assistentes especializados e RAG',
        'Classificação e extração estruturada',
        'Apoio à análise de documentos',
      ],
      en: [
        'Specialized assistants and RAG',
        'Structured classification and extraction',
        'Document analysis support',
      ],
    },
    possibilities: {
      'pt-br': 'Componentes inteligentes integráveis a fluxos de dados e ferramentas internas.',
      en: 'Intelligent components designed to integrate with data workflows and internal tools.',
    },
  },
  {
    id: 'automation',
    icon: 'workflow',
    title: {
      'pt-br': 'Automação',
      en: 'Automation',
    },
    summary: {
      'pt-br':
        'Eliminação de tarefas manuais repetitivas por meio de integrações, rotinas programadas e fluxos confiáveis.',
      en: 'Elimination of repetitive manual work through integrations, scheduled routines, and reliable workflows.',
    },
    objectives: {
      'pt-br': [
        'Reduzir erros operacionais em processos recorrentes.',
        'Conectar sistemas distintos com observabilidade e tratamento de falhas.',
      ],
      en: [
        'Reduce operational errors in recurring processes.',
        'Connect disparate systems with observability and resilient error handling.',
      ],
    },
    applications: {
      'pt-br': [
        'Pipelines de CI/CD e verificação',
        'Rotinas de coleta e sincronização',
        'Geração automatizada de documentos',
      ],
      en: [
        'CI/CD and verification pipelines',
        'Data collection and sync routines',
        'Automated document generation',
      ],
    },
    possibilities: {
      'pt-br': 'Fluxos autônomos proporcionais à escala de cada operação.',
      en: 'Autonomous workflows scaled proportionally to each operation.',
    },
  },
  {
    id: 'games-simulations',
    icon: 'gamepad-2',
    title: {
      'pt-br': 'Jogos e simulações',
      en: 'Games & simulations',
    },
    summary: {
      'pt-br':
        'Experimentação com sistemas interativos, mecânicas, simulações computacionais e experiências educativas ou lúdicas.',
      en: 'Experimentation with interactive systems, mechanics, computational simulations, and educational or playful experiences.',
    },
    objectives: {
      'pt-br': [
        'Estudar arquitetura em tempo real, estados e loops de simulação.',
        'Prototipar experiências interativas leves diretamente para a web.',
      ],
      en: [
        'Study real-time architecture, state machines, and simulation loops.',
        'Prototype lightweight interactive experiences directly for the web.',
      ],
    },
    applications: {
      'pt-br': [
        'Protótipos de jogos 2D na web',
        'Simuladores conceituais',
        'Visualizações interativas',
      ],
      en: ['2D web game prototypes', 'Conceptual simulators', 'Interactive visualizations'],
    },
    possibilities: {
      'pt-br': 'Laboratório criativo que fortalece raciocínio sistêmico e design de interface.',
      en: 'Creative lab that strengthens systems thinking and interface design.',
    },
  },
  {
    id: 'enterprise',
    icon: 'building-2',
    title: {
      'pt-br': 'Soluções empresariais',
      en: 'Business solutions',
    },
    summary: {
      'pt-br':
        'Estudo e concepção de produtos digitais orientados a necessidades operacionais reais, com foco em simplicidade e retorno prático.',
      en: 'Study and design of digital products oriented toward real operational needs, focusing on simplicity and practical value.',
    },
    objectives: {
      'pt-br': [
        'Traduzir dores operacionais em escopos enxutos e validáveis.',
        'Priorizar usabilidade para equipes que precisam de ferramentas diretas.',
      ],
      en: [
        'Translate operational pain points into lean, validatable scopes.',
        'Prioritize usability for teams that need straightforward tools.',
      ],
    },
    applications: {
      'pt-br': [
        'Portais institucionais e painéis internos',
        'Sistemas de apoio operacional',
        'Protótipos para validação de negócio',
      ],
      en: [
        'Institutional portals and internal dashboards',
        'Operational support systems',
        'Business validation prototypes',
      ],
    },
    possibilities: {
      'pt-br': 'Evolução gradual de protótipos validados para produtos digitais estruturados.',
      en: 'Gradual evolution of validated prototypes into structured digital products.',
    },
  },
];
