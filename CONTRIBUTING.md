# Contributing

This repository hosts a personal software engineering portfolio. Bug reports, accessibility suggestions, and performance improvements are welcome.

## Development Workflow

1. Fork or branch from `main`.
2. Install dependencies with `npm install`.
3. Follow the existing TypeScript strict rules and Prettier formatting.
4. Before opening a pull request, run:
   - `npm run typecheck`
   - `npm run lint`
   - `npm run format:check`
   - `npm run build`

## Standards

- Keep content configuration in `src/data/` and presentation components in `src/features/` or `src/components/`.
- Never commit secrets, credentials, or private personal data.
- Preserve accessibility (semantic HTML, keyboard navigation, contrast, and `prefers-reduced-motion`).
