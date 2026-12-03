import type { ProficiencyStatus } from '@/types/portfolio';

interface TechnologyBadgeProps {
  name: string;
  status?: ProficiencyStatus;
  focus?: string;
  variant?: 'detailed' | 'compact';
  theme?: 'light' | 'dark';
}

const statusAccent: Record<ProficiencyStatus, { dot: string; labelClass: string }> = {
  Experienced: {
    dot: 'bg-electric',
    labelClass: 'text-ink border-ink/20 bg-white',
  },
  Building: {
    dot: 'bg-lime',
    labelClass: 'text-ink border-ink/20 bg-lime/30',
  },
  Practicing: {
    dot: 'bg-ink/60',
    labelClass: 'text-ink border-ink/15 bg-ivory-muted/70',
  },
  Learning: {
    dot: 'bg-muted',
    labelClass: 'text-muted border-ink/15 bg-transparent',
  },
};

export function TechnologyBadge({
  name,
  status,
  focus,
  variant = 'compact',
  theme = 'light',
}: TechnologyBadgeProps) {
  if (variant === 'compact') {
    return (
      <span
        className={`inline-flex items-center border px-2.5 py-1 font-mono text-[11px] tracking-wide ${
          theme === 'dark'
            ? 'border-ivory/20 bg-ivory/5 text-ivory/90'
            : 'border-ink/15 bg-white/80 text-ink'
        }`}
      >
        {name}
      </span>
    );
  }

  const badgeMeta = status ? statusAccent[status] : null;

  return (
    <div className="group border border-ink/12 bg-white p-5 transition-colors duration-200 hover:border-electric/50">
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-display text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-electric">
          {name}
        </h4>
        {status && badgeMeta && (
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${badgeMeta.labelClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${badgeMeta.dot}`} aria-hidden="true" />
            {status}
          </span>
        )}
      </div>
      {focus && <p className="mt-2.5 text-sm leading-relaxed text-muted">{focus}</p>}
    </div>
  );
}
