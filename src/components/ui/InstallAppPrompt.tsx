import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Share, X } from 'lucide-react';
import { usePwaInstall } from '@/hooks/usePwaInstall';
import { EDITORIAL_EASE } from '@/animations/motionPresets';

export function InstallAppPrompt() {
  const { canNativeInstall, showIosInstructions, dismissed, promptInstall, dismiss } =
    usePwaInstall();
  const [iosGuideOpen, setIosGuideOpen] = useState(false);

  const visible = !dismissed && (canNativeInstall || showIosInstructions);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Install portfolio app"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="fixed right-4 bottom-4 left-4 z-30 mx-auto max-w-md border border-ivory/20 bg-ink p-4 text-ivory shadow-2xl sm:left-auto"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ivory/20 bg-electric font-display text-xs font-bold text-white">
                AX
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-lime uppercase">
                  Install App
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-ivory">
                  Save ASTRON XOM Portfolio
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-dark">
                  Quick home-screen access with offline support.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss install prompt"
              className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-ivory/15 text-muted-dark transition-colors hover:border-ivory/40 hover:text-ivory"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {canNativeInstall && (
            <div className="mt-3.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => void promptInstall()}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-electric px-4 py-2.5 font-display text-xs font-semibold text-white transition-colors hover:bg-electric-hover"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Install on Phone
              </button>
            </div>
          )}

          {showIosInstructions && (
            <div className="mt-3.5">
              {!iosGuideOpen ? (
                <button
                  type="button"
                  onClick={() => setIosGuideOpen(true)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-ivory/25 px-4 py-2 font-mono text-[11px] tracking-[0.1em] text-ivory uppercase transition-colors hover:border-lime hover:text-lime"
                >
                  <Share className="h-3.5 w-3.5" aria-hidden="true" />
                  How to Add on iPhone
                </button>
              ) : (
                <p className="border-l-2 border-lime bg-ivory/5 px-3 py-2 font-mono text-[11px] leading-relaxed text-ivory/90">
                  Tap the Safari <strong>Share</strong> icon below, then choose{' '}
                  <strong>Add to Home Screen</strong>.
                </p>
              )}
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
