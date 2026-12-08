import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Film, Image as ImageIcon, Lock } from 'lucide-react';
import type { ProjectCaseStudy } from '@/types/portfolio';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { isConfiguredUrl } from '@/lib/links';
import { TechnologyBadge } from '@/components/ui/TechnologyBadge';
import { VideoShowcase } from '@/components/ui/VideoShowcase';

interface AroxyTechShowcaseProps {
  project: ProjectCaseStudy;
}

export function AroxyTechShowcase({ project }: AroxyTechShowcaseProps) {
  const [mode, setMode] = useState<'video' | 'stills'>('video');
  const stills = [project.coverMedia, ...project.gallery];
  const [stillIndex, setStillIndex] = useState(0);
  const activeStill = stills[stillIndex] ?? project.coverMedia;
  const hasLiveUrl = isConfiguredUrl(project.links.live.url);

  return (
    <article
      className="project-chapter relative bg-plum py-16 text-canvas sm:py-24 lg:py-28"
      aria-labelledby={`project-title-${project.slug}`}
    >
      <div
        className="bg-studio-grid-dark pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase">
              <span className="bg-lavender px-2.5 py-1 font-bold text-plum">
                PROJECT {project.number}
              </span>
              <span className="text-muted-dark">{project.category}</span>
            </div>

            <h3
              id={`project-title-${project.slug}`}
              className="mt-5 font-art text-4xl font-extrabold tracking-tight text-canvas sm:text-5xl"
            >
              {project.name}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-canvas/80">
              {project.shortDescription}
            </p>

            {project.brandNote && (
              <p className="mt-5 border-l-2 border-lime pl-3.5 font-mono text-[11px] leading-relaxed text-muted-dark">
                {project.brandNote}
              </p>
            )}

            {/* Mode Toggle: Video Walkthrough vs. Page Stills */}
            <div className="mt-7 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMode('video')}
                className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors ${
                  mode === 'video'
                    ? 'border-lime bg-lime font-semibold text-plum'
                    : 'border-canvas/20 bg-plum-deep text-canvas hover:border-lavender'
                }`}
              >
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                Video Demo
              </button>
              <button
                type="button"
                onClick={() => setMode('stills')}
                className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors ${
                  mode === 'stills'
                    ? 'border-coral bg-coral font-semibold text-plum'
                    : 'border-canvas/20 bg-plum-deep text-canvas hover:border-lavender'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Interface Stills (0{stills.length})
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <TechnologyBadge key={tech} name={tech} theme="dark" />
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/work/${project.slug}`}
                className="inline-flex items-center gap-2 bg-coral px-5 py-3 font-display text-sm font-semibold text-plum transition-colors hover:bg-lime"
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
                  className="inline-flex items-center gap-2 border border-canvas/25 px-4 py-3 font-mono text-xs tracking-wider text-canvas uppercase transition-colors hover:border-lime hover:text-lime"
                >
                  Live Website
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div
              className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] text-muted-dark"
              title={project.links.github.placeholderNote}
            >
              <Lock className="h-3.5 w-3.5 text-lavender" aria-hidden="true" />
              <span>{project.links.github.label}</span>
            </div>
          </div>

          {/* Right Theatrical Media Stage */}
          <div className="project-parallax-frame lg:col-span-7">
            {mode === 'video' ? (
              <div className="space-y-4">
                <VideoShowcase video={project.videoDemo} theme="dark" />
                {/* Secondary Thumbnail Strip for quick jump to stills */}
                <div className="grid grid-cols-3 gap-3">
                  {stills.map((shot, i) => (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => {
                        setStillIndex(i);
                        setMode('stills');
                      }}
                      className="group relative aspect-[16/10] cursor-pointer overflow-hidden border border-canvas/15 bg-plum-deep text-left transition-colors hover:border-lime"
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-0 bottom-0 left-0 bg-plum-deep/85 px-2 py-1 font-mono text-[9px] tracking-wider text-canvas uppercase">
                        {shot.surfaceLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="overflow-hidden border border-canvas/20 bg-plum-deep">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeStill.id}
                        src={activeStill.src}
                        alt={activeStill.alt}
                        loading="lazy"
                        decoding="async"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="h-full w-full object-cover object-top"
                      />
                    </AnimatePresence>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-canvas/15 px-4 py-3 font-mono text-[11px] text-canvas/85">
                    <span>{activeStill.caption}</span>
                    <span className="text-lavender">{activeStill.surfaceLabel}</span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {stills.map((shot, idx) => (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => setStillIndex(idx)}
                      className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                        stillIndex === idx
                          ? 'border-lavender bg-lavender font-semibold text-plum'
                          : 'border-canvas/20 text-canvas/80 hover:border-lime hover:text-lime'
                      }`}
                    >
                      0{idx + 1} {shot.surfaceLabel}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
