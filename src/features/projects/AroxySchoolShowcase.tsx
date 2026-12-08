import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Database, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import type { ProjectCaseStudy } from '@/types/portfolio';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { isConfiguredUrl } from '@/lib/links';
import { TechnologyBadge } from '@/components/ui/TechnologyBadge';

interface AroxySchoolShowcaseProps {
  project: ProjectCaseStudy;
}

export function AroxySchoolShowcase({ project }: AroxySchoolShowcaseProps) {
  const screens = [project.coverMedia, ...project.gallery];
  const [activeIndex, setActiveIndex] = useState(0);
  const current = screens[activeIndex] ?? project.coverMedia;
  const hasLiveUrl = isConfiguredUrl(project.links.live.url);

  return (
    <article
      className="project-chapter relative bg-canvas py-16 text-plum sm:py-24 lg:py-28"
      aria-labelledby={`project-title-${project.slug}`}
    >
      <div
        className="bg-studio-grid-light pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Chapter Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-plum/15 pb-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase">
              <span className="bg-coral px-2.5 py-1 font-bold text-plum">
                PROJECT {project.number}
              </span>
              <span className="text-muted">{project.category}</span>
              <span className="border border-plum/20 bg-white px-2 py-0.5 text-[10px] text-plum">
                PILOT ENVIRONMENT
              </span>
            </div>
            <h3
              id={`project-title-${project.slug}`}
              className="mt-4 font-art text-4xl font-extrabold tracking-tight text-plum sm:text-6xl"
            >
              {project.name}
            </h3>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-plum/75 sm:text-base">
            {project.shortDescription}
          </p>
        </div>

        {/* Interactive Multi-Screen SaaS Browser Stage */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Browser Window Composition */}
          <div className="lg:col-span-8">
            <div className="project-parallax-frame overflow-hidden border border-plum/20 bg-plum shadow-[0_32px_80px_-34px_rgba(23,19,38,0.42)]">
              {/* Browser Window Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-canvas/15 bg-plum-deep px-4 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                  <span className="h-2.5 w-2.5 rounded-full bg-lime" />
                  <span className="h-2.5 w-2.5 rounded-full bg-lavender" />
                </div>
                <div className="truncate border border-canvas/15 bg-plum px-3 py-1 font-mono text-[10px] tracking-wider text-canvas/80">
                  aroxy-school.vercel.app // {current.surfaceLabel}
                </div>
                <span className="hidden font-mono text-[10px] text-lime sm:inline">
                  0{activeIndex + 1} / 0{screens.length}
                </span>
              </div>

              {/* Live Animated Interface Viewport */}
              <div className="relative aspect-[21/10] w-full overflow-hidden bg-[#0E1629]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.src}
                    alt={current.alt}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="h-full w-full object-contain object-center"
                  />
                </AnimatePresence>
              </div>

              {/* Caption Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-canvas/12 bg-plum px-4 py-3 font-mono text-[11px] text-canvas/85">
                <span>{current.caption}</span>
                <span className="text-lime">LIVE INTERFACE CAPTURE</span>
              </div>
            </div>

            {/* Interactive Module Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Inspect AROXY School interface screens"
              className="mt-4 flex flex-wrap gap-2"
            >
              {screens.map((shot, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer border px-3 py-2 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors ${
                      isActive
                        ? 'border-plum bg-plum text-lime'
                        : 'border-plum/20 bg-white text-plum hover:border-coral hover:text-coral'
                    }`}
                  >
                    0{idx + 1} {shot.surfaceLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Engineering Architecture & Narrative Column */}
          <div className="space-y-6 lg:col-span-4">
            <div className="border border-plum/15 bg-white p-6">
              <p className="font-mono text-[10px] tracking-[0.16em] text-coral uppercase">
                Architecture Focus
              </p>
              <div className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-plum">
                      Multi-Tenant Row-Level Security
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Tenant boundaries and role privileges (Admin, DOS, Teacher) enforced directly
                      in PostgreSQL RLS policies.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Database
                    className="mt-0.5 h-5 w-5 shrink-0 text-lavender-deep"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-plum">
                      Ugandan UNEB &amp; CBC Workflows
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Fast marks entry sheets, DOS approval queues, official report cards, and an
                      immutable marks revision audit log.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                Technology Stack
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <TechnologyBadge key={tech} name={tech} theme="light" />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 bg-plum px-5 py-3 font-display text-sm font-semibold text-lime transition-colors hover:bg-coral hover:text-plum"
                data-cursor-label="CASE STUDY"
              >
                Full Case Study
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {hasLiveUrl && (
                <a
                  href={project.links.live.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-plum/25 bg-white px-4 py-3 font-mono text-xs tracking-wider text-plum uppercase transition-colors hover:border-plum hover:bg-plum hover:text-canvas"
                >
                  Live Pilot
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div
              className="inline-flex items-center gap-2 font-mono text-[11px] text-muted"
              title={project.links.github.placeholderNote}
            >
              <Lock className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
              <span>{project.links.github.label}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
