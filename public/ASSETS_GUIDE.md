# Public Assets Guide

Drop authentic media assets into these folders, then set the matching `hasAsset: true` flag in `src/data/profile.ts` or `src/data/projects.ts` to replace the editorial media slots across the portfolio:

- `public/images/portrait.webp` — Your professional portrait (4:5 ratio, e.g. 900x1125px)
- `public/projects/aroxy-school/` — `dashboard.webp`, `auth-login.webp`, `academics.webp`, `reporting.webp`
- `public/projects/aroxy-technologies/` — `hero.webp`, `products.webp`, `responsive.webp`
- `public/projects/emirates-high-school/` — `homepage.webp`, `admissions.webp`, `campus-photography.webp`, `responsive.webp`
- `public/videos/` — Optional `.webm` and `.mp4` walkthrough demos (configure paths in `src/data/projects.ts`)
- `public/resume/` — Place your resume PDF here (e.g. `resume.pdf`) and set `profile.contact.resume.url = '/resume/resume.pdf'` in `src/data/profile.ts`
