import { useEffect, useRef, useState } from 'react';
import { Film, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { VideoAssetConfig } from '@/types/portfolio';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface VideoShowcaseProps {
  video: VideoAssetConfig;
  theme?: 'light' | 'dark';
}

export function VideoShowcase({ video, theme = 'dark' }: VideoShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const hasSources = Boolean(video.webmSrc || video.mp4Src);

  useEffect(() => {
    if (!hasSources || !containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasSources]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const isDark = theme === 'dark';

  if (!hasSources || videoFailed) {
    return (
      <div
        ref={containerRef}
        className={`border p-6 sm:p-8 ${
          isDark ? 'border-ivory/15 bg-ink-deep text-ivory' : 'border-ink/15 bg-white text-ink'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] uppercase">
            <Film
              className={`h-4 w-4 ${isDark ? 'text-lime' : 'text-electric'}`}
              aria-hidden="true"
            />
            <span>Optional Video Walkthrough</span>
          </div>
          <span
            className={`border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase ${
              isDark ? 'border-ivory/20 text-muted-dark' : 'border-ink/15 text-muted'
            }`}
          >
            WebM + MP4 Ready
          </span>
        </div>

        <h4 className="mt-4 font-display text-xl font-semibold tracking-tight">{video.title}</h4>
        <p
          className={`mt-2 max-w-2xl text-sm leading-relaxed ${isDark ? 'text-muted-dark' : 'text-muted'}`}
        >
          {video.caption}
        </p>
        <p
          className={`mt-4 border-t pt-4 font-mono text-xs ${
            isDark ? 'border-ivory/10 text-muted-dark' : 'border-ink/10 text-muted'
          }`}
        >
          {video.placeholderSpec}
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden border ${
        isDark ? 'border-ivory/15 bg-ink-deep' : 'border-ink/15 bg-ink'
      }`}
    >
      <div className="relative aspect-video w-full bg-ink-deep">
        {shouldLoad && (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster={video.posterSrc ?? undefined}
            playsInline
            muted={isMuted}
            loop
            preload="metadata"
            autoPlay={!reducedMotion}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setVideoFailed(true)}
            aria-label={video.title}
          >
            {video.webmSrc && <source src={video.webmSrc} type="video/webm" />}
            {video.mp4Src && <source src={video.mp4Src} type="video/mp4" />}
          </video>
        )}

        <div className="absolute right-4 bottom-4 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video demonstration' : 'Play video demonstration'}
            className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 bg-ink/85 text-ivory transition-colors hover:border-lime hover:text-lime"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 bg-ink/85 text-ivory transition-colors hover:border-lime hover:text-lime"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ivory/10 px-5 py-3 text-xs text-muted-dark">
        <span className="font-display font-medium text-ivory">{video.title}</span>
        <span className="font-mono text-[11px]">{video.caption}</span>
      </div>
    </div>
  );
}
