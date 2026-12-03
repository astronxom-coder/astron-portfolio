import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

export function ensureGsapRegistered(): void {
  if (isRegistered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
    limitCallbacks: true,
  });
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.75,
  });
  isRegistered = true;
}

/**
 * Returns true on touch/mobile viewports where native touch scrolling should stay
 * completely free of GSAP ScrollTrigger scrub/clip-path overhead.
 */
export function isMobileTouchViewport(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
}

export { gsap, ScrollTrigger };
