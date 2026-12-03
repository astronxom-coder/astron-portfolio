# Content & Asset Replacement Checklist

Use this checklist to replace all clearly marked placeholders with your authentic details and real project media before sharing publicly on LinkedIn or GitHub.

## 1. Personal Details (`src/data/profile.ts`)

- [ ] Replace `fullName` (`'[Your Full Name]'`) and set `isNamePlaceholder: false`
- [ ] Update `monogram` (2–3 initials used in the navbar, footer, and favicon)
- [ ] Review `availability.label` and `availability.detail`
- [ ] Update `contact.email` with your real email address
- [ ] Update `contact.github.url` and `contact.linkedin.url`
- [ ] Place your resume PDF at `public/resume/resume.pdf` and set `contact.resume.url = '/resume/resume.pdf'`
- [ ] Update dates and education details in `timeline`

## 2. Portrait Photography (`public/images/`)

- [ ] Add a crisp portrait photograph at `public/images/portrait.webp` (4:5 aspect ratio, e.g. `900×1125px`, WebP compressed under 250KB).
- [ ] Set `profile.portrait.hasAsset = true` in `src/data/profile.ts`.

## 3. Project Screenshots & Links (`src/data/projects.ts` + `public/projects/`)

After dropping any genuine screenshot into its target path below, flip its matching `hasAsset` flag from `false` to `true` in `src/data/projects.ts` so `MediaFrame` loads the file directly with zero wasted 404 requests for unpopulated slots.

### Project 01 — AROXY School
- [ ] `public/projects/aroxy-school/dashboard.webp`
- [ ] `public/projects/aroxy-school/auth-login.webp`
- [ ] `public/projects/aroxy-school/academics.webp`
- [ ] `public/projects/aroxy-school/reporting.webp`
- [ ] Optional demo video: `public/videos/aroxy-school-demo.webm` + `.mp4`
- [ ] Live & GitHub URLs in `src/data/projects.ts`

### Project 02 — AROXY Technologies (preserve existing AROXY brand)
- [ ] `public/projects/aroxy-technologies/hero.webp`
- [ ] `public/projects/aroxy-technologies/products.webp`
- [ ] `public/projects/aroxy-technologies/responsive.webp`
- [ ] Optional demo video: `public/videos/aroxy-technologies-demo.webm` + `.mp4`
- [ ] Live & GitHub URLs in `src/data/projects.ts`

### Project 03 — Emirates High School
- [ ] `public/projects/emirates-high-school/homepage.webp`
- [ ] `public/projects/emirates-high-school/admissions.webp`
- [ ] `public/projects/emirates-high-school/campus-photography.webp`
- [ ] `public/projects/emirates-high-school/responsive.webp`
- [ ] Optional demo video: `public/videos/emirates-high-school-demo.webm` + `.mp4`
- [ ] Live & GitHub URLs in `src/data/projects.ts`

## 4. Capabilities Review (`src/data/technologies.ts`)

- [ ] Verify each technology's honest working status (`Experienced`, `Building`, `Practicing`, `Learning`).

## 5. Production SEO (`index.html`, `public/robots.txt`, `public/sitemap.xml`)

- [ ] Replace `https://your-portfolio-domain.example` with your real deployed domain.
- [ ] Update `public/og-image.svg` / `public/og-image.png` monogram (`YN`) and name if desired.
- [ ] Update copyright holder in `LICENSE`.
