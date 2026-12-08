import type { ReactNode } from 'react';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  theme?: 'light' | 'dark' | 'coral';
  accent?: 'coral' | 'lime' | 'lavender';
  rightSlot?: ReactNode;
  className?: string;
}

const badgeColorMap = {
  coral: 'bg-coral text-plum',
  lime: 'bg-lime text-plum',
  lavender: 'bg-lavender text-plum',
} as const;

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  theme = 'light',
  accent = 'coral',
  rightSlot,
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const isCoral = theme === 'coral';

  return (
    <div
      className={`border-b pb-8 sm:pb-10 ${
        isDark ? 'border-canvas/15' : isCoral ? 'border-plum/25' : 'border-plum/15'
      } ${className}`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 font-bold ${badgeColorMap[accent]}`}
          >
            {index}
          </span>
          <span
            className={
              isDark ? 'text-muted-dark' : isCoral ? 'font-semibold text-plum/85' : 'text-muted'
            }
          >
            {eyebrow}
          </span>
        </div>
        {rightSlot && <div>{rightSlot}</div>}
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2
          className={`font-art text-2xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:col-span-7 lg:text-[3.2rem] ${
            isDark ? 'text-canvas' : 'text-plum'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`max-w-xl text-base leading-relaxed lg:col-span-5 lg:justify-self-end ${
              isDark ? 'text-muted-dark' : isCoral ? 'font-medium text-plum/85' : 'text-muted'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
