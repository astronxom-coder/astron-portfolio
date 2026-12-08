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
  heroHeadline: 'I TURN IDEAS INTO DIGITAL EXPERIENCES.',
  heroSupportingStatement:
    'Software engineer and product builder in Uganda crafting expressive interfaces, resilient full-stack systems, and practical digital products.',
  shortBio:
    'Based in Uganda, I design and engineer web, full-stack, and mobile software with a focus on thoughtful architecture, dependable data systems, and expressive interactive craft.',
  aboutNarrative: [
    'I approach software engineering as an intersection of architecture and human experience. Whether designing multi-tenant data isolation for schools or shaping an expressive institutional website, my goal is turning real operational challenges into clear, memorable software.',
    'My work moves across the full product stack — structuring PostgreSQL schemas, authentication, and Row-Level Security policies on the backend while engineering fluid, accessible interfaces in React and TypeScript on the frontend, and extending into cross-platform mobile apps with React Native and Expo.',
    'Good software should feel effortless even on modest hardware and slower connections. I prefer well-typed modular codebases, honest engineering trade-offs, and continuous experimentation that raises the bar on every project I build.',
  ],
  location: {
    country: 'Uganda',
    regionLabel: 'Uganda · East Africa',
    timezone: 'Africa/Kampala',
  },
  availability: {
    active: true,
    label: 'Available for Engineering Roles & Select Collaborations',
    detail: 'Open to software engineering roles, freelance builds, and international teams.',
  },
  portrait: {
    src: '/images/portrait.webp',
    // No personal portrait photograph supplied yet; Hero & About render bespoke editorial visual compositions until a real photo is added.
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
      placeholderNote: 'Available on request via email (or drop PDF into public/resume/resume.pdf)',
    },
  },
  timeline: [
    {
      id: 'milestone-aroxy-school',
      period: 'ACTIVE BUILD',
      category: 'Product Milestone',
      title: 'Architecting AROXY School',
      organization: 'Multi-Tenant Education SaaS · Pilot Environment',
      summary:
        'Designing and building a multi-tenant school management SaaS platform tailored to Ugandan UNEB & CBC workflows with React, TypeScript, Supabase, PostgreSQL RLS, and an immutable marks audit trail.',
    },
    {
      id: 'milestone-client-web',
      period: 'WEB PLATFORMS',
      category: 'Engineering',
      title: 'AROXY Technologies & Emirates High School',
      organization: 'Corporate & Institutional Web Engineering',
      summary:
        'Engineered responsive corporate and client-facing institutional web platforms in React and TypeScript with modular component systems, structured admissions UX, and interactive visual storytelling.',
    },
    {
      id: 'milestone-fullstack-mobile',
      period: 'ONGOING CRAFT',
      category: 'Learning',
      title: 'Full-Stack Depth & Cross-Platform Mobile',
      organization: 'Backend, Databases & Mobile Systems',
      summary:
        'Expanding backend engineering with Node.js, Python, and REST APIs alongside relational PostgreSQL architecture and native mobile development using React Native and Expo.',
    },
    {
      id: 'milestone-foundation',
      period: 'FOUNDATION',
      category: 'Education',
      title: 'Applied Software Engineering & Product Systems',
      organization: 'Self-Directed & Project-Driven Engineering',
      summary:
        'Built strong engineering fundamentals through hands-on system design, SQL & relational data modeling, strict TypeScript practices, and building real web and mobile software from scratch.',
    },
  ],
};
