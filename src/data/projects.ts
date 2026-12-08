import type { ProjectCaseStudy } from '@/types/portfolio';

/**
 * SELECTED PROJECTS & CASE STUDY DATA
 * -----------------------------------------------------------------------------
 * All three flagship projects are data-driven from this single source of truth.
 * - Replace `links.live.url` and `links.github.url` with real URLs when available.
 * - Drop genuine screenshots into `public/projects/<slug>/` matching the `src` paths below.
 * - Optional videos can be placed in `public/videos/` and wired to `videoDemo`.
 * - No fabricated metrics, screenshots, or URLs are included.
 */
export const projects: readonly ProjectCaseStudy[] = [
  {
    slug: 'aroxy-school',
    number: '01',
    name: 'AROXY School',
    category: 'Multi-Tenant SaaS Platform · EdTech',
    tagline:
      'School administration and academic management built for the Ugandan education context.',
    shortDescription:
      'A multi-tenant school management SaaS platform designed to simplify school administration, academic records, role-based operations, and structured reporting for schools in Uganda.',
    role: 'Full-Stack Software Engineer & Product Builder',
    context: 'SaaS Product Architecture · Ugandan Education Environment',
    accentColor: '#FF604A',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Row-Level Security', 'Tailwind CSS'],
    technicalThemes: [
      'React & TypeScript application architecture',
      'Multi-tenant SaaS data isolation',
      'Supabase & PostgreSQL relational modeling',
      'Authentication & authorization workflows',
      'Role-based access control (RBAC)',
      'Academic management modules',
      'Database security with Row-Level Security (RLS)',
      'Reporting & structured data management',
    ],
    problem: {
      heading: 'Fragmented school administration and manual academic record-keeping',
      summary:
        'Many schools rely on disconnected spreadsheets, paper registers, and ad-hoc communication channels to coordinate admissions, student records, staff responsibilities, and termly academic reporting.',
      painPoints: [
        'Administrative and academic records become difficult to reconcile across terms and departments.',
        'Different school staff need tailored permissions without exposing sensitive student or operational data.',
        'Multi-school SaaS deployments require strict tenant boundaries so one institution can never access another institution’s records.',
      ],
    },
    solution: {
      heading: 'A structured multi-tenant SaaS platform enforced at both UI and database layers',
      summary:
        'AROXY School unifies day-to-day school administration and academic management inside a typed React and TypeScript interface backed by PostgreSQL and Supabase, with tenant isolation and role-based access enforced directly at the database level.',
      outcomes: [
        'Centralized workspace for school administration, academic structures, and reporting workflows.',
        'Explicit role-based access control separating administrative, academic, and operational privileges.',
        'PostgreSQL Row-Level Security (RLS) policies designed to protect multi-tenant data integrity beyond frontend checks.',
      ],
    },
    engineeringHighlights: [
      {
        title: 'Multi-Tenant Isolation with PostgreSQL RLS',
        detail:
          'Scoped relational tables by tenant identity and paired authentication context with Row-Level Security policies so access rules hold consistently at the database layer.',
      },
      {
        title: 'Role-Based Access Control (RBAC)',
        detail:
          'Structured authentication, session verification, and role-aware route and interface guards to match real school administrative hierarchies.',
      },
      {
        title: 'Typed Domain Architecture in React & TypeScript',
        detail:
          'Modeled academic entities, administrative forms, and reporting views with strict TypeScript contracts to reduce regressions across interconnected modules.',
      },
      {
        title: 'Reporting & Data Management Workflows',
        detail:
          'Designed clear operational views for filtering, inspecting, and organizing student and academic records built for real daily school usage.',
      },
    ],
    architecture: {
      overview:
        'Layered client-to-database architecture ensuring clean separation between UI presentation, typed domain services, authentication state, and tenant-scoped PostgreSQL policies.',
      layers: [
        {
          layer: '01 · Client Application',
          components: ['React', 'TypeScript', 'Role-Aware Routing', 'Academic & Admin Views'],
          responsibility:
            'Delivers responsive dashboards, authentication screens, academic workflows, and reporting views with strict client-side typing.',
        },
        {
          layer: '02 · Auth & Access Layer',
          components: ['Supabase Auth', 'Session Guards', 'RBAC Policy Mapping'],
          responsibility:
            'Authenticates school users and binds active sessions to tenant context and institutional roles.',
        },
        {
          layer: '03 · Data & Security Layer',
          components: ['PostgreSQL', 'Row-Level Security (RLS)', 'Relational Academic Schema'],
          responsibility:
            'Enforces tenant boundaries, relational integrity across terms/classes/records, and secure query execution for reporting.',
        },
      ],
    },
    coverMedia: {
      id: 'aroxy-school-cover',
      src: '/projects/aroxy-school/dashboard.jpg',
      hasAsset: true,
      alt: 'AROXY School intelligence and academic performance analytics dashboard',
      caption:
        'Executive Analytics — Pass rates, attendance intelligence, and fee collection metrics',
      surfaceLabel: 'EXECUTIVE ANALYTICS',
      aspectRatio: '16/9',
      placeholderSpec:
        'Genuine AROXY School executive analytics dashboard at public/projects/aroxy-school/dashboard.jpg.',
    },
    gallery: [
      {
        id: 'aroxy-school-academics',
        src: '/projects/aroxy-school/academics.jpg',
        hasAsset: true,
        alt: 'AROXY School fast marks entry sheet for Senior 1 Mathematics',
        caption: 'Fast Marks Entry Sheet — Keyboard navigation, draft autosave, and DOS submission',
        surfaceLabel: 'MARKS ENTRY',
        aspectRatio: '16/9',
        placeholderSpec:
          'Genuine Marks Entry screenshot at public/projects/aroxy-school/academics.jpg.',
      },
      {
        id: 'aroxy-school-report-cards',
        src: '/projects/aroxy-school/report-cards.jpg',
        hasAsset: true,
        alt: 'AROXY School official Uganda CBC academic performance report card and PDF queue',
        caption: 'Official Report Cards — Uganda CBC competency reports with one-click PDF export',
        surfaceLabel: 'REPORT CARDS & PDF',
        aspectRatio: '16/9',
        placeholderSpec:
          'Genuine Report Cards screenshot at public/projects/aroxy-school/report-cards.jpg.',
      },
      {
        id: 'aroxy-school-audit-trail',
        src: '/projects/aroxy-school/audit-trail.jpg',
        hasAsset: true,
        alt: 'AROXY School immutable marks revision audit log trail with DOS approvals',
        caption: 'Immutable Audit Trail — Tamper-evident marks revisions and DOS approval records',
        surfaceLabel: 'AUDIT LOG TRAIL',
        aspectRatio: '16/9',
        placeholderSpec:
          'Genuine Audit Log Trail screenshot at public/projects/aroxy-school/audit-trail.jpg.',
      },
      {
        id: 'aroxy-school-profile',
        src: '/projects/aroxy-school/school-profile.jpg',
        hasAsset: true,
        alt: 'AROXY School multi-tenant institutional profile, branding, and UNEB center settings',
        caption:
          'Multi-Tenant School Profile — Institutional identity, branding, and UNEB center setup',
        surfaceLabel: 'TENANT PROFILE',
        aspectRatio: '16/9',
        placeholderSpec:
          'Genuine School Profile screenshot at public/projects/aroxy-school/school-profile.jpg.',
      },
      {
        id: 'aroxy-school-login',
        src: '/projects/aroxy-school/auth-login.webp',
        hasAsset: true,
        alt: 'AROXY School authentication and tenant access interface screenshot',
        caption: 'Authentication & Tenant Access — Live Supabase Auth & PostgreSQL RLS',
        surfaceLabel: 'AUTH & RLS ACCESS',
        aspectRatio: '16/9',
        placeholderSpec:
          'Genuine login screen capture at public/projects/aroxy-school/auth-login.webp.',
      },
    ],
    videoDemo: {
      webmSrc: null,
      mp4Src: null,
      posterSrc: '/projects/aroxy-school/dashboard.jpg',
      title: 'AROXY School Walkthrough Demo',
      caption:
        'Optional short screen recording showing authentication, dashboard navigation, and academic workflows.',
      placeholderSpec:
        'Optional: add /videos/aroxy-school-demo.webm and /videos/aroxy-school-demo.mp4, then set paths in src/data/projects.ts.',
    },
    links: {
      live: {
        label: 'Live Application',
        url: 'https://aroxy-school.vercel.app',
        placeholderNote: 'Add the live AROXY School URL in src/data/projects.ts when ready.',
      },
      github: {
        label: 'Private Repository',
        url: null,
        visibility: 'private',
        placeholderNote:
          'Private codebase — live pilot demo, genuine interface captures, and architecture breakdown are presented here.',
      },
    },
  },
  {
    slug: 'aroxy-technologies',
    number: '02',
    name: 'AROXY Technologies',
    category: 'Corporate Technology Website · Brand & Product Presentation',
    tagline:
      'A corporate web presence presenting a software company and its digital product ecosystem.',
    shortDescription:
      'A corporate technology website built to communicate the vision, engineering capabilities, and digital products of AROXY Technologies with responsive architecture and intentional interaction design.',
    role: 'Frontend Engineer & UI Architecture',
    context: 'Corporate Software Company Web Platform',
    brandNote:
      'Displayed faithfully with the existing AROXY Technologies brand identity preserved — no logo or brand redesign applied.',
    accentColor: '#A78BFA',
    stack: [
      'React',
      'Component Architecture',
      'Responsive CSS',
      'Modern UI Engineering',
      'Motion Design',
    ],
    technicalThemes: [
      'React component-driven architecture',
      'Responsive multi-breakpoint layout system',
      'Modern UI engineering & visual hierarchy',
      'Intentional animation & interaction design',
      'Corporate product & service presentation',
      'Preservation of existing AROXY brand identity',
    ],
    problem: {
      heading: 'Communicating technical credibility and product vision clearly on the web',
      summary:
        'A software company building multiple products needs a clear digital flagship that explains what it builds, reinforces its established brand identity, and performs reliably across mobile and desktop screens.',
      painPoints: [
        'Balancing corporate clarity with visual polish so prospective partners immediately understand the company’s offerings.',
        'Structuring reusable page sections so new products and company updates can be introduced cleanly.',
        'Ensuring interactions and animations enhance storytelling without slowing down everyday mobile browsers.',
      ],
    },
    solution: {
      heading: 'Modular React frontend engineered around crisp brand presentation',
      summary:
        'Engineered a component-based corporate website in React featuring cohesive hero storytelling, structured product showcases, and responsive layout grids while faithfully honoring the existing AROXY brand system.',
      outcomes: [
        'Clean section architecture supporting product highlights, capability overviews, and company positioning.',
        'Consistent responsive behavior from small mobile viewports through wide desktop screens.',
        'Restrained motion and interaction cues that guide visitors through the company’s product story.',
      ],
    },
    engineeringHighlights: [
      {
        title: 'Reusable Section & Product Presentation Components',
        detail:
          'Built composable React layout blocks for hero narratives, product feature showcases, and corporate messaging so content stays consistent and easy to extend.',
      },
      {
        title: 'Responsive Grid & Visual Discipline',
        detail:
          'Engineered adaptive typography and layout structures that preserve alignment and readability across phones, tablets, and desktop monitors.',
      },
      {
        title: 'Purposeful Interaction & Motion',
        detail:
          'Integrated subtle UI transitions and section reveals calibrated for smooth visual flow without distracting from core company messaging.',
      },
      {
        title: 'Brand Fidelity',
        detail:
          'Implemented the website to accurately reflect the established AROXY Technologies visual identity without altering its core mark or brand language.',
      },
    ],
    architecture: {
      overview:
        'Modular frontend presentation architecture built with React components, structured content sections, and responsive styling tokens.',
      layers: [
        {
          layer: '01 · Brand & Design Tokens',
          components: ['Existing AROXY Brand Palette', 'Typography Scale', 'Spacing Grid'],
          responsibility:
            'Preserves the established AROXY Technologies identity consistently across every section and breakpoint.',
        },
        {
          layer: '02 · Modular UI Sections',
          components: ['Hero Experience', 'Product Showcases', 'Navigation & Footer'],
          responsibility:
            'Encapsulates reusable React components for presenting company capabilities and digital solutions.',
        },
        {
          layer: '03 · Interaction & Responsive Layer',
          components: ['Motion Transitions', 'Responsive Breakpoints', 'Asset Optimization'],
          responsibility:
            'Delivers smooth browsing interactions and reliable loading across mobile and desktop environments.',
        },
      ],
    },
    coverMedia: {
      id: 'aroxy-tech-cover',
      src: '/projects/aroxy-technologies/hero.webp',
      hasAsset: true,
      alt: 'AROXY Technologies website hero experience screenshot',
      caption: 'Hero Experience — Innovate. Build. Empower. corporate flagship',
      surfaceLabel: 'HERO EXPERIENCE',
      aspectRatio: '16/10',
      placeholderSpec:
        'Drop genuine AROXY Technologies hero screenshot at public/projects/aroxy-technologies/hero.webp (preserving existing AROXY brand).',
    },
    gallery: [
      {
        id: 'aroxy-tech-products',
        src: '/projects/aroxy-technologies/products.webp',
        hasAsset: true,
        alt: 'AROXY Technologies product ecosystem page screenshot',
        caption: 'Product Ecosystem — Presenting AROXY platforms and solutions',
        surfaceLabel: 'PRODUCT ECOSYSTEM',
        aspectRatio: '16/10',
        placeholderSpec:
          'Drop genuine product section screenshot at public/projects/aroxy-technologies/products.webp.',
      },
      {
        id: 'aroxy-tech-responsive',
        src: '/projects/aroxy-technologies/responsive.webp',
        hasAsset: true,
        alt: 'AROXY Technologies engineering and technology architecture page screenshot',
        caption: 'Technology & Standards — Engineering capabilities and platform presentation',
        surfaceLabel: 'TECHNOLOGY PAGE',
        aspectRatio: '16/10',
        placeholderSpec:
          'Drop genuine responsive layout capture at public/projects/aroxy-technologies/responsive.webp.',
      },
    ],
    videoDemo: {
      webmSrc: null,
      mp4Src: '/videos/aroxy-technologies-demo.mp4',
      posterSrc: '/projects/aroxy-technologies/hero.webp',
      title: 'AROXY Technologies Live Walkthrough',
      caption:
        'Recorded preview showcasing the AROXY Technologies hero, motion, and product presentation.',
      placeholderSpec:
        'Optional: add /videos/aroxy-technologies-demo.webm for an additional WebM stream.',
    },
    links: {
      live: {
        label: 'Live Website',
        url: 'https://aroxywebsite.vercel.app',
        placeholderNote: 'Add the live AROXY Technologies URL in src/data/projects.ts when ready.',
      },
      github: {
        label: 'Private Repository',
        url: null,
        visibility: 'private',
        placeholderNote:
          'Private codebase — live pilot demo, genuine interface captures, and architecture breakdown are presented here.',
      },
    },
  },
  {
    slug: 'emirates-high-school',
    number: '03',
    name: 'Emirates High School',
    category: 'Institutional Web Platform · Client Project',
    tagline:
      'A modern institutional website built for prospective families, students, and school communication.',
    shortDescription:
      'A client-facing school website developed with React and TypeScript to present Emirates High School with structured institutional UX, clear admissions pathways, and responsive layouts.',
    role: 'Frontend Software Engineer (Client Project)',
    context: 'Client-Facing Educational Institution Website',
    accentColor: '#FF604A',
    stack: [
      'React',
      'TypeScript',
      'Responsive Architecture',
      'Component Systems',
      'Institutional UX',
    ],
    technicalThemes: [
      'React & TypeScript frontend architecture',
      'Component-based UI development',
      'Institutional website information architecture',
      'Admissions & prospective family UX',
      'Interactive UI components',
      'Responsive visual presentation for real school photography',
    ],
    problem: {
      heading: 'Helping families, students, and visitors navigate school information effortlessly',
      summary:
        'Educational institutions need a trustworthy digital front door where parents and prospective students can quickly understand academic programs, school life, and admissions steps from both phones and desktops.',
      painPoints: [
        'Prospective parents often visit school websites on mobile phones and need immediate clarity on admissions and contact information.',
        'Institutional content spans academics, campus life, news, and admissions — requiring disciplined information hierarchy.',
        'Real school photography must load cleanly and frame the institution authentically without layout shifts.',
      ],
    },
    solution: {
      heading: 'Structured React & TypeScript institutional frontend focused on clarity and trust',
      summary:
        'Built a responsive, component-driven web platform tailored to Emirates High School, organizing institutional messaging, admissions journeys, and authentic campus photography into an accessible, modern web experience.',
      outcomes: [
        'Clear navigation and content architecture guiding visitors smoothly toward admissions and key institutional details.',
        'Typed React component system making school announcements, sections, and media straightforward to maintain.',
        'Mobile-first responsive presentation designed for reliable viewing across diverse devices and connections.',
      ],
    },
    engineeringHighlights: [
      {
        title: 'Institutional UX & Admissions Flow',
        detail:
          'Structured page hierarchy so prospective parents and students can discover school identity, academics, and admissions pathways with minimal friction.',
      },
      {
        title: 'Type-Safe React Component Architecture',
        detail:
          'Developed modular TypeScript components for navigation, informational sections, media galleries, and interactive interfaces.',
      },
      {
        title: 'Photography-First Responsive Framing',
        detail:
          'Designed image containers and responsive grids to showcase authentic school photography cleanly across mobile and desktop aspect ratios.',
      },
      {
        title: 'Client-Ready Polish & Accessibility',
        detail:
          'Focused on readable typography, clear contrast, semantic structure, and intuitive interactive states appropriate for an educational institution.',
      },
    ],
    architecture: {
      overview:
        'Component-based React and TypeScript frontend architecture prioritizing semantic HTML, institutional content structure, and mobile responsiveness.',
      layers: [
        {
          layer: '01 · Information Architecture',
          components: ['Institutional Navigation', 'Admissions Pathways', 'Academic Overview'],
          responsibility:
            'Organizes school information clearly for prospective families, students, and community visitors.',
        },
        {
          layer: '02 · Typed UI Components',
          components: ['React + TypeScript Modules', 'Interactive Controls', 'Reusable Layouts'],
          responsibility:
            'Keeps page templates modular, strongly typed, and consistent across institutional sections.',
        },
        {
          layer: '03 · Media & Responsive Delivery',
          components: [
            'School Photography Framing',
            'Mobile Breakpoints',
            'Clean Visual Hierarchy',
          ],
          responsibility:
            'Presents real campus visuals and institutional content smoothly across screen sizes.',
        },
      ],
    },
    coverMedia: {
      id: 'emirates-cover',
      src: '/projects/emirates-high-school/homepage.webp',
      hasAsset: true,
      alt: 'Emirates High School website homepage screenshot',
      caption: 'Institutional Homepage — School identity, UNEB programmes, and primary navigation',
      surfaceLabel: 'WEBSITE HOMEPAGE',
      aspectRatio: '16/10',
      placeholderSpec:
        'Drop genuine Emirates High School website screenshot at public/projects/emirates-high-school/homepage.webp.',
    },
    gallery: [
      {
        id: 'emirates-admissions',
        src: '/projects/emirates-high-school/admissions.webp',
        hasAsset: true,
        alt: 'Emirates High School admissions and enrollment experience screenshot',
        caption: 'Admissions & Enrolment — 4-step enrollment guidance for families',
        surfaceLabel: 'ADMISSIONS EXPERIENCE',
        aspectRatio: '16/10',
        placeholderSpec:
          'Drop genuine admissions page screenshot at public/projects/emirates-high-school/admissions.webp.',
      },
      {
        id: 'emirates-campus',
        src: '/projects/emirates-high-school/campus-photography.webp',
        hasAsset: true,
        alt: 'Emirates High School campus gallery and institutional photography screenshot',
        caption: 'Campus Gallery — Authentic institutional photography presentation',
        surfaceLabel: 'SCHOOL PHOTOGRAPHY',
        aspectRatio: '16/10',
        placeholderSpec:
          'Drop real Emirates High School campus photography or gallery screenshot at public/projects/emirates-high-school/campus-photography.webp.',
      },
      {
        id: 'emirates-responsive',
        src: '/projects/emirates-high-school/responsive.webp',
        hasAsset: true,
        alt: 'Emirates High School academic programmes and departments screenshot',
        caption: 'Academic Programmes — O-Level & A-Level curriculum presentation',
        surfaceLabel: 'ACADEMIC PROGRAMMES',
        aspectRatio: '16/10',
        placeholderSpec:
          'Drop genuine responsive layout capture at public/projects/emirates-high-school/responsive.webp.',
      },
    ],
    videoDemo: {
      webmSrc: null,
      mp4Src: null,
      posterSrc: '/projects/emirates-high-school/homepage.webp',
      title: 'Emirates High School Website Tour',
      caption:
        'Optional short video walkthrough of the homepage, admissions journey, and responsive navigation.',
      placeholderSpec:
        'Optional: add /videos/emirates-high-school-demo.webm and /videos/emirates-high-school-demo.mp4, then set paths in src/data/projects.ts.',
    },
    links: {
      live: {
        label: 'Live Website',
        url: 'https://emirates-school-website.vercel.app',
        placeholderNote:
          'Add the live Emirates High School URL in src/data/projects.ts when ready.',
      },
      github: {
        label: 'Private Repository',
        url: null,
        visibility: 'private',
        placeholderNote:
          'Private codebase — live pilot demo, genuine interface captures, and architecture breakdown are presented here.',
      },
    },
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectCaseStudy | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectCaseStudy {
  const index = projects.findIndex((project) => project.slug === currentSlug);
  const nextIndex = index === -1 ? 0 : (index + 1) % projects.length;
  return projects[nextIndex]!;
}
