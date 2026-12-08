# Portfolio Architecture

## Overview

The web portfolio is organized as a feature-based React 19 + strict TypeScript application powered by Vite 6 and Tailwind CSS 4. The separate React Native + Expo app lives independently in `mobile/` and shares no build dependencies with the web bundle.

## Directory Layout

```text
src/
├── app/
│   ├── App.tsx                       # ErrorBoundary + Framer Motion reducedMotion config
│   └── router.tsx                    # React Router v7 with lazy-loaded case studies & 404
├── animations/
│   ├── gsapConfig.ts                 # GSAP + ScrollTrigger setup (ignoreMobileResize: true)
│   └── motionPresets.ts              # Shared Framer Motion curves & route transitions
├── components/
│   ├── layout/                       # Navbar, Footer, PageLayout, CustomCursor, SmoothScrollProvider, ErrorBoundary
│   └── ui/                           # Button, SectionHeading, ChapterTransition, MediaFrame, VideoShowcase, TechnologyBadge, InstallAppPrompt
├── data/
│   ├── navigation.ts                 # Primary navigation links
│   ├── philosophy.ts                 # Five engineering principles
│   ├── profile.ts                    # ASTRON XOM profile, contact channels, timeline
│   ├── projects.ts                   # Flagship case studies & verified public media paths
│   └── technologies.ts               # Categorized stack with honest status labels
├── features/
│   ├── hero/                         # HomePage, IntroCurtain, HeroSection, HeroWebGLSculpture (lazy), SculptureFallback
│   ├── projects/                     # SelectedProjectsSection, AroxySchoolShowcase, AroxyTechShowcase, EmiratesSchoolShowcase, ProjectDetailPage, ScreenshotGallery
│   ├── skills/                       # CapabilitiesSection (Interactive SVG Constellation + Inspector)
│   ├── about/                        # AboutSection (Editorial Spread + Interactive Timeline), PhilosophySection (Kinetic Manifesto)
│   ├── contact/                      # ContactSection (Closing Scene + Inquiry Brief Composer)
│   └── not-found/                    # Editorial 404 route
├── hooks/                            # useReducedMotion, useActiveSection, useDocumentMeta, useKampalaClock, usePwaInstall
├── lib/                              # links.ts, seo.ts
├── styles/                           # tokens.css, index.css
└── types/                            # portfolio.ts
```

## Motion & Visual Engineering Strategy

1. **Zero-Dependency Custom GLSL WebGL Sculpture (`HeroWebGLSculpture.tsx`):**
   - Dynamically imported via `React.lazy` so initial page parse stays fast.
   - Renders a custom SDF raymarched liquid-prism geometry using native WebGL1 shaders.
   - Automatically pauses `requestAnimationFrame` when offscreen (`IntersectionObserver`) or backgrounded (`document.hidden`), caps DPR on mobile, and falls back to `SculptureFallback.tsx` (SVG) on WebGL errors or `prefers-reduced-motion`.
2. **Coordinated GSAP + Framer Motion + Lenis:**
   - Desktop fine-pointer devices run Lenis synchronized to `gsap.ticker` alongside GSAP ScrollTrigger timelines, scrubbed hero transitions, and chapter bridges.
   - Mobile/touch viewports bypass heavy ScrollTrigger scrubbing (`ignoreMobileResize: true` + viewport detection) and deliver responsive, GPU-friendly Framer Motion & CSS animations instead, preventing scroll stalls on low-powered Android devices.
3. **Genuine Media Discipline:**
   - All project screenshots and the AROXY Technologies MP4 demo reside in `public/projects/` and `public/videos/`.
   - Video elements lazy-load via `IntersectionObserver`, pause automatically offscreen, display poster fallbacks, and skip caching in `public/sw.js` to protect mobile storage.
