import { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap, isMobileTouchViewport } from '@/animations/gsapConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ChapterTransitionProps {
  fromTheme: 'dark' | 'light';
  toTheme: 'dark' | 'light';
  label: string;
  index: string;
  accent?: 'coral' | 'lime' | 'lavender';
}

const accentClass = {
  coral: 'text-coral',
  lime: 'text-lime',
  lavender: 'text-lavender',
} as const;

export function ChapterTransition({
  fromTheme,
  toTheme,
  label,
  index,
  accent = 'coral',
}: ChapterTransitionProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || isMobileTouchViewport() || !wrapRef.current || !textRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { xPercent: 8 },
        {
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const bgTop = fromTheme === 'dark' ? 'bg-plum' : 'bg-canvas';
  const bgBottom = toTheme === 'dark' ? 'bg-plum' : 'bg-canvas';

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`relative overflow-hidden py-8 sm:py-12 ${bgBottom}`}
    >
      {/* Diagonal architectural wedge bridging previous visual chapter into the next */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1/2 ${bgTop}`}
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 100%)' }}
      />

      <div className="relative mx-auto max-w-[1400px] overflow-hidden px-5 sm:px-8 lg:px-12">
        <div
          ref={textRef}
          className="flex items-center gap-6 whitespace-nowrap font-art text-2xl font-extrabold tracking-tight uppercase sm:text-4xl lg:text-5xl"
        >
          <span className={`font-mono text-xs tracking-[0.2em] ${accentClass[accent]}`}>
            CHAPTER {index}
          </span>
          <span className={toTheme === 'dark' ? 'text-stroke-canvas' : 'text-stroke-plum'}>
            {label}
          </span>
          <span className="h-2 w-2 rounded-full bg-coral" />
          <span className={toTheme === 'dark' ? 'text-canvas/20' : 'text-plum/20'}>{label}</span>
        </div>
      </div>
    </div>
  );
}
