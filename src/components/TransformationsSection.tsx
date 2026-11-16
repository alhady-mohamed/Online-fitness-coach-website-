import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TRANSFORMATIONS } from '../data/coachingData';

/**
 * Interactive client transformations and verified reviews carousel with
 * quantified before/after outcomes and direct client switcher controls.
 */
export function TransformationsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TRANSFORMATIONS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TRANSFORMATIONS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TRANSFORMATIONS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="transformation"
      className="py-20 lg:py-28 bg-[#0f172a] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#22c55e]">
              Verified Client Outcomes
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Real Transformations Logged Over 12 to 24 Weeks
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client transformation"
              className="p-2.5 rounded-lg bg-[#162033] border border-white/10 text-slate-200 hover:border-[#22c55e]/60 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client transformation"
              className="p-2.5 rounded-lg bg-[#162033] border border-white/10 text-slate-200 hover:border-[#22c55e]/60 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Active Transformation Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 rounded-xl bg-[#162033] border border-white/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  {/* Rating stars + metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${current.rating} out of 5 stars`}
                    >
                      {Array.from({ length: current.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#22c55e] text-[#22c55e]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <div className="text-xs font-medium text-slate-400">
                      <span>{current.programUsed}</span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span className="font-mono text-slate-200">
                        {current.timeframe}
                      </span>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="mt-6 flex items-start gap-4">
                    <Quote
                      className="w-7 h-7 text-[#22c55e]/60 shrink-0 mt-1 hidden sm:block"
                      aria-hidden="true"
                    />
                    <blockquote className="text-lg sm:text-xl text-slate-100 leading-relaxed font-medium">
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>
                  </div>

                  {/* Quantified Before / After Grid */}
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        Starting Baseline
                      </p>
                      <p className="mt-1.5 text-sm text-slate-300">
                        {current.beforeSummary}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#22c55e]">
                        Post-Block Result
                      </p>
                      <p className="mt-1.5 text-sm text-white font-medium">
                        {current.afterSummary}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Attribution & headline outcome */}
                <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold text-white">
                      {current.clientName}
                    </p>
                    <p className="text-xs text-slate-400">
                      {current.roleAndLocation}
                    </p>
                  </div>
                  <div className="flex items-center gap-6 font-mono tabular-nums">
                    <div className="text-right">
                      <span className="block text-lg font-semibold text-[#22c55e]">
                        {current.primaryMetric}
                      </span>
                      <span className="block text-xs text-slate-400">
                        Primary Outcome
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-lg font-semibold text-white">
                        {current.secondaryMetric}
                      </span>
                      <span className="block text-xs text-slate-400">
                        Performance Mark
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Client Selector Rail */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {TRANSFORMATIONS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e] ${
                    isActive
                      ? 'bg-[#162033] border-[#22c55e]/60 shadow-[0_0_24px_rgba(34,197,94,0.12)]'
                      : 'bg-[#0b1120] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-white">
                      {item.clientName}
                    </span>
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#22c55e]">
                      {item.primaryMetric}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.roleAndLocation} · {item.timeframe}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
