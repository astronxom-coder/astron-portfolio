import { lazy, Suspense, useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Code2, MapPin, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';
import { ensureGsapRegistered, gsap, isMobileTouchViewport } from '@/animations/gsapConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useKampalaClock } from '@/hooks/useKampalaClock';
import { Button } from '@/components/ui/Button';
import { SculptureFallback } from '@/features/hero/SculptureFallback';

const HeroWebGLSculpture = lazy(() => import('@/features/hero/HeroWebGLSculpture'));

interface HeroSectionProps {
  introDone?: boolean;
}

export function HeroSection({ introDone = true }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const transitionBandRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const localTime = useKampalaClock(profile.location.timezone);

  useEffect(() => {
    if (!introDone || reducedMotion || isMobileTouchViewport() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-split-word', {
        yPercent: 112,
        rotateZ: 2,
        duration: 0.9,
        stagger: 0.06,
      }).from(
        '.hero-stage-shell',
        {
          scale: 0.94,
          duration: 0.85,
          ease: 'power3.out',
        },
        '-=0.7',
      );

      // Scene 4: Scroll-driven hero unfolding transition into Selected Work
      if (window.matchMedia('(min-width: 1024px)').matches) {
        if (headlineRef.current) {
          gsap.to(headlineRef.current, {
            y: -52,
            scale: 0.97,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        if (stageRef.current) {
          gsap.to(stageRef.current, {
            y: -80,
            rotateZ: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        if (transitionBandRef.current) {
          gsap.to(transitionBandRef.current, {
            xPercent: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'center top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative overflow-hidden bg-plum text-canvas"
    >
      {/* Layered studio atmosphere & architectural drafting grid */}
      <div className="hero-atmosphere pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="bg-studio-grid-dark pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div className="studio-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 pt-7 pb-16 sm:px-8 sm:pt-10 sm:pb-24 lg:px-12 lg:pt-12 lg:pb-28">
        {/* Top Metadata & Availability Rail */}
        <div className="hero-stagger-meta flex flex-wrap items-center justify-between gap-4 border-b border-canvas/15 pb-5">
          <div className="flex flex-wrap items-center gap-3">
            {profile.availability.active && (
              <span
                className="inline-flex items-center gap-2 border border-lime/35 bg-plum-deep/90 px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-canvas"
                title={profile.availability.detail}
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!reducedMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
                </span>
                {profile.availability.label}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-muted-dark uppercase">
            <span className="inline-flex items-center gap-1.5 text-canvas">
              <MapPin className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
              {profile.location.country}
            </span>
            <span aria-hidden="true">/</span>
            <span>EAT {localTime}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden text-lavender sm:inline">0.3476° N · 32.5825° E</span>
          </div>
        </div>

        {/* Asymmetrical Main Editorial Stage */}
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left Expressive Typographic Narrative */}
          <div className="relative z-10 lg:col-span-7">
            <div className="hero-stagger-meta mb-5 flex flex-wrap items-center gap-2.5">
              <span className="bg-coral px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-plum uppercase">
                {profile.fullName}
              </span>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-lavender uppercase">
                {profile.positioningPillars.map((pillar, i) => (
                  <span key={pillar} className="inline-flex items-center gap-2">
                    {i > 0 && (
                      <span className="text-canvas/25" aria-hidden="true">
                        /
                      </span>
                    )}
                    <span>{pillar}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Scene 2 Oversized Expressive Split Headline */}
            <h1
              ref={headlineRef}
              aria-label={profile.heroHeadline}
              className="font-art text-[clamp(1.55rem,4.05vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-canvas"
            >
              <span className="block overflow-hidden py-0.5">
                <span className="hero-split-word inline-block">I TURN</span>{' '}
                <span className="hero-split-word inline-block text-coral">IDEAS</span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <span className="hero-split-word inline-block">INTO</span>{' '}
                <span className="hero-split-word text-stroke-canvas inline-block">DIGITAL</span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <span className="hero-split-word inline-block text-lime">EXPERIENCES.</span>
              </span>
            </h1>

            <p className="hero-copy-block mt-7 max-w-xl text-base leading-relaxed text-canvas/80 sm:text-lg lg:text-xl">
              {profile.heroSupportingStatement}
            </p>

            {/* Calls to Action */}
            <div className="hero-copy-block mt-9 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('work')}
                cursorLabel="EXPLORE"
              >
                Explore Selected Work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline-light"
                size="lg"
                onClick={() => scrollToSection('contact')}
                cursorLabel="CONNECT"
              >
                Let&apos;s Collaborate
              </Button>
            </div>

            {/* Studio Spec Footer Strip */}
            <div className="hero-copy-block mt-12 grid gap-4 border-t border-canvas/15 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-lime uppercase">
                  01 // SYSTEMS
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-canvas">
                  Multi-Tenant SaaS &amp; PostgreSQL
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-lavender uppercase">
                  02 // INTERFACES
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-canvas">
                  React, TypeScript &amp; Motion
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-coral uppercase">
                  03 // SOURCE CODE
                </p>
                {profile.contact.portfolioRepo.url && (
                  <a
                    href={profile.contact.portfolioRepo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-canvas underline-offset-4 transition-colors hover:text-lime hover:underline"
                  >
                    <Code2 className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                    Public Portfolio Repo
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Scene 3: Interactive WebGL Generative Sculpture Stage */}
          <div ref={stageRef} className="relative lg:col-span-5">
            <div className="hero-stage-shell relative mx-auto aspect-square w-full max-w-[460px] border border-canvas/15 bg-plum-deep/75 p-4">
              {/* Architectural corner ticks */}
              <span
                className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-coral"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-lime"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-lavender"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r-2 border-b-2 border-coral"
                aria-hidden="true"
              />

              {/* Top Overlay Spec */}
              <div className="pointer-events-none absolute top-5 right-5 left-5 z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                <span className="inline-flex items-center gap-1.5 text-lime">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  GLSL // LIVE SCULPTURE
                </span>
                <span className="text-muted-dark">INTERACTIVE</span>
              </div>

              {/* Lazy-loaded Custom GLSL Raymarched WebGL Centerpiece (mounts smoothly once intro curtain clears) */}
              {introDone ? (
                <Suspense fallback={<SculptureFallback />}>
                  <HeroWebGLSculpture />
                </Suspense>
              ) : (
                <SculptureFallback />
              )}

              {/* Bottom Caption Overlay */}
              <div className="pointer-events-none absolute right-5 bottom-4 left-5 z-10 flex items-center justify-between border-t border-canvas/12 pt-3 font-mono text-[10px] tracking-[0.12em] text-muted-dark uppercase">
                <span>MOVE POINTER TO TILT</span>
                <span className="text-canvas">03 FLAGSHIP PROJECTS</span>
              </div>
            </div>

            <div className="mt-5 flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs tracking-[0.15em] text-lime uppercase transition-colors hover:text-canvas"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                Unfold Selected Work
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scene 4: Expressive Chapter Transition Kinetic Ribbon */}
      <div
        className="relative overflow-hidden border-y border-canvas/15 bg-coral py-3.5 text-plum"
        aria-hidden="true"
      >
        <div
          ref={transitionBandRef}
          className="flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs font-semibold tracking-[0.2em] uppercase animate-marquee"
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>01 AROXY SCHOOL · MULTI-TENANT SAAS</span>
              <span className="h-1.5 w-1.5 rounded-full bg-plum" />
              <span>02 AROXY TECHNOLOGIES · BRAND &amp; ECOSYSTEM</span>
              <span className="h-1.5 w-1.5 rounded-full bg-plum" />
              <span>03 EMIRATES HIGH SCHOOL · INSTITUTIONAL UX</span>
              <span className="h-1.5 w-1.5 rounded-full bg-plum" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
