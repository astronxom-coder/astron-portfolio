import { useState } from 'react';
import { motion } from 'framer-motion';
import { technologyCategories } from '@/data/technologies';
import type { ProficiencyStatus, TechnologyCategoryId } from '@/types/portfolio';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechnologyBadge } from '@/components/ui/TechnologyBadge';

type FilterSelection = 'all' | TechnologyCategoryId;

const STATUS_LEGEND: readonly { status: ProficiencyStatus; dotClass: string; meaning: string }[] = [
  { status: 'Experienced', dotClass: 'bg-electric', meaning: 'Used extensively in shipped work' },
  { status: 'Building', dotClass: 'bg-lime', meaning: 'Actively engineering production features' },
  { status: 'Practicing', dotClass: 'bg-ink/60', meaning: 'Hands-on development and iteration' },
  { status: 'Learning', dotClass: 'bg-muted', meaning: 'Expanding foundational depth' },
];

export function CapabilitiesSection() {
  const [activeCategory, setActiveCategory] = useState<FilterSelection>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? technologyCategories
      : technologyCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      aria-label="Engineering Capabilities"
      className="border-b border-ink/12 bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          eyebrow="Engineering Capabilities"
          title="Tools and technologies applied with honesty and discipline."
          description="Organized across frontend, mobile, backend, databases, and developer tooling — labeled transparently by hands-on working status rather than arbitrary percentages."
          theme="light"
        />

        {/* Filter Bar + Honest Status Legend */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-ink/12 pb-8 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`relative cursor-pointer border px-4 py-2 font-mono text-xs tracking-[0.1em] uppercase transition-colors ${
                activeCategory === 'all'
                  ? 'border-ink bg-ink text-ivory'
                  : 'border-ink/15 bg-white text-ink hover:border-ink/40'
              }`}
            >
              All ({technologyCategories.reduce((sum, cat) => sum + cat.items.length, 0)})
            </button>

            {technologyCategories.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative cursor-pointer border px-4 py-2 font-mono text-xs tracking-[0.1em] uppercase transition-colors ${
                    isSelected
                      ? 'border-electric bg-electric text-white'
                      : 'border-ink/15 bg-white text-ink hover:border-ink/40'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {STATUS_LEGEND.map((item) => (
              <span
                key={item.status}
                title={item.meaning}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted"
              >
                <span className={`h-2 w-2 rounded-full ${item.dotClass}`} aria-hidden="true" />
                <span>{item.status}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Category Ledger */}
        <div className="mt-10 space-y-12">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="grid gap-6 border-b border-ink/10 pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tracking-[0.16em] text-electric uppercase">
                  {category.code}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {category.label}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  {category.summary}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {category.items.map((tech) => (
                  <TechnologyBadge
                    key={tech.name}
                    name={tech.name}
                    status={tech.status}
                    focus={tech.focus}
                    variant="detailed"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
