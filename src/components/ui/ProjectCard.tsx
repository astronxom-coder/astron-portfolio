import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';
import type { ProjectCaseStudy } from '@/types/portfolio';
import { isConfiguredUrl } from '@/lib/links';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { TechnologyBadge } from '@/components/ui/TechnologyBadge';

interface ProjectCardProps {
  project: ProjectCaseStudy;
  reverse?: boolean;
}

export function ProjectCard({ project, reverse = false }: ProjectCardProps) {
  const hasLiveUrl = isConfiguredUrl(project.links.live.url);
  const hasGithubUrl = isConfiguredUrl(project.links.github.url);

  return (
    <article
      className="project-showcase-item border-t border-ivory/15 py-12 first:border-t-0 first:pt-2 sm:py-16 lg:py-20"
      aria-labelledby={`project-title-${project.slug}`}
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Visual Preview Column */}
        <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
          <Link
            to={`/work/${project.slug}`}
            className="group block focus-visible:outline-2 focus-visible:outline-lime"
            data-cursor-label="CASE STUDY"
          >
            <div className="overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <MediaFrame
                src={project.coverMedia.src}
                hasAsset={project.coverMedia.hasAsset}
                alt={project.coverMedia.alt}
                surfaceLabel={`${project.number} · ${project.coverMedia.surfaceLabel}`}
                caption={project.coverMedia.caption}
                placeholderSpec={project.coverMedia.placeholderSpec}
                aspectRatio={project.coverMedia.aspectRatio}
                theme="dark"
                imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        </div>

        {/* Narrative & Engineering Metadata Column */}
        <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase">
            <span className="bg-lime px-2 py-0.5 font-semibold text-ink">
              PROJECT {project.number}
            </span>
            <span className="text-muted-dark">{project.category}</span>
          </div>

          <h3
            id={`project-title-${project.slug}`}
            className="mt-5 font-display text-3xl font-semibold tracking-tight text-ivory sm:text-4xl"
          >
            <Link
              to={`/work/${project.slug}`}
              className="transition-colors hover:text-lime"
              data-cursor-label="VIEW WORK"
            >
              {project.name}
            </Link>
          </h3>

          <p className="mt-4 text-base leading-relaxed text-ivory/80">{project.shortDescription}</p>

          <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-ivory/12 py-4 text-xs">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="font-mono uppercase tracking-[0.12em] text-muted-dark">Role</dt>
              <dd className="font-medium text-ivory sm:text-right">{project.role}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
              <dt className="font-mono uppercase tracking-[0.12em] text-muted-dark">Focus</dt>
              <dd className="font-medium text-ivory sm:text-right">{project.context}</dd>
            </div>
          </dl>

          {project.brandNote && (
            <p className="mt-4 border-l-2 border-lime/70 pl-3 font-mono text-[11px] leading-relaxed text-muted-dark">
              {project.brandNote}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <TechnologyBadge key={tech} name={tech} theme="dark" />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={`/work/${project.slug}`}
              className="inline-flex items-center gap-2 bg-electric px-5 py-3 font-display text-sm font-medium text-white transition-colors hover:bg-electric-hover"
              data-cursor-label="READ CASE"
            >
              Read Case Study
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {hasLiveUrl ? (
              <a
                href={project.links.live.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ivory/25 px-4 py-3 font-mono text-xs uppercase tracking-wider text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
              >
                Live Site
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 border border-ivory/15 px-3.5 py-3 font-mono text-[11px] uppercase tracking-wider text-muted-dark"
                title={project.links.live.placeholderNote}
              >
                Live URL Pending
              </span>
            )}

            {hasGithubUrl ? (
              <a
                href={project.links.github.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ivory/25 px-4 py-3 font-mono text-xs uppercase tracking-wider text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                Source
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 border border-ivory/15 bg-ivory/[0.03] px-3.5 py-3 font-mono text-[11px] uppercase tracking-wider text-muted-dark"
                title={project.links.github.placeholderNote}
              >
                <Lock className="h-3.5 w-3.5 text-lime/80" aria-hidden="true" />
                {project.links.github.label}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
