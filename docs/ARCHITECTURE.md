# Portfolio Architecture

## Directory Structure

```text
src/
├── app/
│   ├── App.tsx                  # Root providers (ErrorBoundary, MotionConfig)
│   └── router.tsx               # Route tree with lazy-loaded case studies & 404
├── animations/
│   ├── gsapConfig.ts            # Idempotent GSAP + ScrollTrigger setup
│   └── motionPresets.ts         # Shared Framer Motion curves & page transitions
├── components/
│   ├── layout/
│   │   ├── CustomCursor.tsx     # Desktop fine-pointer magnetic cursor indicator
│   │   ├── ErrorBoundary.tsx    # Graceful UI error recovery
│   │   ├── Footer.tsx           # Editorial footer with Uganda local time
│   │   ├── Navbar.tsx           # Responsive header + accessible mobile drawer
│   │   ├── PageLayout.tsx       # Shared semantic shell + skip link
│   │   └── SmoothScrollProvider.tsx # Desktop Lenis synced to GSAP ticker
│   └── ui/
│       ├── Button.tsx           # Polymorphic magnetic CTA button
│       ├── MediaFrame.tsx       # Authentic media loader + editorial slot fallback
│       ├── ProjectCard.tsx      # Flagship project preview card
│       ├── SectionHeading.tsx   # Indexed editorial section header
│       ├── TechnologyBadge.tsx  # Honest status-labeled capability card/tag
│       └── VideoShowcase.tsx    # Lazy-loaded WebM/MP4/poster player
├── data/
│   ├── navigation.ts            # Primary navigation items
│   ├── philosophy.ts            # Five core engineering principles
│   ├── profile.ts               # Editable personal metadata, bio, contact, timeline
│   ├── projects.ts              # Flagship project case studies & media slots
│   └── technologies.ts          # Categorized stack with honest proficiency labels
├── features/
│   ├── about/                   # AboutSection + PhilosophySection
│   ├── contact/                 # ContactSection + client-side brief composer
│   ├── hero/                    # HomePage + HeroSection
│   ├── not-found/               # Editorial 404 route
│   ├── projects/                # SelectedProjectsSection + ProjectDetailPage + ScreenshotGallery
│   └── skills/                  # CapabilitiesSection with interactive category tabs
├── hooks/
│   ├── useActiveSection.ts      # IntersectionObserver scrollspy for navigation
│   ├── useDocumentMeta.ts       # Per-route title, description, OG & canonical sync
│   ├── useKampalaClock.ts       # Live East Africa Time (EAT) formatter
│   └── useReducedMotion.ts      # Reactive prefers-reduced-motion media query hook
├── lib/
│   ├── links.ts                 # Safe URL/email placeholder guards & mailto builder
│   └── seo.ts                   # Canonical URL resolver
├── styles/
│   ├── tokens.css               # Design system custom properties
│   └── index.css                # Tailwind v4 theme tokens & reduced-motion CSS
└── types/
    └── portfolio.ts             # Strict TypeScript domain interfaces
```

## Key Architectural Decisions

### 1. Separation of Content & Presentation
All editable identity fields, project metadata, links, and capability statuses live in `src/data/`. Components consume strictly typed structures from `src/types/portfolio.ts`, allowing updates without touching layout or animation logic.

### 2. Honest Media & Placeholder Architecture
`MediaFrame` attempts to render real project screenshots and portrait photography from `public/`. When an asset has not been supplied yet, it displays an architectural **Media Slot** frame labeled with the exact target path rather than presenting fabricated UI as real work.

### 3. Performance & Low-End Mobile Discipline
- Secondary routes (`ProjectDetailPage`, `NotFoundPage`) are lazy-loaded with `React.lazy`.
- Vendor chunks (`react`, `framer-motion`, `gsap`/`lenis`, `lucide-react`) are split in `vite.config.ts`.
- Lenis smooth scrolling and the custom desktop cursor are only initialized on fine-pointer desktop devices (`(pointer: fine)`) and disabled whenever `prefers-reduced-motion: reduce` is active.
- Video demonstrations use `IntersectionObserver` lazy loading with WebM primary sources, MP4 fallbacks, and poster frames.
