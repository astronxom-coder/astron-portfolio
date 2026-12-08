import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { profile } from '@/data/profile';

const INTRO_SEEN_KEY = 'astron-studio-intro-seen';

interface IntroCurtainProps {
  onComplete: () => void;
}

export function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (reducedMotion || !visible) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      } catch {
        // ignore storage errors
      }
      setVisible(false);
      onComplete();
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, visible, onComplete]);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio introduction sequence"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[70] flex flex-col justify-between overflow-hidden bg-plum-deep px-6 py-8 text-canvas sm:px-12"
        >
          {/* Ambient studio bloom */}
          <div
            className="hero-atmosphere pointer-events-none absolute inset-0 opacity-90"
            aria-hidden="true"
          />
          <div
            className="bg-studio-grid-dark pointer-events-none absolute inset-0 opacity-50"
            aria-hidden="true"
          />

          {/* Top Bar with Skip Action */}
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.22em] text-lime uppercase">
              SEQ // 001
            </span>
            <button
              type="button"
              onClick={handleSkip}
              className="cursor-pointer border border-canvas/25 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-canvas uppercase transition-colors hover:border-lime hover:text-lime"
            >
              Skip Intro
            </button>
          </div>

          {/* Centerpiece Monogram & Masked Typography */}
          <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '110%', scale: 0.9 }}
                animate={{ y: '0%', scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4"
              >
                <span className="inline-flex h-16 w-16 items-center justify-center bg-coral font-art text-2xl font-extrabold text-plum sm:h-20 sm:w-20 sm:text-3xl">
                  {profile.monogram}
                </span>
                <span className="font-art text-4xl font-extrabold tracking-tight text-canvas sm:text-6xl">
                  {profile.fullName}
                </span>
              </motion.div>
            </div>

            <div className="mt-5 overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs tracking-[0.22em] text-lavender uppercase sm:text-sm"
              >
                CREATIVE ENGINEERING · FULL-STACK SYSTEMS · UGANDA
              </motion.p>
            </div>

            {/* Expressive Color Wipe Progress Bar */}
            <div className="mt-8 h-[3px] w-56 overflow-hidden bg-canvas/15 sm:w-72">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-gradient-to-r from-coral via-lavender to-lime"
              />
            </div>
          </div>

          {/* Bottom Coordinate Footer */}
          <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-muted-dark uppercase">
            <span>0.3476° N · 32.5825° E</span>
            <span>LOADING DIGITAL EXPERIENCE</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
