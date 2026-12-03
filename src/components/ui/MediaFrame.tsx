import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  hasAsset?: boolean;
  alt: string;
  surfaceLabel: string;
  caption?: string;
  placeholderSpec: string;
  aspectRatio?: '16/10' | '16/9' | '4/3' | '4/5';
  theme?: 'light' | 'dark';
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

const aspectClassMap: Record<NonNullable<MediaFrameProps['aspectRatio']>, string> = {
  '16/10': 'aspect-[16/10]',
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
};

export function MediaFrame({
  src,
  hasAsset = true,
  alt,
  surfaceLabel,
  caption,
  placeholderSpec,
  aspectRatio = '16/10',
  theme = 'dark',
  priority = false,
  className = '',
  imageClassName = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  const isDark = theme === 'dark';

  const showImage = hasAsset && !hasError;

  return (
    <div
      className={`relative w-full overflow-hidden border ${aspectClassMap[aspectRatio]} ${
        isDark
          ? 'border-ivory/15 bg-ink-deep text-ivory'
          : 'border-ink/15 bg-ivory-muted/70 text-ink'
      } ${className}`}
    >
      {showImage ? (
        <>
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover object-top transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            } ${imageClassName}`}
          />
          {!isLoaded && (
            <div
              className={`absolute inset-0 ${isDark ? 'bg-ink-soft/60' : 'bg-ivory-muted'}`}
              aria-hidden="true"
            />
          )}
        </>
      ) : (
        <div
          className={`relative flex h-full w-full flex-col justify-between p-5 sm:p-7 ${
            isDark ? 'bg-editorial-grid-dark bg-ink-deep' : 'bg-editorial-grid bg-ivory-muted/60'
          }`}
          role="img"
          aria-label={alt}
        >
          {/* Architectural corner registration marks */}
          <span
            className={`pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l ${
              isDark ? 'border-lime/70' : 'border-electric'
            }`}
            aria-hidden="true"
          />
          <span
            className={`pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r ${
              isDark ? 'border-lime/70' : 'border-electric'
            }`}
            aria-hidden="true"
          />
          <span
            className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${
              isDark ? 'border-lime/70' : 'border-electric'
            }`}
            aria-hidden="true"
          />
          <span
            className={`pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b ${
              isDark ? 'border-lime/70' : 'border-electric'
            }`}
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase ${
                isDark
                  ? 'border-ivory/20 bg-ink/80 text-lime'
                  : 'border-ink/20 bg-white/90 text-electric'
              }`}
            >
              <ImageIcon className="h-3 w-3" aria-hidden="true" />
              {surfaceLabel}
            </span>
            <span
              className={`font-mono text-[10px] tracking-[0.12em] uppercase ${
                isDark ? 'text-muted-dark' : 'text-muted'
              }`}
            >
              REAL MEDIA SLOT
            </span>
          </div>

          <div className="my-auto py-4">
            <p
              className={`font-display text-lg font-medium tracking-tight sm:text-xl ${
                isDark ? 'text-ivory' : 'text-ink'
              }`}
            >
              {caption ?? surfaceLabel}
            </p>
            <p
              className={`mt-2 max-w-md font-mono text-xs leading-relaxed ${
                isDark ? 'text-muted-dark' : 'text-muted'
              }`}
            >
              {placeholderSpec}
            </p>
          </div>

          <div
            className={`flex items-center justify-between border-t pt-3 font-mono text-[10px] tracking-wider ${
              isDark ? 'border-ivory/10 text-muted-dark' : 'border-ink/10 text-muted'
            }`}
          >
            <span className="truncate">{src}</span>
            <span className="shrink-0 pl-3 uppercase">NO FABRICATED UI</span>
          </div>
        </div>
      )}
    </div>
  );
}
