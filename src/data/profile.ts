import type { ProfileConfig } from '@/types/portfolio';

/**
 * CENTRALIZED PERSONAL PROFILE CONFIGURATION
 * -----------------------------------------------------------------------------
 * Single source of truth for ASTRON XOM's personal branding, contact channels,
 * availability status, and engineering journey milestones.
 */
export const profile: ProfileConfig = {
  fullName: 'ASTRON XOM',
  isNamePlaceholder: false,
  monogram: 'AX',
  professionalTitle: 'Software Engineer | Full-Stack Developer | Product Builder',
  positioningPillars: ['Software Engineer', 'Full-Stack Developer', 'Product Builder'],
  heroHeadline: 'I BUILD DIGITAL PRODUCTS THAT MOVE IDEAS FORWARD.',
  heroSupportingStatement:
    'Software engineer and product builder focused on crafting thoughtful digital experiences, scalable applications and technology that solves real-world problems.',
  shortBio:
    'Based in Uganda, I design and engineer web and full-stack software products with a focus on clean architecture, dependable data systems, and interfaces that feel calm and deliberate.',
  aboutNarrative: [
    'I approach software engineering as a craft rooted in usefulness. Whether architecting a multi-tenant school management platform or shaping a responsive institutional web experience, my priority is translating real operational problems into clear, maintainable systems.',
    'My work spans the full product lifecycle — from structuring relational databases, authentication, and role-based security rules on the backend to crafting accessible, responsive interfaces on the frontend. I am also actively expanding across mobile development with React Native and Expo to bring cohesive products to more users.',
    'Good engineering rarely happens by accident. I believe in breaking complex problems down into small, well-typed modules, choosing pragmatic tools that stay reliable on modest hardware and slower networks, and learning continuously through every product I build and ship.',
  ],
  location: {
    country: 'Uganda',
    regionLabel: 'Uganda · East Africa',
    timezone: 'Africa/Kampala',
  },
  availability: {
    active: true,
    label: 'Available for Software Engineering Roles & Select Projects',
    detail: 'Open to full-time roles, freelance engagements, and international collaborations.',
  },
  portrait: {
    src: '/images/portrait.webp',
    // Keep false to display the Editorial Engineer Dossier card in the hero; flip to true if you add public/images/portrait.webp later.
    hasAsset: false,
    alt: 'ASTRON XOM — Software Engineer & Product Builder',
    caption: 'ASTRON XOM — Uganda',
    placeholderInstructions:
      'Optional: place a portrait photo at public/images/portrait.webp and set hasAsset: true.',
  },
  heroVideo: {
    webmSrc: null,
    mp4Src: null,
    posterSrc: null,
    title: 'Optional Hero Showreel Loop',
    caption: 'Optional muted ambient background loop',
    placeholderSpec: 'Optional: add /videos/hero-loop.webm and /videos/hero-loop.mp4',
  },
  contact: {
    email: 'astronxom@gmail.com',
    emailPlaceholder: 'astronxom@gmail.com',
    whatsapp: {
      displayNumber: '+256 702 936 942',
      url: 'https://wa.me/256702936942',
    },
    github: {
      label: 'GitHub',
      url: 'https://github.com/astronxom-coder',
      placeholderNote: 'GitHub profile',
      visibility: 'public',
    },
    portfolioRepo: {
      label: 'Portfolio Source Code',
      url: 'https://github.com/astronxom-coder/astron-portfolio',
      placeholderNote: 'Public GitHub repository for this portfolio',
      visibility: 'public',
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/astron-xom-68a5b7404',
      placeholderNote: 'LinkedIn profile',
      visibility: 'public',
    },
    resume: {
      label: 'Resume / CV',
      url: null,
      placeholderNote:
        'Available on request via email or WhatsApp (or place PDF in public/resume/resume.pdf)',
    },
  },
  timeline: [
    {
      id: 'milestone-aroxy-school',
      period: 'Active Flagship',
      category: 'Product Milestone',
      title: 'Architecting AROXY School',
      organization: 'Multi-Tenant Education SaaS · Uganda',
      summary:
        'Designing and building a production-pilot multi-tenant school management platform tailored to Ugandan UNEB & CBC workflows using React, TypeScript, Supabase, PostgreSQL RLS, and immutable marks audit trails.',
    },
    {
      id: 'milestone-client-web',
      period: 'Shipped Platforms',
      category: 'Engineering',
      title: 'AROXY Technologies & Emirates High School',
      organization: 'Corporate & Institutional Web Engineering',
      summary:
        'Engineered responsive corporate and client-facing institutional web platforms in React and TypeScript with modular component systems, structured admissions UX, and clean motion.',
    },
    {
      id: 'milestone-fullstack-mobile',
      period: 'Ongoing Craft',
      category: 'Learning',
      title: 'Full-Stack Depth & Cross-Platform Mobile',
      organization: 'Backend, Databases & Mobile Systems',
      summary:
        'Expanding backend engineering with Node.js, Python, and REST APIs alongside relational PostgreSQL architecture and cross-platform mobile development using React Native and Expo.',
    },
    {
      id: 'milestone-foundation',
      period: 'Core Foundation',
      category: 'Education',
      title: 'Applied Software Engineering & Product Architecture',
      organization: 'Continuous Self-Directed & Project-Based Study',
      summary:
        'Built strong engineering fundamentals through hands-on system design, SQL & relational database modeling, TypeScript discipline, and shipping real web products end to end.',
    },
  ],
};
