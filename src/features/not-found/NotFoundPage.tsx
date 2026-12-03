import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { projects } from '@/data/projects';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  useDocumentMeta({
    title: '404 — Page Not Found | Software Engineer Portfolio',
    description: 'The requested portfolio route could not be found.',
    pathname: '/404',
  });

  return (
    <section className="relative bg-editorial-grid py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl border border-ink/15 bg-white p-8 sm:p-12">
          <p className="font-mono text-xs tracking-[0.18em] text-electric uppercase">
            Error 404 · Route Not Found
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl">
            This page does not exist.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            The route you followed may have moved or been mistyped. Return to the main portfolio or
            jump directly into one of the three flagship case studies below.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="link" to="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Button>
            <Button as="link" to="/#contact" variant="outline" size="md">
              Contact Me
            </Button>
          </div>

          <div className="mt-10 border-t border-ink/12 pt-6">
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              Featured Case Studies
            </p>
            <ul className="mt-3 space-y-2">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 font-display text-base font-medium text-ink transition-colors hover:text-electric"
                  >
                    <span className="font-mono text-xs text-muted">{project.number}</span>
                    <span>{project.name}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
