export type ProficiencyStatus = 'Experienced' | 'Building' | 'Practicing' | 'Learning';

export type TechnologyCategoryId = 'frontend' | 'mobile' | 'backend' | 'databases' | 'tools';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export interface EditableLink {
  label: string;
  /** Set to a real URL (e.g. https://...) when ready. Leave null if private or unavailable. */
  url: string | null;
  placeholderNote: string;
  visibility?: 'public' | 'private';
}

export interface AvailabilityConfig {
  active: boolean;
  label: string;
  detail: string;
}

export interface TimelineMilestone {
  id: string;
  period: string;
  category: 'Education' | 'Engineering' | 'Product Milestone' | 'Learning';
  title: string;
  organization: string;
  summary: string;
  isPlaceholder?: boolean;
}

export interface ProfileConfig {
  fullName: string;
  isNamePlaceholder: boolean;
  monogram: string;
  professionalTitle: string;
  positioningPillars: readonly string[];
  heroHeadline: string;
  heroSupportingStatement: string;
  shortBio: string;
  aboutNarrative: readonly string[];
  location: {
    country: string;
    regionLabel: string;
    timezone: string;
  };
  availability: AvailabilityConfig;
  portrait: {
    src: string;
    /** Set to true once you place your real portrait file at `public/images/portrait.webp`. */
    hasAsset: boolean;
    alt: string;
    caption: string;
    placeholderInstructions: string;
  };
  heroVideo?: VideoAssetConfig;
  contact: {
    email: string | null;
    emailPlaceholder: string;
    whatsapp: {
      displayNumber: string;
      url: string;
    };
    github: EditableLink;
    portfolioRepo: EditableLink;
    linkedin: EditableLink;
    resume: EditableLink;
  };
  timeline: readonly TimelineMilestone[];
}

export interface TechnologyItem {
  name: string;
  status: ProficiencyStatus;
  focus: string;
}

export interface TechnologyCategory {
  id: TechnologyCategoryId;
  code: string;
  label: string;
  summary: string;
  items: readonly TechnologyItem[];
}

export interface ProjectImageSlot {
  id: string;
  src: string;
  /** Set to true once the real screenshot exists in `public/projects/...`. */
  hasAsset: boolean;
  alt: string;
  caption: string;
  surfaceLabel: string;
  aspectRatio: '16/10' | '16/9' | '4/3';
  placeholderSpec: string;
}

export interface VideoAssetConfig {
  /** Relative path in public/videos/... e.g. '/videos/aroxy-school-demo.webm' */
  webmSrc: string | null;
  /** Relative path in public/videos/... e.g. '/videos/aroxy-school-demo.mp4' */
  mp4Src: string | null;
  /** Poster image path in public/projects/... */
  posterSrc: string | null;
  title: string;
  caption: string;
  placeholderSpec: string;
}

export interface ArchitectureLayer {
  layer: string;
  components: readonly string[];
  responsibility: string;
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  role: string;
  context: string;
  brandNote?: string;
  accentColor: string;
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
  engineeringHighlights: readonly {
    title: string;
    detail: string;
  }[];
  architecture: {
    overview: string;
    layers: readonly ArchitectureLayer[];
  };
  coverMedia: ProjectImageSlot;
  gallery: readonly ProjectImageSlot[];
  videoDemo: VideoAssetConfig;
  links: {
    live: EditableLink;
    github: EditableLink;
  };
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  statement: string;
  practice: string;
}
