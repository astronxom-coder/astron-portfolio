import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { ensureGsapRegistered, gsap, isMobileTouchViewport } from '@/animations/gsapConfig';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useKampalaClock } from '@/hooks/useKampalaClock';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(
    profile.timeline[0]?.id ?? 'milestone-aroxy-school',
  );
  const reducedMotion = useReducedMotion();
  const localTime = useKampalaClock(profile.location.timezone);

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
              start: 'top 74%',
              end: 'bottom 68%',
              scrub: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Me"
      className="relative bg-canvas py-20 text-plum sm:py-28 lg:py-32"
    >
      <div
        className="bg-studio-grid-light pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="03"
          eyebrow="About & Story"
          title="Software built with craft, restraint, and curiosity."
          description="An engineering journey rooted in Uganda — connecting database integrity, clean frontend systems, and cross-platform mobile craft."
          theme="light"
          accent="lavender"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Magazine Spread + Typographic Identity Artifact (No Fake Portrait) */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              {/* Expressive Pull-Quote */}
              <blockquote className="border-l-4 border-coral pl-5 font-art text-2xl font-bold leading-snug tracking-tight text-plum sm:text-3xl">
                &ldquo;Great software feels calm on the surface because every decision underneath
                was engineered deliberately.&rdquo;
              </blockquote>

              <div className="mt-8 space-y-5 text-base leading-[1.78] text-plum/80">
                {profile.aboutNarrative.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              {/* Layered Editorial Identity Artifact (works cleanly without portrait; supports real portrait if added later) */}
              <div className="mt-9 grid gap-4 border border-plum/15 bg-plum p-6 text-canvas sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-4">
                  <div className="flex aspect-square max-w-[130px] flex-col justify-between border border-canvas/20 bg-plum-deep p-3.5">
                    <span className="font-mono text-[9px] tracking-[0.16em] text-lime uppercase">
                      ID // 001
                    </span>
                    <span className="font-art text-4xl font-extrabold tracking-tight text-coral">
                      {profile.monogram}
                    </span>
                    <span className="font-mono text-[9px] text-muted-dark">UG · EAT</span>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-4 sm:col-span-8">
                  <div>
                    <dt className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-lavender uppercase">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      Base
                    </dt>
                    <dd className="mt-1 font-display text-sm font-semibold text-canvas">
                      {profile.location.regionLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] text-lime uppercase">
                      <Compass className="h-3 w-3" aria-hidden="true" />
                      Local Clock
                    </dt>
                    <dd className="mt-1 font-display text-sm font-semibold text-canvas">
                      Kampala · {localTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-muted-dark uppercase">
                      Domains
                    </dt>
                    <dd className="mt-1 font-display text-sm font-semibold text-canvas">
                      Web, Full-Stack &amp; Mobile
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-muted-dark uppercase">
                      Collaboration
                    </dt>
                    <dd className="mt-1 font-display text-sm font-semibold text-canvas">
                      Remote &amp; Global Teams
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Right Interactive Engineering Timeline */}
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center justify-between border-b border-plum/15 pb-3">
              <h3 className="font-mono text-xs font-semibold tracking-[0.16em] text-plum uppercase">
                Journey &amp; Milestones
              </h3>
              <span className="font-mono text-[11px] text-muted uppercase">
                Tap a milestone to focus
              </span>
            </div>

            <div className="about-timeline-track relative pl-7 sm:pl-9">
              <div
                className="absolute top-2 bottom-2 left-2 w-px bg-plum/15 sm:left-3"
                aria-hidden="true"
              />
              <div
                ref={progressLineRef}
                className="absolute top-2 bottom-2 left-2 w-0.5 origin-top bg-coral sm:left-3"
                aria-hidden="true"
              />

              <ol className="space-y-5">
                {profile.timeline.map((milestone) => {
                  const isFocused = milestone.id === activeMilestoneId;
                  return (
                    <motion.li
                      key={milestone.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="about-milestone-card relative"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveMilestoneId(milestone.id)}
                        className={`relative block w-full cursor-pointer border p-6 text-left transition-all ${
                          isFocused
                            ? 'border-plum bg-plum text-canvas shadow-lg'
                            : 'border-plum/15 bg-white text-plum hover:border-coral'
                        }`}
                      >
                        <span
                          className={`absolute top-7 -left-[25px] h-3 w-3 border-2 sm:-left-[30px] ${
                            isFocused ? 'border-coral bg-lime' : 'border-plum bg-canvas'
                          }`}
                          aria-hidden="true"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[11px] font-semibold tracking-[0.14em] uppercase ${
                              isFocused ? 'text-lime' : 'text-coral'
                            }`}
                          >
                            {milestone.period}
                          </span>
                          <span
                            className={`border px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase ${
                              isFocused
                                ? 'border-canvas/20 bg-plum-deep text-lavender'
                                : 'border-plum/15 bg-canvas text-plum'
                            }`}
                          >
                            {milestone.category}
                          </span>
                        </div>

                        <h4 className="mt-3 font-display text-xl font-bold tracking-tight">
                          {milestone.title}
                        </h4>
                        <p
                          className={`mt-1 font-mono text-xs ${
                            isFocused ? 'text-muted-dark' : 'text-muted'
                          }`}
                        >
                          {milestone.organization}
                        </p>
                        <p
                          className={`mt-3 text-sm leading-relaxed ${
                            isFocused ? 'text-canvas/85' : 'text-plum/80'
                          }`}
                        >
                          {milestone.summary}
                        </p>
                      </button>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
