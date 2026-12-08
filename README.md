# ASTRON XOM — Creative Software Engineer Portfolio

An expressive, art-directed personal software engineering portfolio built with React 19, TypeScript, Vite 6, Tailwind CSS 4, GSAP ScrollTrigger, Framer Motion, Lenis, and a custom zero-dependency GLSL WebGL generative sculpture.

> **Live Website:** https://astron-portfolio.vercel.app  
> **Positioning:** Software Engineer | Full-Stack Developer | Product Builder — Uganda

---

## Creative & Technical Highlights

- **Distinct Visual Chapters:** Built around an experimental studio palette — Midnight Plum (`#171326`), Electric Coral (`#FF604A`), Digital Lavender (`#A78BFA`), Warm Canvas (`#F8F4EC`), and Acid Lime (`#D8FF64`) — pairing **Syne**, **Space Grotesk**, **Inter**, and **IBM Plex Mono**.
- **Cinematic Opening Sequence & Live WebGL Sculpture:**
  - Skippable first-visit intro curtain (`IntroCurtain`) with masked monogram and color-wipe reveal.
  - Lazy-loaded custom **GLSL raymarched SDF generative sculpture** (`HeroWebGLSculpture`) with pointer/touch tilt, IntersectionObserver pause, low-DPR mobile optimization, and a bespoke SVG fallback (`SculptureFallback`) when WebGL is unavailable or `prefers-reduced-motion` is enabled.
- **Three Tailored Project Showcases:**
  1. **AROXY School** — Interactive multi-screen browser window switching across 6 genuine captures (`dashboard.jpg`, `academics.jpg`, `report-cards.jpg`, `audit-trail.jpg`, `school-profile.jpg`, `auth-login.webp`).
  2. **AROXY Technologies** — Theatrical video + stills stage featuring the lazy-loaded walkthrough video (`aroxy-technologies-demo.mp4`), poster fallback, and faithful preservation of the existing AROXY brand.
  3. **Emirates High School** — Photography-led interactive gallery showcase celebrating real institutional photography, admissions UX, and academic pages.
- **Interactive Engineering Universe:** SVG technology constellation + domain inspector covering Frontend, Mobile, Backend, Databases, and Tools with honest working statuses (`Experienced`, `Building`, `Practicing`, `Learning`).
- **Kinetic Philosophy Manifesto & Editorial About Spread:** Interactive principle spotlight, expandable milestone timeline, and a dramatic closing contact scene (`"LET'S BUILD SOMETHING THAT MATTERS."`).
- **Independent Native Mobile App:** A separate React Native + Expo application lives in [`mobile/`](mobile/README.md) with EAS Build configuration for Android `.apk`, Google Play Store `.aab`, and Apple App Store `.ipa`.

---

## Commands

```bash
npm install           # Install dependencies
npm run dev           # Local Vite development server
npm run typecheck     # Strict TypeScript check
npm run lint          # ESLint static analysis
npm run format:check  # Prettier formatting check
npm run build         # Production build (dist/)
npm run preview       # Preview production bundle locally
```

---

## Documentation

- Architecture & motion system: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- Content & asset customization: [`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md) and [`public/ASSETS_GUIDE.md`](public/ASSETS_GUIDE.md)
- Native React Native Expo app: [`mobile/README.md`](mobile/README.md)
- License: [`LICENSE`](LICENSE) (MIT)
