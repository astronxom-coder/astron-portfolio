import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { technologyCategories } from '@/data/technologies';
import type { ProficiencyStatus, TechnologyCategoryId } from '@/types/portfolio';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { SectionHeading } from '@/components/ui/SectionHeading';

const NODE_POSITIONS: Record<
  TechnologyCategoryId,
  { x: number; y: number; color: string; short: string }
> = {
  frontend: { x: 200, y: 58, color: '#FF604A', short: 'FE' },
  mobile: { x: 340, y: 152, color: '#D8FF64', short: 'MB' },
  backend: { x: 292, y: 312, color: '#A78BFA', short: 'BE' },
  databases: { x: 108, y: 312, color: '#D8FF64', short: 'DB' },
  tools: { x: 60, y: 152, color: '#FF604A', short: 'TL' },
};

const STATUS_STYLE: Record<ProficiencyStatus, { dot: string; pill: string }> = {
  Experienced: {
    dot: 'bg-lime',
    pill: 'border-lime/40 bg-lime/12 text-lime',
  },
  Building: {
    dot: 'bg-coral',
    pill: 'border-coral/40 bg-coral/12 text-coral',
  },
  Practicing: {
    dot: 'bg-lavender',
    pill: 'border-lavender/40 bg-lavender/12 text-lavender',
  },
  Learning: {
    dot: 'bg-canvas/60',
    pill: 'border-canvas/25 bg-canvas/5 text-canvas/80',
  },
};

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState<TechnologyCategoryId>('frontend');

  const activeCategory =
    technologyCategories.find((cat) => cat.id === activeId) ?? technologyCategories[0]!;
  const activeMeta = NODE_POSITIONS[activeCategory.id];

  return (
    <section
      id="skills"
      aria-label="Engineering Capabilities"
      className="relative overflow-hidden bg-plum py-20 text-canvas sm:py-28 lg:py-32"
    >
      <div
        className="bg-studio-grid-dark pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div
        className="hero-atmosphere pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          eyebrow="Engineering Universe"
          title="An interactive map of the stack behind the work."
          description="Explore each domain in the constellation to inspect tools, architectural focus, and honest hands-on working statuses — never invented percentages."
          theme="dark"
          accent="lime"
          rightSlot={
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-wider uppercase">
              <span className="inline-flex items-center gap-1.5 text-lime">
                <span className="h-2 w-2 rounded-full bg-lime" /> Experienced
              </span>
              <span className="inline-flex items-center gap-1.5 text-coral">
                <span className="h-2 w-2 rounded-full bg-coral" /> Building
              </span>
              <span className="inline-flex items-center gap-1.5 text-lavender">
                <span className="h-2 w-2 rounded-full bg-lavender" /> Practicing
              </span>
            </div>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Interactive SVG Technology Constellation */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[420px] border border-canvas/15 bg-plum-deep/85 p-4">
              <svg
                viewBox="0 0 400 400"
                className="h-full w-full"
                role="img"
                aria-label="Interactive five-domain engineering constellation"
              >
                {/* Concentric radar rings */}
                <circle
                  cx="200"
                  cy="200"
                  r="142"
                  fill="none"
                  stroke="#F8F4EC"
                  strokeOpacity="0.12"
                  strokeDasharray="4 8"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="86"
                  fill="none"
                  stroke="#A78BFA"
                  strokeOpacity="0.18"
                />

                {/* Inter-node perimeter polygon */}
                <polygon
                  points="200,58 340,152 292,312 108,312 60,152"
                  fill="none"
                  stroke="#F8F4EC"
                  strokeOpacity="0.14"
                  strokeWidth="1"
                />

                {/* Hub-to-Node Spokes */}
                {technologyCategories.map((cat) => {
                  const pos = NODE_POSITIONS[cat.id];
                  const isActive = cat.id === activeId;
                  return (
                    <line
                      key={`line-${cat.id}`}
                      x1="200"
                      y1="200"
                      x2={pos.x}
                      y2={pos.y}
                      stroke={isActive ? pos.color : '#F8F4EC'}
                      strokeOpacity={isActive ? 0.9 : 0.16}
                      strokeWidth={isActive ? 2.2 : 1}
                    />
                  );
                })}

                {/* Center Core Hub */}
                <circle
                  cx="200"
                  cy="200"
                  r="34"
                  fill="#171326"
                  stroke={activeMeta.color}
                  strokeWidth="2"
                />
                <text
                  x="200"
                  y="196"
                  textAnchor="middle"
                  fill="#F8F4EC"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="600"
                >
                  STACK
                </text>
                <text
                  x="200"
                  y="212"
                  textAnchor="middle"
                  fill={activeMeta.color}
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {activeMeta.short}
                </text>

                {/* Interactive Domain Nodes */}
                {technologyCategories.map((cat) => {
                  const pos = NODE_POSITIONS[cat.id];
                  const isActive = cat.id === activeId;
                  return (
                    <g
                      key={cat.id}
                      onClick={() => setActiveId(cat.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${cat.label} technologies`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveId(cat.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle cx={pos.x} cy={pos.y} r="34" fill={pos.color} fillOpacity="0.16" />
                      )}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isActive ? 26 : 21}
                        fill={isActive ? pos.color : '#171326'}
                        stroke={pos.color}
                        strokeWidth={isActive ? 2.5 : 1.5}
                      />
                      <text
                        x={pos.x}
                        y={pos.y + 4}
                        textAnchor="middle"
                        fill={isActive ? '#171326' : '#F8F4EC'}
                        fontSize="11"
                        fontFamily="IBM Plex Mono, monospace"
                        fontWeight="700"
                      >
                        {pos.short}
                      </text>
                      <text
                        x={pos.x}
                        y={pos.y + (pos.y < 100 ? -34 : 42)}
                        textAnchor="middle"
                        fill={isActive ? '#F8F4EC' : '#B4ADCA'}
                        fontSize="10.5"
                        fontFamily="Space Grotesk, sans-serif"
                        fontWeight="600"
                      >
                        {cat.label.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <p className="pointer-events-none absolute right-4 bottom-3 left-4 text-center font-mono text-[10px] tracking-[0.14em] text-muted-dark uppercase">
                SELECT ANY ORBIT NODE TO INSPECT DOMAIN
              </p>
            </div>
          </div>

          {/* Right Live Domain Inspector */}
          <div className="lg:col-span-7">
            {/* Quick Accessible Domain Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Engineering capability categories"
              className="flex flex-wrap gap-2"
            >
              {technologyCategories.map((cat) => {
                const isSelected = cat.id === activeId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(cat.id)}
                    className={`cursor-pointer border px-3.5 py-2 font-mono text-xs tracking-[0.1em] uppercase transition-colors ${
                      isSelected
                        ? 'border-lime bg-lime font-semibold text-plum'
                        : 'border-canvas/20 bg-plum-deep text-canvas/85 hover:border-coral hover:text-coral'
                    }`}
                  >
                    {cat.label} ({cat.items.length})
                  </button>
                );
              })}
            </div>

            {/* Active Domain Detail Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="mt-6 border border-canvas/15 bg-plum-deep/90 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-canvas/15 pb-5">
                  <div>
                    <p className="font-mono text-xs tracking-[0.16em] text-coral uppercase">
                      {activeCategory.code}
                    </p>
                    <h3 className="mt-1 font-art text-3xl font-extrabold tracking-tight text-canvas">
                      {activeCategory.label}
                    </h3>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-muted-dark">
                    {activeCategory.summary}
                  </p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {activeCategory.items.map((tech) => {
                    const style = STATUS_STYLE[tech.status];
                    return (
                      <div
                        key={tech.name}
                        className="group border border-canvas/12 bg-plum/80 p-4 transition-colors hover:border-lavender/50"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-display text-lg font-bold tracking-tight text-canvas transition-colors group-hover:text-lime">
                            {tech.name}
                          </h4>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${style.pill}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                              aria-hidden="true"
                            />
                            {tech.status}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-muted-dark">{tech.focus}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
