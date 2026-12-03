import type { PhilosophyPrinciple } from '@/types/portfolio';

export const engineeringPhilosophy: readonly PhilosophyPrinciple[] = [
  {
    number: '01',
    title: 'Build with purpose.',
    statement:
      'Every feature should trace back to a real user need or an operational bottleneck — never technology for its own sake.',
    practice:
      'Start with the domain context, simplify the workflow first, and ship software that earns daily trust.',
  },
  {
    number: '02',
    title: 'Engineer for maintainability.',
    statement:
      'Code is read far more often than it is written. Clarity today prevents friction six months from now.',
    practice:
      'Strict TypeScript types, clear folder boundaries, self-documenting names, and zero unnecessary abstractions.',
  },
  {
    number: '03',
    title: 'Design for people.',
    statement:
      'Speed, legibility, and thoughtful hierarchy matter most when users are busy or working on slower devices.',
    practice:
      'Semantic HTML, accessible interactions, restrained motion, and responsive layouts tested on real mobile constraints.',
  },
  {
    number: '04',
    title: 'Value clean architecture.',
    statement:
      'Separation of concerns, secure database policies, and predictable state flow turn prototypes into durable products.',
    practice:
      'Keep content distinct from presentation, enforce security at the database boundary, and design for scale deliberately.',
  },
  {
    number: '05',
    title: 'Keep learning and experimenting.',
    statement:
      'Strong engineers stay curious, test assumptions honestly, and improve their craft with every system they build.',
    practice:
      'Study fundamentals deeply, document trade-offs openly, and treat each project as an opportunity to raise the bar.',
  },
];
