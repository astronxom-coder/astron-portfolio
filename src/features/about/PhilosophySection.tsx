import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { engineeringPhilosophy } from '@/data/philosophy';
import { EDITORIAL_EASE } from '@/animations/motionPresets';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function PhilosophySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = engineeringPhilosophy[activeIndex] ?? engineeringPhilosophy[0]!;

  return (
    <section
      aria-label="Engineering Philosophy"
      className="relative overflow-hidden bg-coral py-20 text-plum sm:py-28 lg:py-32"
    >
      {/* Massive Kinetic Background Index Numeral */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-14 select-none font-art text-[16rem] font-extrabold leading-none text-plum/[0.09] sm:text-[24rem]"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={active.number}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="block"
          >
            {active.number}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="04"
          eyebrow="Engineering Philosophy"
          title="Five principles behind every architecture decision."
          description="Select or hover any principle to inspect how it shapes real product work."
          theme="coral"
          accent="lime"
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Kinetic Typographic List (No Repetitive Cards) */}
          <ol className="divide-y divide-plum/20 border-b border-plum/20 lg:col-span-7">
            {engineeringPhilosophy.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <li key={item.number}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`group flex w-full cursor-pointer items-baseline justify-between gap-4 py-6 text-left transition-all sm:py-7 ${
                      isSelected ? 'pl-3 sm:pl-5' : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs font-bold tracking-[0.16em] ${
                          isSelected ? 'bg-plum px-2 py-0.5 text-lime' : 'text-plum/70'
                        }`}
                      >
                        {item.number}
                      </span>
                      <h3 className="font-art text-2xl font-extrabold tracking-tight text-plum sm:text-4xl">
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                        isSelected ? 'bg-lime ring-2 ring-plum' : 'bg-plum/25'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Right Live Manifesto Spotlight Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.number}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="border-2 border-plum bg-plum p-7 text-canvas shadow-[10px_10px_0px_#D8FF64] sm:p-9"
              >
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.16em] uppercase">
                  <span className="text-lime">PRINCIPLE {active.number} / 05</span>
                  <span className="text-lavender">IN PRACTICE</span>
                </div>

                <h4 className="mt-5 font-art text-3xl font-extrabold tracking-tight text-canvas">
                  {active.title}
                </h4>

                <p className="mt-4 text-base leading-relaxed text-canvas/90">{active.statement}</p>

                <div className="mt-6 border-t border-canvas/15 pt-5">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-coral uppercase">
                    How I Apply It
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-muted-dark">
                    {active.practice}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
