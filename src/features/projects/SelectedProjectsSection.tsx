import { useEffect, useRef } from 'react';
import { projects } from '@/data/projects';
import { ensureGsapRegistered, gsap, isMobileTouchViewport } from '@/animations/gsapConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AroxySchoolShowcase } from '@/features/projects/AroxySchoolShowcase';
import { AroxyTechShowcase } from '@/features/projects/AroxyTechShowcase';
import { EmiratesSchoolShowcase } from '@/features/projects/EmiratesSchoolShowcase';

export function SelectedProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const aroxySchool = projects[0];
  const aroxyTech = projects[1];
  const emiratesHigh = projects[2];

  useEffect(() => {
    if (reducedMotion || isMobileTouchViewport() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const frames = gsap.utils.toArray<HTMLElement>('.project-parallax-frame');
      frames.forEach((frame) => {
        gsap.from(frame, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frame,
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
      className="bg-canvas"
    >
      {/* Chapter Intro Banner */}
      <div className="mx-auto max-w-[1400px] px-5 pt-16 pb-4 sm:px-8 sm:pt-24 lg:px-12">
        <div id="selected-work-heading">
          <SectionHeading
            index="01"
            eyebrow="Selected Projects"
            title="Three real products, three distinct digital worlds."
            description="Interactive product demonstrations crafted with genuine interfaces, real walkthrough video, and honest architecture storytelling."
            theme="light"
            accent="coral"
            rightSlot={
              <span className="border border-plum/20 bg-white px-3 py-1 font-mono text-xs tracking-[0.14em] text-plum uppercase">
                03 INTERACTIVE CASE STUDIES
              </span>
            }
          />
        </div>
      </div>

      {/* Each flagship project gets its own tailored visual chapter & interaction model */}
      {aroxySchool && <AroxySchoolShowcase project={aroxySchool} />}
      {aroxyTech && <AroxyTechShowcase project={aroxyTech} />}
      {emiratesHigh && <EmiratesSchoolShowcase project={emiratesHigh} />}
    </section>
  );
}
