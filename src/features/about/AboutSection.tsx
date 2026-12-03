import { useEffect, useRef } from 'react';
import { profile } from '@/data/profile';
import { ensureGsapRegistered, gsap, isMobileTouchViewport } from '@/animations/gsapConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || isMobileTouchViewport() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.about-timeline-track',
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: true,
            },
          },
        );
      }

      gsap.from('.about-milestone-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-timeline-track',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Me"
      className="border-b border-ink/12 bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="03"
          eyebrow="About Me"
          title="Software engineering grounded in clarity, craft, and real problems."
          description="From multi-tenant databases to responsive interfaces, I care deeply about how software is architected — and how effortlessly people can use it."
          theme="light"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Biography Column */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <p className="font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-[1.75rem]">
                &ldquo;Technology works best when thoughtful architecture disappears behind a calm,
                dependable experience for the people using it.&rdquo;
              </p>

              <div className="mt-8 space-y-5 text-base leading-[1.75] text-ink/80">
                {profile.aboutNarrative.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              {/* Concise Profile Facts Grid */}
              <dl className="mt-10 grid grid-cols-2 gap-5 border-t border-ink/12 pt-7">
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    Location
                  </dt>
                  <dd className="mt-1.5 font-display text-base font-semibold text-ink">
                    {profile.location.regionLabel}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    Focus
                  </dt>
                  <dd className="mt-1.5 font-display text-base font-semibold text-ink">
                    Web, Backend &amp; Mobile
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    Problem Solving
                  </dt>
                  <dd className="mt-1.5 font-display text-base font-semibold text-ink">
                    Systems-First &amp; Pragmatic
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                    Collaboration
                  </dt>
                  <dd className="mt-1.5 font-display text-base font-semibold text-ink">
                    Remote &amp; International
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Education, Learning & Project Milestones Timeline */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center justify-between border-b border-ink/12 pb-3">
              <h3 className="font-mono text-xs font-medium tracking-[0.16em] text-ink uppercase">
                Journey &amp; Milestones
              </h3>
              <span className="font-mono text-[11px] text-muted uppercase">
                Product &amp; Engineering Path
              </span>
            </div>

            <div className="about-timeline-track relative pl-7 sm:pl-9">
              {/* Static track line */}
              <div
                className="absolute top-2 bottom-2 left-2 w-px bg-ink/15 sm:left-3"
                aria-hidden="true"
              />
              {/* Animated GSAP scroll progress line */}
              <div
                ref={progressLineRef}
                className="absolute top-2 bottom-2 left-2 w-px origin-top bg-electric sm:left-3"
                aria-hidden="true"
              />

              <ol className="space-y-6">
                {profile.timeline.map((milestone) => (
                  <li
                    key={milestone.id}
                    className="about-milestone-card relative border border-ink/12 bg-white p-6 transition-colors hover:border-ink/30"
                  >
                    <span
                      className="absolute top-7 -left-[25px] h-2.5 w-2.5 border-2 border-electric bg-ivory sm:-left-[29px]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium tracking-[0.12em] text-electric uppercase">
                        {milestone.period}
                      </span>
                      <span className="border border-ink/15 bg-ivory px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-ink uppercase">
                        {milestone.category}
                      </span>
                    </div>

                    <h4 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink">
                      {milestone.title}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-muted">{milestone.organization}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/80">{milestone.summary}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
