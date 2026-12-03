import { useEffect, useRef } from 'react';
import { projects } from '@/data/projects';
import { ensureGsapRegistered, gsap, isMobileTouchViewport } from '@/animations/gsapConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/ui/ProjectCard';

export function SelectedProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || isMobileTouchViewport() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.project-showcase-item');
      items.forEach((item) => {
        gsap.from(item, {
          y: 44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="relative bg-ink py-20 text-ivory sm:py-28 lg:py-32"
    >
      <div
        className="bg-editorial-grid-dark pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div id="selected-work-heading">
          <SectionHeading
            index="01"
            eyebrow="Selected Projects"
            title="Flagship products engineered for real-world use."
            description="Three real engineering engagements spanning multi-tenant SaaS architecture, corporate technology web engineering, and institutional product delivery."
            theme="dark"
            rightSlot={
              <span className="font-mono text-xs tracking-[0.14em] text-lime uppercase">
                03 CASE STUDIES
              </span>
            }
          />
        </div>

        <div className="mt-8 sm:mt-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
