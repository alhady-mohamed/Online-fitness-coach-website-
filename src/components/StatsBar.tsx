import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { TRUST_STATS, TrustStat } from '../data/coachingData';

function AnimatedCounter({ stat }: { stat: TrustStat }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const durationMs = 1400;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth cubic ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = stat.target * eased;
      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(stat.target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, stat.target]);

  const formatted = stat.decimals
    ? displayValue.toFixed(stat.decimals)
    : Math.round(displayValue).toLocaleString();

  return (
    <div ref={ref} className="px-6 py-8 sm:py-10 flex flex-col justify-between">
      <div className="font-mono tabular-nums text-4xl sm:text-5xl font-semibold tracking-tight text-white">
        {formatted}
        <span className="text-[#22c55e]">{stat.suffix}</span>
      </div>
      <div className="mt-3">
        <p className="text-base font-semibold text-slate-100">{stat.label}</p>
        <p className="mt-1 text-sm text-slate-400">{stat.context}</p>
      </div>
    </div>
  );
}

/**
 * Trust bar featuring scroll-triggered animated counters for verified
 * coaching volume, completion rate, and coaching tenure.
 */
export function StatsBar() {
  return (
    <section
      aria-label="Coaching Track Record"
      className="bg-[#0b1120] border-b border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {TRUST_STATS.map((stat) => (
            <AnimatedCounter key={stat.id} stat={stat} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
