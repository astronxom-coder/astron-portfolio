import { useEffect, useRef } from 'react';
import { engineeringPhilosophy } from '@/data/philosophy';
import { ensureGsapRegistered, gsap, isMobileTouchViewport } from '@/animations/gsapConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || isMobileTouchViewport() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from('.philosophy-row', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.philosophy-list',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering Philosophy"
      className="relative bg-ink py-20 text-ivory sm:py-28 lg:py-32"
    >
      <div
        className="bg-editorial-grid-dark pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="04"
          eyebrow="Engineering Philosophy"
          title="Five principles that guide every product I build."
          description="How technical decisions are weighed — from data schemas and component boundaries to everyday user experience."
          theme="dark"
        />

        <ol className="philosophy-list mt-10 divide-y divide-ivory/14 border-b border-ivory/14">
          {engineeringPhilosophy.map((item) => (
            <li
              key={item.number}
              className="philosophy-row group grid gap-5 py-8 transition-colors duration-200 hover:bg-ivory/[0.025] sm:py-10 lg:grid-cols-12 lg:items-baseline lg:px-4"
            >
              <div className="flex items-center gap-4 lg:col-span-5">
                <span className="font-mono text-sm font-medium text-lime">{item.number}</span>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ivory transition-colors group-hover:text-lime sm:text-3xl">
                  {item.title}
                </h3>
              </div>

              <p className="text-base leading-relaxed text-ivory/85 lg:col-span-4">
                {item.statement}
              </p>

              <p className="font-mono text-xs leading-relaxed text-muted-dark lg:col-span-3">
                {item.practice}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
