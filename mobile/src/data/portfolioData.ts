import type { ImageSourcePropType } from 'react-native';

export type ProficiencyStatus = 'Experienced' | 'Building' | 'Practicing' | 'Learning';
export type SkillCategoryId = 'frontend' | 'mobile' | 'backend' | 'databases' | 'tools';

export interface MobileGalleryItem {
  id: string;
  label: string;
  caption: string;
  image: ImageSourcePropType;
}

export interface MobileArchitectureLayer {
  layer: string;
  components: readonly string[];
  responsibility: string;
}

export interface MobileProject {
  slug: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  role: string;
  context: string;
  brandNote?: string;
  liveUrl: string;
  repoVisibility: 'private' | 'public';
  stack: readonly string[];
  technicalThemes: readonly string[];
  problem: {
    heading: string;
    summary: string;
    painPoints: readonly string[];
  };
  solution: {
    heading: string;
    summary: string;
    outcomes: readonly string[];
  };
  highlights: readonly { title: string; detail: string }[];
  architecture: {
    overview: string;
    layers: readonly MobileArchitectureLayer[];
  };
  coverImage: ImageSourcePropType;
  gallery: readonly MobileGalleryItem[];
}

export interface SkillCategory {
  id: SkillCategoryId;
  code: string;
  label: string;
  summary: string;
  items: readonly {
    name: string;
    status: ProficiencyStatus;
    focus: string;
  }[];
}

export const profileData = {
  fullName: 'ASTRON XOM',
  monogram: 'AX',
  title: 'Software Engineer | Full-Stack Developer | Product Builder',
  headline: 'I BUILD DIGITAL PRODUCTS THAT MOVE IDEAS FORWARD.',
  supportingStatement:
    'Software engineer and product builder focused on crafting thoughtful digital experiences, scalable applications and technology that solves real-world problems.',
  location: 'Uganda · East Africa',
  coordinates: '0.3476° N · 32.5825° E',
  availability: 'Available for Engineering Roles & Select Projects',
  email: 'astronxom@gmail.com',
  whatsappDisplay: '+256 702 936 942',
  whatsappUrl: 'https://wa.me/256702936942',
  linkedinUrl: 'https://www.linkedin.com/in/astron-xom-68a5b7404',
  githubUrl: 'https://github.com/astronxom-coder',
  portfolioRepoUrl: 'https://github.com/astronxom-coder/astron-portfolio',
  livePortfolioUrl: 'https://astron-portfolio.vercel.app',
  aboutQuote:
    'Technology works best when thoughtful architecture disappears behind a calm, dependable experience for the people using it.',
  aboutParagraphs: [
    'I approach software engineering as a craft rooted in usefulness. Whether architecting a multi-tenant school management platform or shaping a responsive institutional web experience, my priority is translating real operational problems into clear, maintainable systems.',
    'My work spans the full product lifecycle — from structuring relational databases, authentication, and role-based security rules on the backend to crafting accessible, responsive interfaces on the frontend and cross-platform mobile apps with React Native and Expo.',
    'Good engineering rarely happens by accident. I believe in breaking complex problems into well-typed modules, choosing pragmatic tools that run smoothly on everyday phones, and learning continuously through every shipped product.',
  ],
  timeline: [
    {
      period: 'ACTIVE FLAGSHIP',
      category: 'Product Milestone',
      title: 'Architecting AROXY School',
      org: 'Multi-Tenant Education SaaS · Uganda',
      summary:
        'Production-pilot school management SaaS built for Ugandan UNEB & CBC workflows using React, TypeScript, Supabase, PostgreSQL RLS, and immutable marks audit trails.',
    },
    {
      period: 'SHIPPED PLATFORMS',
      category: 'Engineering',
      title: 'AROXY Technologies & Emirates High School',
      org: 'Corporate & Institutional Web Engineering',
      summary:
        'Engineered responsive corporate and institutional web platforms in React and TypeScript with modular component systems and structured UX.',
    },
    {
      period: 'ONGOING CRAFT',
      category: 'Learning',
      title: 'Full-Stack Depth & Cross-Platform Mobile',
      org: 'Backend, Databases & React Native',
      summary:
        'Expanding backend engineering with Node.js, Python, and REST APIs alongside PostgreSQL architecture and mobile apps with React Native and Expo.',
    },
    {
      period: 'CORE FOUNDATION',
      category: 'Education',
      title: 'Applied Software Engineering & Product Architecture',
      org: 'Continuous Project-Based Engineering Study',
      summary:
        'Built disciplined engineering foundations through hands-on system design, SQL modeling, strict TypeScript, and shipping real web and mobile products.',
    },
  ],
  philosophy: [
    {
      number: '01',
      title: 'Build with purpose.',
      statement:
        'Every feature should trace back to a real user need or operational bottleneck — never technology for its own sake.',
    },
    {
      number: '02',
      title: 'Engineer for maintainability.',
      statement:
        'Strict TypeScript types, clear folder boundaries, and self-documenting code keep software durable long after launch.',
    },
    {
      number: '03',
      title: 'Design for people.',
      statement:
        'Speed, legibility, and thoughtful hierarchy matter most when users are busy or working on everyday mobile devices.',
    },
    {
      number: '04',
      title: 'Value clean architecture.',
      statement:
        'Separation of concerns, secure database policies, and predictable state turn prototypes into dependable products.',
    },
    {
      number: '05',
      title: 'Keep learning and experimenting.',
      statement:
        'Strong engineers stay curious, verify assumptions honestly, and raise the craft bar on every product shipped.',
    },
  ],
} as const;

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'frontend',
    code: '01 / FE',
    label: 'Frontend',
    summary: 'Component-driven interfaces engineered for clarity, accessibility, and responsiveness.',
    items: [
      { name: 'React', status: 'Experienced', focus: 'Modular UI architecture, hooks, and SPAs.' },
      { name: 'TypeScript', status: 'Experienced', focus: 'Strict domain modeling and type-safe refactors.' },
      { name: 'JavaScript', status: 'Experienced', focus: 'Modern ES patterns, async workflows, and web APIs.' },
      { name: 'HTML5', status: 'Experienced', focus: 'Semantic markup, SEO, and accessible structure.' },
      { name: 'CSS3', status: 'Experienced', focus: 'Editorial grids, custom tokens, and responsive layouts.' },
      { name: 'Tailwind CSS', status: 'Experienced', focus: 'Token-driven styling and lean CSS bundles.' },
    ],
  },
  {
    id: 'mobile',
    code: '02 / MB',
    label: 'Mobile',
    summary: 'Native cross-platform apps built with React Native and Expo.',
    items: [
      { name: 'React Native', status: 'Building', focus: 'Cross-platform iOS & Android interfaces.' },
      { name: 'Expo', status: 'Building', focus: 'Native navigation, EAS builds, and store delivery.' },
    ],
  },
  {
    id: 'backend',
    code: '03 / BE',
    label: 'Backend',
    summary: 'Server-side logic, authentication, and API integration.',
    items: [
      { name: 'Node.js', status: 'Practicing', focus: 'JavaScript runtime tooling and backend services.' },
      { name: 'Python', status: 'Practicing', focus: 'Backend scripting and structured problem solving.' },
      { name: 'REST APIs', status: 'Building', focus: 'Resource modeling, auth flows, and error handling.' },
    ],
  },
  {
    id: 'databases',
    code: '04 / DB',
    label: 'Databases',
    summary: 'Relational schemas, multi-tenant isolation, and row-level security.',
    items: [
      { name: 'PostgreSQL', status: 'Building', focus: 'Relational schema design, indexing, and tenant isolation.' },
      { name: 'SQL', status: 'Building', focus: 'Structured queries, joins, and reporting aggregations.' },
      { name: 'Supabase', status: 'Experienced', focus: 'Auth, PostgreSQL hosting, and Row-Level Security (RLS).' },
    ],
  },
  {
    id: 'tools',
    code: '05 / TL',
    label: 'Tools',
    summary: 'Version control, modern bundlers, and reliable cloud deployments.',
    items: [
      { name: 'Git', status: 'Experienced', focus: 'Structured commits and branching workflows.' },
      { name: 'GitHub', status: 'Experienced', focus: 'Repository engineering standards and documentation.' },
      { name: 'Vite', status: 'Experienced', focus: 'Fast builds and code-split web delivery.' },
      { name: 'Vercel', status: 'Building', focus: 'Production CI/CD deployments and edge hosting.' },
    ],
  },
];

export const mobileProjects: readonly MobileProject[] = [
  {
    slug: 'aroxy-school',
    number: '01',
    name: 'AROXY School',
    category: 'Multi-Tenant SaaS · EdTech',
    tagline: 'School administration and academic management built for Ugandan schools.',
    shortDescription:
      'A multi-tenant school management SaaS platform simplifying administration, UNEB & CBC academic marksheets, role-based approvals, and official report cards.',
    role: 'Full-Stack Engineer & Product Builder',
    context: 'Ugandan Education Environment',
    liveUrl: 'https://aroxy-school.vercel.app',
    repoVisibility: 'private',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'RLS', 'Tailwind CSS'],
    technicalThemes: [
      'Multi-tenant SaaS data isolation',
      'PostgreSQL Row-Level Security (RLS)',
      'Role-based access control (Admin, DOS, Teacher)',
      'Fast marks entry & Uganda CBC PDF report cards',
      'Immutable marks revision audit log trail',
    ],
    problem: {
      heading: 'Fragmented school administration and manual record-keeping',
      summary:
        'Schools frequently rely on disconnected spreadsheets and paper registers across terms, making marks verification, role permissions, and reporting error-prone.',
      painPoints: [
        'Academic records and marksheets are difficult to reconcile across streams and terms.',
        'Administrators, Directors of Studies, and teachers require strict role boundaries.',
        'Multi-school SaaS requires airtight tenant isolation at the database level.',
      ],
    },
    solution: {
      heading: 'Multi-tenant SaaS enforced at both UI and PostgreSQL layers',
      summary:
        'AROXY School unifies school analytics, fast keyboard marks entry, DOS approvals, official CBC report cards, and cryptographic audit trails inside a typed React + Supabase platform.',
      outcomes: [
        'Executive analytics covering pass rates, attendance health, and fee collection.',
        'Tamper-evident audit trail logging teacher submissions and DOS approvals.',
        'PostgreSQL RLS policies enforcing tenant isolation beyond frontend checks.',
      ],
    },
    highlights: [
      {
        title: 'Multi-Tenant PostgreSQL RLS',
        detail: 'Every table is scoped to institutional membership with strict Row-Level Security policies.',
      },
      {
        title: 'Role-Based Access Control (RBAC)',
        detail: 'Separates Administrator, Director of Studies (DOS), and Teacher capabilities cleanly.',
      },
      {
        title: 'Official Uganda CBC Report Cards',
        detail: 'Generates structured formative/summative competency report cards with PDF export.',
      },
      {
        title: 'Immutable Audit Trail',
        detail: 'Logs marks entries, revisions, and DOS sign-offs with clear justifications.',
      },
    ],
    architecture: {
      overview:
        'Layered client-to-database architecture separating UI modules, authentication/RBAC context, and tenant-isolated PostgreSQL policies.',
      layers: [
        {
          layer: '01 · Client Workspace',
          components: ['React', 'TypeScript', 'Marks Entry', 'Analytics & Report Cards'],
          responsibility: 'Responsive dashboards, fast marksheets, and PDF report generation.',
        },
        {
          layer: '02 · Auth & Access Layer',
          components: ['Supabase Auth', 'Tenant Resolution', 'RBAC Guards'],
          responsibility: 'Authenticates school staff and binds sessions to institutional roles.',
        },
        {
          layer: '03 · Data & Security Layer',
          components: ['PostgreSQL', 'Row-Level Security', 'Immutable Audit Logs'],
          responsibility: 'Enforces tenant isolation and relational academic integrity.',
        },
      ],
    },
    coverImage: require('../../assets/projects/aroxy-school/dashboard.jpg'),
    gallery: [
      {
        id: 'as-dashboard',
        label: 'EXECUTIVE ANALYTICS',
        caption: 'School Intelligence & Performance Analytics dashboard',
        image: require('../../assets/projects/aroxy-school/dashboard.jpg'),
      },
      {
        id: 'as-academics',
        label: 'MARKS ENTRY',
        caption: 'Fast Marks Entry Sheet with autosave and DOS submission',
        image: require('../../assets/projects/aroxy-school/academics.jpg'),
      },
      {
        id: 'as-reports',
        label: 'REPORT CARDS & PDF',
        caption: 'Official Uganda CBC Academic Performance Report',
        image: require('../../assets/projects/aroxy-school/report-cards.jpg'),
      },
      {
        id: 'as-audit',
        label: 'AUDIT LOG TRAIL',
        caption: 'Immutable Marks Revision Audit Trail & DOS approvals',
        image: require('../../assets/projects/aroxy-school/audit-trail.jpg'),
      },
      {
        id: 'as-profile',
        label: 'TENANT PROFILE',
        caption: 'Multi-tenant Institutional Profile & UNEB Center setup',
        image: require('../../assets/projects/aroxy-school/school-profile.jpg'),
      },
      {
        id: 'as-auth',
        label: 'AUTH & RLS ACCESS',
        caption: 'Live Supabase Auth & PostgreSQL RLS sign-in screen',
        image: require('../../assets/projects/aroxy-school/auth-login.jpg'),
      },
    ],
  },
  {
    slug: 'aroxy-technologies',
    number: '02',
    name: 'AROXY Technologies',
    category: 'Corporate Technology Website',
    tagline: 'Corporate flagship presenting a software company and its digital product suite.',
    shortDescription:
      'A responsive corporate technology website built in React to present AROXY Technologies, its software platforms, and its engineering standards while preserving the established AROXY brand identity.',
    role: 'Frontend Engineer & UI Architecture',
    context: 'Corporate Software Company Web Platform',
    brandNote: 'Existing AROXY Technologies brand identity preserved faithfully without redesign.',
    liveUrl: 'https://aroxywebsite.vercel.app',
    repoVisibility: 'private',
    stack: ['React', 'Component Architecture', 'Responsive CSS', 'Modern UI', 'Motion Design'],
    technicalThemes: [
      'Modular React component architecture',
      'Multi-product ecosystem presentation',
      'Responsive desktop-to-mobile layout grids',
      'Purposeful interaction & motion design',
      'Strict AROXY brand identity preservation',
    ],
    problem: {
      heading: 'Presenting a multi-product technology company with credibility',
      summary:
        'A software company building platforms across education, enterprise operations, and infrastructure needs a structured web presence that clearly explains its ecosystem.',
      painPoints: [
        'Organizing multiple product domains cleanly without overwhelming visitors.',
        'Maintaining visual authority and speed across desktop and mobile screens.',
      ],
    },
    solution: {
      heading: 'Composable React frontend built around brand clarity',
      summary:
        'Built reusable hero, product suite, and engineering standard views in React with clean navigation and intentional motion.',
      outcomes: [
        'Clear product ecosystem showcase linking directly to AROXY School.',
        'Consistent responsive typography and alignment across breakpoints.',
      ],
    },
    highlights: [
      {
        title: 'Reusable Section Architecture',
        detail: 'Composable React blocks for hero storytelling, product cards, and technology standards.',
      },
      {
        title: 'Brand Fidelity',
        detail: 'Preserves the existing AROXY mark, gold/navy hierarchy, and corporate voice faithfully.',
      },
    ],
    architecture: {
      overview: 'Component-based React frontend structured around brand tokens and modular page views.',
      layers: [
        {
          layer: '01 · Brand Tokens',
          components: ['AROXY Brand System', 'Typography Scale', 'Grid Rules'],
          responsibility: 'Maintains consistent corporate identity across every page.',
        },
        {
          layer: '02 · Modular Views',
          components: ['Hero Experience', 'Products Ecosystem', 'Technology & Standards'],
          responsibility: 'Encapsulates company positioning and software product presentations.',
        },
        {
          layer: '03 · Responsive Delivery',
          components: ['Mobile Breakpoints', 'Smooth Motion', 'Fast Static Assets'],
          responsibility: 'Ensures crisp performance across phones and desktop monitors.',
        },
      ],
    },
    coverImage: require('../../assets/projects/aroxy-technologies/hero.jpg'),
    gallery: [
      {
        id: 'at-hero',
        label: 'HERO EXPERIENCE',
        caption: 'Innovate. Build. Empower. corporate flagship landing',
        image: require('../../assets/projects/aroxy-technologies/hero.jpg'),
      },
      {
        id: 'at-products',
        label: 'PRODUCT ECOSYSTEM',
        caption: 'Software platforms and multi-domain product suite',
        image: require('../../assets/projects/aroxy-technologies/products.jpg'),
      },
      {
        id: 'at-tech',
        label: 'TECHNOLOGY PAGE',
        caption: 'Engineering foundation, architecture, and reliability standards',
        image: require('../../assets/projects/aroxy-technologies/responsive.jpg'),
      },
    ],
  },
  {
    slug: 'emirates-high-school',
    number: '03',
    name: 'Emirates High School',
    category: 'Institutional Web Platform · Client',
    tagline: 'A modern institutional website built for prospective families and students.',
    shortDescription:
      'A client-facing school website developed with React and TypeScript featuring structured UNEB O-Level & A-Level academic information, a 4-step admissions experience, and campus photography.',
    role: 'Frontend Software Engineer (Client Project)',
    context: 'Secondary School Institutional Website · Kampala',
    liveUrl: 'https://emirates-school-website.vercel.app',
    repoVisibility: 'private',
    stack: ['React', 'TypeScript', 'Responsive Architecture', 'Component Systems', 'Institutional UX'],
    technicalThemes: [
      'React & TypeScript component systems',
      'Clear 4-step admissions & enrollment UX',
      'O-Level (UCE) & A-Level (UACE) academic pathways',
      'Responsive campus photography gallery',
    ],
    problem: {
      heading: 'Helping parents and students find admissions & academic details effortlessly',
      summary:
        'Prospective families browsing on phones need trustworthy, well-organized access to school programmes, campus facilities, and enrollment steps.',
      painPoints: [
        'Institutional content spans academics, admissions, news, and gallery photography.',
        'Mobile parents require immediate clarity on enrollment and contact channels.',
      ],
    },
    solution: {
      heading: 'Structured React & TypeScript institutional frontend',
      summary:
        'Delivered a clean, responsive institutional platform organizing UNEB curricula, admissions guidance, and campus photography into an accessible web experience.',
      outcomes: [
        'Dedicated 4-step admissions journey with clear calls to action.',
        'Structured O-Level & A-Level curriculum switcher and categorized photo gallery.',
      ],
    },
    highlights: [
      {
        title: 'Admissions & Enrolment UX',
        detail: 'Step-by-step admissions flow designed for clarity on both mobile phones and desktops.',
      },
      {
        title: 'Typed Component Architecture',
        detail: 'Maintainable React & TypeScript modules across homepage, academics, admissions, and gallery.',
      },
    ],
    architecture: {
      overview: 'Component-driven React & TypeScript architecture focused on institutional clarity and mobile speed.',
      layers: [
        {
          layer: '01 · Information Architecture',
          components: ['Institutional Nav', 'Admissions Flow', 'UNEB Curricula'],
          responsibility: 'Guides families seamlessly to enrollment and academic information.',
        },
        {
          layer: '02 · Typed UI Modules',
          components: ['React + TypeScript', 'Interactive Tabs', 'Gallery Filters'],
          responsibility: 'Keeps school pages consistent, accessible, and easy to update.',
        },
        {
          layer: '03 · Responsive Media',
          components: ['Campus Photography', 'Mobile Layouts', 'Fast Loading'],
          responsibility: 'Presents authentic institutional visuals cleanly on any screen size.',
        },
      ],
    },
    coverImage: require('../../assets/projects/emirates-high-school/homepage.jpg'),
    gallery: [
      {
        id: 'ehs-home',
        label: 'HOMEPAGE',
        caption: 'Institutional homepage and UNEB secondary education positioning',
        image: require('../../assets/projects/emirates-high-school/homepage.jpg'),
      },
      {
        id: 'ehs-admissions',
        label: 'ADMISSIONS',
        caption: 'The 4-Step Admissions Journey for prospective families',
        image: require('../../assets/projects/emirates-high-school/admissions.jpg'),
      },
      {
        id: 'ehs-gallery',
        label: 'CAMPUS GALLERY',
        caption: 'Categorized institutional photography showcase',
        image: require('../../assets/projects/emirates-high-school/campus-photography.jpg'),
      },
      {
        id: 'ehs-academics',
        label: 'ACADEMICS',
        caption: 'Ordinary Level (S.1–S.4) & Advanced Level (S.5–S.6) programmes',
        image: require('../../assets/projects/emirates-high-school/responsive.jpg'),
      },
    ],
  },
];
