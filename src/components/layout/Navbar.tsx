import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigationItems } from '@/data/navigation';
import { profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { Button } from '@/components/ui/Button';

const HOME_SECTION_IDS = ['home', 'work', 'about', 'skills', 'contact'] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(HOME_SECTION_IDS, isHome);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleSectionLink = (sectionId: string) => {
    // Release body scroll lock immediately before scrolling on mobile
    document.body.style.overflow = '';
    setMobileOpen(false);

    if (isHome) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', `/#${sectionId}`);
        }
      });
      return;
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
          scrolled || mobileOpen
            ? 'border-b border-ink/12 bg-ivory lg:bg-ivory/92 lg:backdrop-blur-md'
            : 'border-b border-transparent bg-ivory/95 lg:bg-ivory/85 lg:backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Typographic Personal Monogram Logo */}
          <Link
            to="/"
            onClick={(event) => {
              document.body.style.overflow = '';
              setMobileOpen(false);
              if (isHome) {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-electric"
            aria-label="Go to portfolio home"
          >
            <span className="flex h-10 w-10 items-center justify-center border border-ink bg-ink font-display text-sm font-bold tracking-tight text-ivory transition-colors group-hover:border-electric group-hover:bg-electric">
              {profile.monogram}
            </span>
            <span className="flex flex-col">
              <span className="font-display text-sm font-semibold leading-none tracking-tight text-ink">
                {profile.fullName}
              </span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                Software Engineer
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navigationItems.map((item) => {
              const isActive =
                (isHome && activeSection === item.id) ||
                (!isHome && item.id === 'work' && location.pathname.startsWith('/work'));

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionLink(item.id)}
                  className={`group relative cursor-pointer px-4 py-2 font-mono text-xs tracking-[0.1em] uppercase transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span className="mr-1.5 text-[10px] text-electric/80">{item.index}</span>
                  {item.label}
                  <span
                    className={`absolute right-4 bottom-0 left-4 h-[2px] origin-left bg-electric transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button
                size="sm"
                variant="primary"
                onClick={() => handleSectionLink('contact')}
                cursorLabel="CONNECT"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 touch-manipulation items-center justify-center border border-ink/25 bg-white text-ink transition-colors hover:border-ink active:bg-ivory-muted lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Full-Screen Mobile Navigation Drawer — rendered OUTSIDE <header> so backdrop-filter never traps fixed positioning */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 top-[76px] bottom-0 z-40 flex h-[calc(100vh-76px)] h-[calc(100dvh-76px)] flex-col justify-between overflow-y-auto overscroll-contain border-t border-ivory/15 bg-ink px-6 py-8 text-ivory lg:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionLink(item.id)}
                  className="flex touch-manipulation items-baseline justify-between border-b border-ivory/15 py-5 text-left transition-colors active:text-lime hover:text-lime"
                >
                  <span className="font-display text-3xl font-semibold tracking-tight">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs tracking-[0.16em] text-muted-dark">
                    {item.index}
                  </span>
                </button>
              ))}
            </nav>

            <div className="mt-8 space-y-5 border-t border-ivory/15 pt-6 pb-4">
              <div className="flex items-center gap-2.5 font-mono text-xs text-lime">
                <span className="h-2 w-2 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                <span>{profile.availability.label}</span>
              </div>
              <Button
                variant="primary"
                size="lg"
                magnetic={false}
                className="w-full"
                onClick={() => handleSectionLink('contact')}
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <p className="font-mono text-[11px] text-muted-dark">
                {profile.location.regionLabel}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
