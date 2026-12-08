import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import type { ProjectCaseStudy } from '@/types/portfolio';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { isConfiguredUrl } from '@/lib/links';
import { TechnologyBadge } from '@/components/ui/TechnologyBadge';

interface EmiratesSchoolShowcaseProps {
  project: ProjectCaseStudy;
}

export function EmiratesSchoolShowcase({ project }: EmiratesSchoolShowcaseProps) {
  const frames = [project.coverMedia, ...project.gallery];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const featured = frames[selectedIdx] ?? project.coverMedia;
  const hasLiveUrl = isConfiguredUrl(project.links.live.url);

  return (
    <article
      className="project-chapter relative bg-canvas py-16 text-plum sm:py-24 lg:py-28"
      aria-labelledby={`project-title-${project.slug}`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Top Asymmetric Photography-Led Stage */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase">
              <span className="bg-lime px-2.5 py-1 font-bold text-plum">
                PROJECT {project.number}
              </span>
              <span className="text-muted">{project.category}</span>
            </div>
            <h3
              id={`project-title-${project.slug}`}
              className="mt-4 font-art text-4xl font-extrabold tracking-tight text-plum sm:text-6xl"
            >
              {project.name}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Link
              to={`/work/${project.slug}`}
              className="inline-flex items-center gap-2 bg-plum px-5 py-3 font-display text-sm font-semibold text-canvas transition-colors hover:bg-coral hover:text-plum"
              data-cursor-label="CASE STUDY"
            >
              Read Case Study
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {hasLiveUrl && (
              <a
                href={project.links.live.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-plum/25 bg-white px-4 py-3 font-mono text-xs tracking-wider text-plum uppercase transition-colors hover:border-plum hover:bg-plum hover:text-canvas"
              >
                Live Website
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Layered Collage & Interactive Photographic Focus */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Primary Framed Institutional Showcase */}
          <div className="project-parallax-frame lg:col-span-8">
            <div className="relative overflow-hidden border border-plum/20 bg-white p-2.5 shadow-[0_28px_70px_-34px_rgba(23,19,38,0.28)] sm:p-3.5">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-plum-deep">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={featured.id}
                    src={featured.src}
                    alt={featured.alt}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>

                <span className="absolute top-3 left-3 bg-plum/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-lime uppercase">
                  {featured.surfaceLabel}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs text-muted">
                <span className="font-medium text-plum">{featured.caption}</span>
                <span>
                  0{selectedIdx + 1} / 0{frames.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Stacked Filmstrip + Editorial Details */}
          <div className="space-y-6 lg:col-span-4">
            <p className="text-base leading-relaxed text-plum/80">{project.shortDescription}</p>

            {/* 2x2 Photographic Thumbnail Matrix */}
            <div className="grid grid-cols-2 gap-3">
              {frames.map((frame, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`group relative aspect-[16/10] cursor-pointer overflow-hidden border-2 bg-plum-deep text-left transition-all ${
                      isSelected
                        ? 'border-coral shadow-md'
                        : 'border-plum/15 opacity-80 hover:border-plum hover:opacity-100'
                    }`}
                    aria-label={`View ${frame.surfaceLabel}`}
                  >
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-0 bottom-0 left-0 bg-plum/85 px-2 py-1 font-mono text-[9px] tracking-wider text-canvas uppercase">
                      {frame.surfaceLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <TechnologyBadge key={tech} name={tech} theme="light" />
              ))}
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
