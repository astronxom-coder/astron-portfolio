import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { navigationItems } from '@/data/navigation';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { useKampalaClock } from '@/hooks/useKampalaClock';
import { isConfiguredUrl } from '@/lib/links';

export function Footer() {
  const localTime = useKampalaClock(profile.location.timezone);
  const location = useLocation();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const handleNav = (sectionId: string) => {
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      target?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate(`/#${sectionId}`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-ivory/12 bg-ink-deep text-ivory">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-ivory/12 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-ivory/25 bg-ivory font-display text-sm font-bold text-ink">
                {profile.monogram}
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-tight text-ivory">
                  {profile.fullName}
                </p>
                <p className="font-mono text-[11px] text-muted-dark">{profile.professionalTitle}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-dark">
              {profile.shortBio}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 border border-ivory/15 px-3 py-1.5 font-mono text-[11px] text-ivory/80">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
              <span>{profile.location.country}</span>
              <span className="text-muted-dark">·</span>
              <span>EAT {localTime}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.16em] text-muted-dark uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="cursor-pointer font-display text-sm text-ivory/80 transition-colors hover:text-lime"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Case Studies Column */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.16em] text-muted-dark uppercase">
              Selected Projects
            </p>
            <ul className="mt-4 space-y-2.5">
              {projects.map((project) => (
                <li key={project.slug}>
                  <button
                    type="button"
                    onClick={() => navigate(`/work/${project.slug}`)}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-display text-sm text-ivory/80 transition-colors hover:text-lime"
                  >
                    <span className="font-mono text-[11px] text-muted-dark">{project.number}</span>
                    <span>{project.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-dark" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-4 font-mono text-xs">
              {isConfiguredUrl(profile.contact.portfolioRepo.url) && (
                <a
                  href={profile.contact.portfolioRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/80 underline-offset-4 hover:text-lime hover:underline"
                >
                  GitHub Repo
                </a>
              )}
              {isConfiguredUrl(profile.contact.linkedin.url) && (
                <a
                  href={profile.contact.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/80 underline-offset-4 hover:text-lime hover:underline"
                >
                  LinkedIn
                </a>
              )}
              <a
                href={profile.contact.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory/80 underline-offset-4 hover:text-lime hover:underline"
              >
                WhatsApp
              </a>
              {profile.contact.email && (
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="text-ivory/80 underline-offset-4 hover:text-lime hover:underline"
                >
                  Email
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted-dark">
            &copy; {year} {profile.fullName}. Engineered with React, TypeScript &amp; Tailwind CSS.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-2 border border-ivory/20 px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] text-ivory uppercase transition-colors hover:border-lime hover:text-lime"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
