import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    setEnabled(finePointer);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('has-custom-cursor');
    let rafId = 0;

    const handleMove = (event: MouseEvent) => {
      targetPos.current.x = event.clientX;
      targetPos.current.y = event.clientY;
      setIsVisible(true);

      const target = event.target as HTMLElement | null;
      const labeledEl = target?.closest<HTMLElement>('[data-cursor-label]');
      if (labeledEl) {
        setCursorLabel(labeledEl.dataset.cursorLabel ?? null);
        setIsInteractive(true);
        return;
      }

      const interactiveEl = target?.closest<HTMLElement>(
        'a, button, [role="button"], [data-cursor="interactive"]',
      );
      setCursorLabel(null);
      setIsInteractive(Boolean(interactiveEl));
    };

    const handleLeave = () => {
      setIsVisible(false);
      setCursorLabel(null);
      setIsInteractive(false);
    };

    const render = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.18;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 hidden items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out md:flex ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${
        cursorLabel
          ? 'h-16 w-16 border border-electric bg-electric text-white shadow-sm'
          : isInteractive
            ? 'h-9 w-9 border border-electric bg-electric/12'
            : 'h-5 w-5 border border-ink/40 bg-transparent'
      }`}
    >
      {cursorLabel && (
        <span className="px-1 text-center font-mono text-[9px] font-semibold leading-tight tracking-[0.1em] uppercase">
          {cursorLabel}
        </span>
      )}
    </div>
  );
}
