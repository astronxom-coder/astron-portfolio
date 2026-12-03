import type { TechnologyCategory } from '@/types/portfolio';

/**
 * ENGINEERING CAPABILITIES CONFIGURATION
 * -----------------------------------------------------------------------------
 * Each technology uses an honest, editable status label:
 * 'Experienced' | 'Building' | 'Practicing' | 'Learning'
 * Adjust each item's status to accurately reflect your current hands-on level.
 */
export const technologyCategories: readonly TechnologyCategory[] = [
  {
    id: 'frontend',
    code: '01 / FE',
    label: 'Frontend',
    summary:
      'Component-driven web interfaces engineered for clarity, accessibility, and fluid responsiveness across desktop and mobile devices.',
    items: [
      {
        name: 'React',
        status: 'Experienced',
        focus: 'Modular UI architecture, hooks, state management, and single-page applications.',
      },
      {
        name: 'TypeScript',
        status: 'Experienced',
        focus:
          'Strict type safety, domain modeling, and maintainable refactoring across codebases.',
      },
      {
        name: 'JavaScript',
        status: 'Experienced',
        focus: 'Modern ES2022+ language patterns, async workflows, and browser APIs.',
      },
      {
        name: 'HTML5',
        status: 'Experienced',
        focus: 'Semantic document structure, SEO foundations, and accessible markup.',
      },
      {
        name: 'CSS3',
        status: 'Experienced',
        focus:
          'Editorial grid layouts, fluid typography, custom properties, and responsive systems.',
      },
      {
        name: 'Tailwind CSS',
        status: 'Experienced',
        focus: 'Design-token driven styling, consistent spacing rhythms, and lean CSS bundles.',
      },
    ],
  },
  {
    id: 'mobile',
    code: '02 / MB',
    label: 'Mobile',
    summary:
      'Cross-platform mobile development applying React component architecture to native-feeling user workflows.',
    items: [
      {
        name: 'React Native',
        status: 'Building',
        focus: 'Cross-platform mobile interfaces and shared application logic.',
      },
      {
        name: 'Expo',
        status: 'Building',
        focus: 'Streamlined mobile iteration, navigation flows, and device capability integration.',
      },
    ],
  },
  {
    id: 'backend',
    code: '03 / BE',
    label: 'Backend',
    summary:
      'Structured server-side logic, authentication workflows, and API integration supporting reliable client applications.',
    items: [
      {
        name: 'Node.js',
        status: 'Practicing',
        focus: 'Server-side JavaScript runtimes, tooling scripts, and API services.',
      },
      {
        name: 'Python',
        status: 'Practicing',
        focus: 'Backend scripting, problem solving, and structured application logic.',
      },
      {
        name: 'REST APIs',
        status: 'Building',
        focus: 'Resource modeling, request validation, authentication flows, and error handling.',
      },
    ],
  },
  {
    id: 'databases',
    code: '04 / DB',
    label: 'Databases',
    summary:
      'Relational data modeling, multi-tenant isolation, and row-level security built for institutional and SaaS workloads.',
    items: [
      {
        name: 'PostgreSQL',
        status: 'Building',
        focus: 'Relational schema design, constraints, indexing, and multi-tenant data isolation.',
      },
      {
        name: 'SQL',
        status: 'Building',
        focus: 'Structured queries, joins, reporting aggregations, and policy expressions.',
      },
      {
        name: 'Supabase',
        status: 'Experienced',
        focus:
          'Auth, PostgreSQL hosting, Row-Level Security (RLS) policies, and client SDK integration.',
      },
    ],
  },
  {
    id: 'tools',
    code: '05 / TL',
    label: 'Tools',
    summary:
      'Version control, modern bundling, and deployment workflows that keep shipping predictable and transparent.',
    items: [
      {
        name: 'Git',
        status: 'Experienced',
        focus: 'Clean commit history, branching workflows, and collaborative code management.',
      },
      {
        name: 'GitHub',
        status: 'Experienced',
        focus: 'Public repository documentation, pull requests, and issue tracking.',
      },
      {
        name: 'Vite',
        status: 'Experienced',
        focus: 'Fast local development, code splitting, and optimized production builds.',
      },
      {
        name: 'Vercel',
        status: 'Building',
        focus: 'Production frontend deployments, preview URLs, and edge delivery.',
      },
    ],
  },
];
