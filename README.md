# Personal Software Engineer Portfolio

A custom-engineered personal software engineering portfolio designed around editorial typography, intentional motion, clean architecture, and detailed case studies for real-world products.

> **Positioning:** Software Engineer | Full-Stack Developer | Product Builder — Uganda

---

## Highlights

- **Distinctive Editorial Visual Identity:** Built on a warm ivory (`#F5F3EE`) and deep ink (`#101827`) editorial system with electric blue (`#315CFF`) interactive accents, lime (`#C7F36B`) status signals, and Space Grotesk / Inter / IBM Plex Mono typography.
- **Data-Driven Case Studies:** Dedicated routes (`/work/:slug`) with problem/solution breakdowns, engineering highlights, layered architecture views, interactive screenshot lightbox galleries, and optional lazy-loaded WebM/MP4 video showcases for:
  1. **AROXY School** — Multi-tenant school management SaaS platform for the Ugandan education environment.
  2. **AROXY Technologies** — Corporate technology website (preserving the existing AROXY brand identity).
  3. **Emirates High School** — Client-facing institutional school website.
- **Honest Capability Representation:** Technologies categorized across Frontend, Mobile, Backend, Databases, and Tools with configurable status labels (`Experienced`, `Building`, `Practicing`, `Learning`) instead of fabricated percentages.
- **Motion Discipline & Accessibility:** GSAP ScrollTrigger storytelling + Framer Motion transitions + desktop Lenis smooth scroll with full `prefers-reduced-motion` support and native mobile touch performance.
- **Zero Fabricated Content:** Personal metadata, URLs, portrait, screenshots, and resume use explicit, cleanly documented placeholders so nothing is misrepresented.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript (Strict Mode) |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 + CSS Design Tokens |
| Motion | GSAP + ScrollTrigger, Framer Motion, Lenis |
| Routing | React Router v7 (lazy-loaded secondary routes) |
| Icons | Lucide React |
| Code Quality | ESLint 9, TypeScript-ESLint, Prettier |

---

## Getting Started

### Prerequisites

- Node.js `>= 20.x`
- npm `>= 10.x`

### Installation

```bash
git clone https://github.com/astronxom-coder/astron-portfolio.git
cd astron-portfolio
npm install
```

### Local Development

```bash
npm run dev
```

### Verification Commands

```bash
npm run typecheck      # Strict TypeScript check
npm run lint           # ESLint static analysis
npm run format:check   # Prettier formatting check
npm run build          # Production typecheck + Vite bundle
npm run preview        # Preview production build locally
```

---

## Environment Configuration

This site requires **no API keys or backend secrets**. Only one optional public variable is supported for canonical SEO URLs:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_SITE_URL` | Optional | Production canonical origin (e.g. `https://yourdomain.com`). |

Never commit `.env`, `.env.local`, private keys, or service-role credentials.

---

## Customizing Content & Assets

All personal details, technologies, and project case studies are separated cleanly from UI components:

- **Personal Profile, Contact & Timeline:** [`src/data/profile.ts`](src/data/profile.ts)
- **Flagship Projects & Links:** [`src/data/projects.ts`](src/data/projects.ts)
- **Engineering Capabilities:** [`src/data/technologies.ts`](src/data/technologies.ts)
- **Engineering Philosophy:** [`src/data/philosophy.ts`](src/data/philosophy.ts)
- **Media Assets:** See [`docs/CONTENT_GUIDE.md`](docs/CONTENT_GUIDE.md) and [`public/ASSETS_GUIDE.md`](public/ASSETS_GUIDE.md) for exact screenshot, portrait, video, and resume drop-in paths.

---

## Native Mobile App (iOS & Android)

A full native **React Native + Expo** mobile app lives in [`mobile/`](mobile/README.md) with offline-bundled project media, native tab & case-study stack navigation, 1024×1024 store icons, and preconfigured **EAS Build** profiles for direct Android `.apk`, Google Play Store `.aab`, and Apple App Store `.ipa` releases.

---

## Architecture Overview

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the complete folder architecture, routing model, media fallback design, and motion strategy.

---

## Deployment (Vercel)

1. Push your repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep the detected Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Optional: Set `VITE_SITE_URL` in Project Settings → Environment Variables to match your production domain.
5. Update canonical URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.

SPA rewrites for `/work/:slug` are preconfigured in [`vercel.json`](vercel.json).

---

## License

MIT License — see [`LICENSE`](LICENSE) (replace the copyright holder placeholder with your full name).
