import type { ReactNode } from 'react';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  theme?: 'light' | 'dark';
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  theme = 'light',
  rightSlot,
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`border-b pb-8 sm:pb-10 ${
        isDark ? 'border-ivory/15' : 'border-ink/12'
      } ${className}`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase">
          <span
            className={`inline-flex items-center px-2 py-0.5 font-medium ${
              isDark ? 'bg-lime text-ink' : 'bg-ink text-ivory'
            }`}
          >
            {index}
          </span>
          <span className={isDark ? 'text-muted-dark' : 'text-muted'}>{eyebrow}</span>
        </div>
        {rightSlot && <div>{rightSlot}</div>}
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2
          className={`font-display text-3xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:col-span-7 lg:text-[3.5rem] ${
            isDark ? 'text-ivory' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`max-w-xl text-base leading-relaxed lg:col-span-5 lg:justify-self-end ${
              isDark ? 'text-muted-dark' : 'text-muted'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
