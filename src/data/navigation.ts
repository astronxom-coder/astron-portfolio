import type { NavItem } from '@/types/portfolio';

export const navigationItems: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '/#home', index: '01' },
  { id: 'work', label: 'Work', href: '/#work', index: '02' },
  { id: 'about', label: 'About', href: '/#about', index: '03' },
  { id: 'skills', label: 'Skills', href: '/#skills', index: '04' },
  { id: 'contact', label: 'Contact', href: '/#contact', index: '05' },
] as const;
