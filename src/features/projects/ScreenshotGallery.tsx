import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { ProjectImageSlot } from '@/types/portfolio';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { MediaFrame } from '@/components/ui/MediaFrame';

interface ScreenshotGalleryProps {
  items: readonly ProjectImageSlot[];
  projectName: string;
}

export function ScreenshotGallery({ items, projectName }: ScreenshotGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, items.length]);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((shot, idx) => (
          <figure key={shot.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-electric"
              aria-label={`Inspect ${shot.caption} in lightbox`}
              data-cursor-label="INSPECT"
            >
              <MediaFrame
                src={shot.src}
                hasAsset={shot.hasAsset}
                alt={shot.alt}
                surfaceLabel={shot.surfaceLabel}
                caption={shot.caption}
                placeholderSpec={shot.placeholderSpec}
                aspectRatio={shot.aspectRatio}
                theme="light"
                imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span
                className="pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center border border-ink/20 bg-white/90 text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>
            <figcaption className="mt-3 flex items-baseline justify-between gap-2 text-xs text-muted">
              <span className="font-medium text-ink">{shot.caption}</span>
              <span className="shrink-0 font-mono text-[10px]">
                0{idx + 1} / 0{items.length}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} media preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink-deep/92 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative w-full max-w-5xl border border-ivory/20 bg-ink p-4 sm:p-6"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-ivory/15 pb-3">
                <div className="font-mono text-xs tracking-[0.12em] text-ivory uppercase">
                  <span className="text-lime">
                    0{selectedIndex + 1} / 0{items.length}
                  </span>{' '}
                  — {selectedItem.surfaceLabel}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close media preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-lime hover:text-lime"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <MediaFrame
                src={selectedItem.src}
                hasAsset={selectedItem.hasAsset}
                alt={selectedItem.alt}
                surfaceLabel={selectedItem.surfaceLabel}
                caption={selectedItem.caption}
                placeholderSpec={selectedItem.placeholderSpec}
                aspectRatio={selectedItem.aspectRatio}
                theme="dark"
                priority
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-ivory/85">{selectedItem.caption}</p>
                {items.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
                      }
                      aria-label="Previous screenshot"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-lime hover:text-lime"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                      aria-label="Next screenshot"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-lime hover:text-lime"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
