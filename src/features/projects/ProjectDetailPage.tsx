import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lock,
} from 'lucide-react';
import { getNextProject, getProjectBySlug } from '@/data/projects';
import { profile } from '@/data/profile';
import { isConfiguredUrl } from '@/lib/links';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { pageTransitionVariants } from '@/animations/motionPresets';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { TechnologyBadge } from '@/components/ui/TechnologyBadge';
import { VideoShowcase } from '@/components/ui/VideoShowcase';
import { ScreenshotGallery } from '@/features/projects/ScreenshotGallery';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  useDocumentMeta({
    title: project
      ? `${project.name} — Case Study | ${profile.fullName}`
      : `Case Study Not Found | ${profile.fullName}`,
    description: project
      ? project.shortDescription
      : 'Software engineering case study and architecture breakdown.',
    pathname: project ? `/work/${project.slug}` : '/404',
  });

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const nextProject = getNextProject(project.slug);
  const hasLiveUrl = isConfiguredUrl(project.links.live.url);
  const hasGithubUrl = isConfiguredUrl(project.links.github.url);

  return (
    <motion.article
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-ivory text-ink"
    >
      {/* Case Study Header */}
      <section className="border-b border-ink/12 bg-ivory pt-8 pb-14 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-6">
            <Link
              to="/#work"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-ink uppercase transition-colors hover:text-electric"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Selected Projects
            </Link>

            <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
              CASE STUDY {project.number} / 03
            </span>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs tracking-[0.14em] text-electric uppercase">
                {project.category}
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {hasLiveUrl ? (
                <a
                  href={project.links.live.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-electric px-5 py-3 font-display text-sm font-medium text-white transition-colors hover:bg-electric-hover"
                >
                  Visit Live Site
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 border border-ink/20 bg-white px-4 py-3 font-mono text-xs text-muted"
                  title={project.links.live.placeholderNote}
                >
                  Live URL Placeholder
                </span>
              )}

              {hasGithubUrl ? (
                <a
                  href={project.links.github.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-ink/25 bg-white px-5 py-3 font-display text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub Repo
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 border border-ink/15 bg-white px-4 py-3 font-mono text-xs text-ink/75"
                  title={project.links.github.placeholderNote}
                >
                  <Lock className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                  {project.links.github.label}
                </span>
              )}
            </div>
          </div>

          {/* Project Metadata Bar */}
          <dl className="mt-10 grid gap-6 border-t border-ink/12 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                My Role
              </dt>
              <dd className="mt-1.5 font-display text-sm font-semibold text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                Domain Context
              </dt>
              <dd className="mt-1.5 font-display text-sm font-semibold text-ink">
                {project.context}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                Technology Stack
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <TechnologyBadge key={tech} name={tech} theme="light" />
                ))}
              </dd>
            </div>
          </dl>

          {project.brandNote && (
            <p className="mt-6 border-l-2 border-electric bg-white px-4 py-3 font-mono text-xs text-ink/80">
              Brand Integrity Note: {project.brandNote}
            </p>
          )}
        </div>
      </section>

      {/* Primary Visual Preview */}
      <section className="border-b border-ink/12 bg-ivory-muted/40 py-10 sm:py-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <MediaFrame
            src={project.coverMedia.src}
            hasAsset={project.coverMedia.hasAsset}
            alt={project.coverMedia.alt}
            surfaceLabel={`${project.number} · ${project.coverMedia.surfaceLabel}`}
            caption={project.coverMedia.caption}
            placeholderSpec={project.coverMedia.placeholderSpec}
            aspectRatio={project.coverMedia.aspectRatio}
            theme="dark"
            priority
          />
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="border-b border-ink/12 py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Problem */}
            <div className="border border-ink/12 bg-white p-7 sm:p-9">
              <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
                01 / The Problem
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {project.problem.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/80">
                {project.problem.summary}
              </p>
              <ul className="mt-6 space-y-3 border-t border-ink/10 pt-5">
                {project.problem.painPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink/50" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solution */}
            <div className="border border-ink/15 bg-ink p-7 text-ivory sm:p-9">
              <p className="font-mono text-xs tracking-[0.16em] text-lime uppercase">
                02 / The Solution
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ivory sm:text-3xl">
                {project.solution.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ivory/80">
                {project.solution.summary}
              </p>
              <ul className="mt-6 space-y-3 border-t border-ivory/15 pt-5">
                {project.solution.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 text-sm leading-relaxed text-ivory/85">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-lime"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Themes Strip */}
          <div className="mt-10 border border-ink/12 bg-white p-6 sm:p-8">
            <p className="font-mono text-xs tracking-[0.16em] text-electric uppercase">
              Core Technical Themes
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.technicalThemes.map((theme) => (
                <div
                  key={theme}
                  className="border-l-2 border-ink/20 pl-3 text-sm font-medium text-ink"
                >
                  {theme}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Highlights */}
      <section className="border-b border-ink/12 py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-electric uppercase">
              03 / Engineering Highlights
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Key implementation decisions
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {project.engineeringHighlights.map((highlight, idx) => (
              <div key={highlight.title} className="border border-ink/12 bg-white p-6 sm:p-8">
                <span className="font-mono text-xs text-electric">0{idx + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink">
                  {highlight.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{highlight.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Breakdown */}
      <section className="relative bg-ink py-16 text-ivory sm:py-24">
        <div
          className="bg-editorial-grid-dark pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ivory/15 pb-8">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-lime uppercase">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                04 / System Architecture
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
                Layered structure &amp; boundaries
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-dark">
              {project.architecture.overview}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {project.architecture.layers.map((layer) => (
              <div
                key={layer.layer}
                className="flex flex-col justify-between border border-ivory/15 bg-ink-deep/90 p-6 sm:p-7"
              >
                <div>
                  <p className="font-mono text-xs tracking-[0.14em] text-lime uppercase">
                    {layer.layer}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/85">
                    {layer.responsibility}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-ivory/12 pt-5">
                  {layer.components.map((componentName) => (
                    <span
                      key={componentName}
                      className="border border-ivory/20 bg-ivory/5 px-2.5 py-1 font-mono text-[11px] text-ivory/90"
                    >
                      {componentName}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshot Gallery & Optional Video Demo */}
      <section className="border-b border-ink/12 py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-electric uppercase">
                05 / Visual Evidence &amp; Media
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Interface gallery &amp; walkthrough
              </h2>
            </div>
            <p className="font-mono text-xs text-muted">
              Click any frame to open fullscreen inspection
            </p>
          </div>

          <ScreenshotGallery items={project.gallery} projectName={project.name} />

          <div className="mt-12">
            <VideoShowcase video={project.videoDemo} theme="light" />
          </div>
        </div>
      </section>

      {/* Next Project Navigation Banner */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Link
            to={`/work/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-6 border border-ink/15 bg-white p-8 transition-colors hover:border-electric sm:flex-row sm:items-center sm:p-12"
            data-cursor-label="NEXT"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
                Next Case Study · Project {nextProject.number}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink transition-colors group-hover:text-electric sm:text-5xl">
                {nextProject.name}
              </h2>
              <p className="mt-2 text-sm text-muted">{nextProject.category}</p>
            </div>

            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center border border-ink/20 bg-ink text-ivory transition-colors group-hover:border-electric group-hover:bg-electric">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>

          <div className="mt-8 flex justify-end">
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-ink uppercase hover:text-electric"
            >
              Interested in discussing this project? Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </motion.article>
  );
}

export default ProjectDetailPage;
