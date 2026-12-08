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
  const [progress, setProgress] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  const hasSources = Boolean(video.webmSrc || video.mp4Src);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!hasSources || !containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = Boolean(entries[0]?.isIntersecting);
        if (inView) {
          setShouldLoad(true);
        } else if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
        }
      },
      { rootMargin: '180px 0px' },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasSources]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  if (!hasSources || videoFailed) {
    return (
      <div
        ref={containerRef}
        className={`overflow-hidden border ${
          isDark ? 'border-canvas/15 bg-plum-deep text-canvas' : 'border-plum/15 bg-white text-plum'
        }`}
      >
        {video.posterSrc && (
          <div className="relative aspect-video w-full overflow-hidden bg-plum-deep">
            <img
              src={video.posterSrc}
              alt={video.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase">
            <Film className={`h-4 w-4 ${isDark ? 'text-lime' : 'text-coral'}`} aria-hidden="true" />
            <span>{video.title}</span>
          </div>
          <p
            className={`mt-2 text-xs leading-relaxed ${isDark ? 'text-muted-dark' : 'text-muted'}`}
          >
            {video.caption}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden border ${
        isDark ? 'border-canvas/20 bg-plum-deep' : 'border-plum/20 bg-plum'
      }`}
    >
      <div className="relative aspect-video w-full bg-plum-deep">
        {shouldLoad ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster={video.posterSrc ?? undefined}
            playsInline
            muted={isMuted}
            loop
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={(e) => {
              const el = e.currentTarget;
              if (el.duration > 0) {
                setProgress((el.currentTime / el.duration) * 100);
              }
            }}
            onError={() => setVideoFailed(true)}
            aria-label={video.title}
          >
            {video.webmSrc && <source src={video.webmSrc} type="video/webm" />}
            {video.mp4Src && <source src={video.mp4Src} type="video/mp4" />}
          </video>
        ) : (
          video.posterSrc && (
            <img
              src={video.posterSrc}
              alt={video.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          )
        )}

        {/* Center Play Overlay when paused */}
        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Play ${video.title}`}
            className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-plum-deep/35 transition-colors hover:bg-plum-deep/20"
          >
            <span className="inline-flex items-center gap-2.5 bg-lime px-5 py-3 font-mono text-xs font-bold tracking-[0.14em] text-plum uppercase shadow-lg transition-transform group-hover:scale-105">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              {reducedMotion ? 'Play Video Demo' : 'Play Walkthrough'}
            </span>
          </button>
        )}

        {/* Corner Playback Controls */}
        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video demonstration' : 'Play video demonstration'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-canvas/25 bg-plum-deep/90 text-canvas transition-colors hover:border-lime hover:text-lime"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-canvas/25 bg-plum-deep/90 text-canvas transition-colors hover:border-lime hover:text-lime"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>

        {/* Thin Playback Progress Bar */}
        <div className="absolute right-0 bottom-0 left-0 h-1 bg-canvas/15" aria-hidden="true">
          <div
            className="h-full bg-coral transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-canvas/12 px-4 py-3 text-xs text-muted-dark">
        <span className="font-display font-medium text-canvas">{video.title}</span>
        <span className="font-mono text-[10px] tracking-wider uppercase text-lime">
          MP4 · LAZY LOADED
        </span>
      </div>
    </div>
  );
}
