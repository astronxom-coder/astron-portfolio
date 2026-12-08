# Content & Asset Guide

All portfolio copy, links, capabilities, and project case studies are data-driven inside `src/data/`:

- **Profile, Contact & Timeline:** `src/data/profile.ts`
- **Flagship Projects & Media Paths:** `src/data/projects.ts`
- **Engineering Capabilities:** `src/data/technologies.ts`
- **Engineering Philosophy:** `src/data/philosophy.ts`

## Verified Active Media Assets

- `public/projects/aroxy-school/`: `dashboard.jpg`, `academics.jpg`, `report-cards.jpg`, `audit-trail.jpg`, `school-profile.jpg`, `auth-login.webp`
- `public/projects/aroxy-technologies/`: `hero.webp`, `products.webp`, `responsive.webp`
- `public/videos/aroxy-technologies-demo.mp4`
- `public/projects/emirates-high-school/`: `homepage.webp`, `admissions.webp`, `campus-photography.webp`, `responsive.webp`

## Optional Future Additions

- **Portrait Photo:** Drop a crisp portrait at `public/images/portrait.webp` and flip `profile.portrait.hasAsset = true` in `src/data/profile.ts`.
- **Resume PDF:** Drop your PDF at `public/resume/resume.pdf` and set `profile.contact.resume.url = '/resume/resume.pdf'` in `src/data/profile.ts`.
