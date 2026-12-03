import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

export function ensureGsapRegistered(): void {
  if (isRegistered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.8,
  });
  isRegistered = true;
}

export { gsap, ScrollTrigger };
