import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Code2, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { ensureGsapRegistered, gsap, isMobileTouchViewport } from '@/animations/gsapConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useKampalaClock } from '@/hooks/useKampalaClock';
import { Button } from '@/components/ui/Button';
import { MediaFrame } from '@/components/ui/MediaFrame';

const HEADLINE_LINES = ['I BUILD DIGITAL', 'PRODUCTS THAT MOVE', 'IDEAS FORWARD.'] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const localTime = useKampalaClock(profile.location.timezone);

  const hasHeroVideo = Boolean(profile.heroVideo?.webmSrc || profile.heroVideo?.mp4Src);

  useEffect(() => {
    if (reducedMotion || isMobileTouchViewport() || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-meta-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
      })
        .from(
          '.hero-headline-line',
          {
            yPercent: 105,
            duration: 0.9,
            stagger: 0.1,
          },
          '-=0.35',
        )
        .from(
          '.hero-copy-reveal',
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
          },
          '-=0.5',
        )
        .from(
          '.hero-portrait-mask',
          {
            clipPath: 'inset(12% 0% 100% 0%)',
            scale: 1.05,
            duration: 1.05,
            ease: 'power3.out',
          },
          '-=0.75',
        );

      // Subtle scroll-linked parallax on desktop
      if (window.matchMedia('(min-width: 1024px)').matches) {
        if (portraitWrapRef.current) {
          gsap.to(portraitWrapRef.current, {
            y: -36,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        if (headlineRef.current) {
          gsap.to(headlineRef.current, {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-ink/12 bg-ivory"
    >
      {/* Subtle architectural drafting grid background */}
      <div
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
      />

      {/* Optional subtle video ambient backdrop (only active if user configures heroVideo) */}
      {hasHeroVideo && !reducedMotion && profile.heroVideo && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.07]"
          aria-hidden="true"
        >
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={profile.heroVideo.posterSrc ?? undefined}
          >
            {profile.heroVideo.webmSrc && (
              <source src={profile.heroVideo.webmSrc} type="video/webm" />
            )}
            {profile.heroVideo.mp4Src && <source src={profile.heroVideo.mp4Src} type="video/mp4" />}
          </video>
        </div>
      )}

      {/* Subtle architectural accent rules */}
      <div
        className="pointer-events-none absolute top-0 right-[8%] hidden h-full w-px bg-ink/[0.06] xl:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1360px] px-5 pt-8 pb-16 sm:px-8 sm:pt-12 sm:pb-24 lg:px-12 lg:pt-14 lg:pb-28">
        {/* Top Metadata & Availability Strip */}
        <div className="hero-meta-reveal flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-5">
          <div className="flex flex-wrap items-center gap-3">
            {profile.availability.active && (
              <span
                className="inline-flex items-center gap-2 border border-ink/15 bg-ink px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-ivory"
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

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            <span className="inline-flex items-center gap-1.5 text-ink">
              <MapPin className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
              {profile.location.country}
            </span>
            <span aria-hidden="true">/</span>
            <span>EAT {localTime}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline">PORTFOLIO 01</span>
          </div>
        </div>

        {/* Main Editorial Hero Composition */}
        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left Typographic Narrative */}
          <div className="lg:col-span-8">
            <div className="hero-meta-reveal mb-6 flex flex-wrap items-center gap-2 font-mono text-xs tracking-[0.14em] text-electric uppercase">
              {profile.positioningPillars.map((pillar, index) => (
                <span key={pillar} className="inline-flex items-center gap-2">
                  {index > 0 && (
                    <span className="text-ink/30" aria-hidden="true">
                      |
                    </span>
                  )}
                  <span>{pillar}</span>
                </span>
              ))}
            </div>

            <h1
              ref={headlineRef}
              aria-label={profile.heroHeadline}
              className="font-display text-[clamp(2.55rem,6.8vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink"
            >
              {HEADLINE_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden py-0.5">
                  <span className="hero-headline-line block">
                    {index === 1 ? (
                      <>
                        PRODUCTS THAT{' '}
                        <span className="relative inline-block text-electric">MOVE</span>
                      </>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-copy-reveal mt-8 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg lg:text-xl">
              {profile.heroSupportingStatement}
            </p>

            {/* Primary Calls to Action */}
            <div className="hero-copy-reveal mt-9 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('work')}
                cursorLabel="WORK"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('contact')}
                cursorLabel="TALK"
              >
                Let&apos;s Connect
              </Button>
            </div>

            {/* Editorial Focus Pillars */}
            <div className="hero-copy-reveal mt-12 grid gap-4 border-t border-ink/12 pt-7 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  01 / Architecture
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-ink">
                  Full-Stack &amp; Multi-Tenant SaaS
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  02 / Craft
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-ink">
                  Type-Safe React &amp; Modern UI
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                  03 / Impact
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-ink">
                  Practical Real-World Products
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual: Portrait (when supplied) or Bespoke Engineer Dossier */}
          <div ref={portraitWrapRef} className="lg:col-span-4">
            <div className="hero-portrait-mask relative">
              {profile.portrait.hasAsset ? (
                <div className="border border-ink/15 bg-white p-3 shadow-[0_24px_60px_-30px_rgba(16,24,39,0.22)]">
                  <MediaFrame
                    src={profile.portrait.src}
                    hasAsset={profile.portrait.hasAsset}
                    alt={profile.portrait.alt}
                    surfaceLabel="PORTRAIT"
                    caption={profile.portrait.caption}
                    placeholderSpec={profile.portrait.placeholderInstructions}
                    aspectRatio="4/5"
                    theme="light"
                    priority
                  />
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-ink/10 pt-3">
                    <div>
                      <p className="font-display text-sm font-semibold text-ink">
                        {profile.fullName}
                      </p>
                      <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                        {profile.location.regionLabel}
                      </p>
                    </div>
                    <span className="inline-flex h-7 items-center bg-lime px-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-ink uppercase">
                      ENGINEER
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative overflow-hidden border border-ink bg-ink text-ivory shadow-[0_28px_70px_-32px_rgba(16,24,39,0.45)]">
                  <div
                    className="bg-editorial-grid-dark pointer-events-none absolute inset-0 opacity-60"
                    aria-hidden="true"
                  />
                  {/* Corner registration accents */}
                  <span
                    className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-lime"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-lime"
                    aria-hidden="true"
                  />

                  <div className="relative flex flex-col justify-between p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4 border-b border-ivory/15 pb-5">
                      <div className="flex h-14 w-14 items-center justify-center border border-ivory/20 bg-electric font-display text-xl font-bold tracking-tight text-white">
                        {profile.monogram}
                      </div>
                      <div className="text-right font-mono text-[10px] tracking-[0.14em] text-muted-dark uppercase">
                        <p className="text-lime">ENGINEER DOSSIER</p>
                        <p className="mt-1">0.3476° N · 32.5825° E</p>
                      </div>
                    </div>

                    <div className="py-7">
                      <p className="font-mono text-[11px] tracking-[0.16em] text-muted-dark uppercase">
                        Identity
                      </p>
                      <p className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ivory">
                        {profile.fullName}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                        Full-stack software engineer crafting multi-tenant SaaS platforms and
                        dependable web products from Uganda.
                      </p>
                    </div>

                    <dl className="space-y-3 border-y border-ivory/15 py-5 font-mono text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-dark uppercase">Flagship</dt>
                        <dd className="font-medium text-ivory">AROXY School · SaaS</dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-dark uppercase">Core Stack</dt>
                        <dd className="font-medium text-ivory">React · TS · PostgreSQL</dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-dark uppercase">Live Systems</dt>
                        <dd className="font-medium text-lime">03 Shipped Products</dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-dark uppercase">Local Time</dt>
                        <dd className="font-medium text-ivory">Kampala · {localTime} EAT</dd>
                      </div>
                    </dl>

                    {profile.contact.portfolioRepo.url && (
                      <a
                        href={profile.contact.portfolioRepo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-5 flex items-center justify-between border border-ivory/20 bg-ivory/5 px-4 py-3 font-mono text-[11px] tracking-[0.1em] text-ivory uppercase transition-colors hover:border-lime hover:text-lime"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Code2 className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                          Inspect Public Portfolio Repo
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="mt-6 hidden cursor-pointer items-center gap-2 font-mono text-xs tracking-[0.14em] text-muted uppercase transition-colors hover:text-electric lg:inline-flex"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              Scroll to Selected Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
