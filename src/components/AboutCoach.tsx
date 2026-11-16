import { motion } from 'motion/react';
import { Award, ShieldCheck, Target } from 'lucide-react';
import { COACH_IMAGE } from '../data/coachingData';
import { ImageWithFallback } from './ImageWithFallback';

interface AboutCoachProps {
  onBookSession: () => void;
}

const METHODOLOGY_PILLARS = [
  {
    icon: Target,
    title: '01. Biomechanical Efficiency',
    description:
      'Exercise selection matches your joint levers and mobility profile so heavy loads build muscle instead of nagging tendon irritation.',
  },
  {
    icon: ShieldCheck,
    title: '02. Sustainable Caloric Precision',
    description:
      'Macro targets adjust weekly to biofeedback—sleep quality, training output, and average weight trends—eliminating rebound crash dieting.',
  },
  {
    icon: Award,
    title: '03. Data-Backed Accountability',
    description:
      'Every rep, tempo, and weekly check-in video receives direct feedback within 48 hours so guesswork never stalls a training block.',
  },
];

/**
 * Editorial 2-column About Coach section introducing Marcus Vance and
 * the Vanguard training methodology.
 */
export function AboutCoach({ onBookSession }: AboutCoachProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#0b1120] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Coach portrait */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[420px] rounded-xl overflow-hidden border border-white/10 bg-[#162033]">
              <ImageWithFallback
                src={COACH_IMAGE}
                alt="Coach Marcus Vance inside the Vanguard strength facility"
                className="w-full h-full object-cover object-top"
                fallbackLabel="Coach Marcus Vance · CSCS"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-1">
                <span className="font-display text-2xl font-bold text-white tracking-tight">
                  Marcus Vance, CSCS
                </span>
                <span className="text-xs text-slate-300">
                  Head Strength Coach · B.S. Kinesiology · PN Level 2
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial philosophy and credentials */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#22c55e]">
                Coaching Philosophy
              </p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance">
                Discipline Over Hype. Systems Over Shortcuts.
              </h2>
              <p className="mt-5 text-base text-slate-300 leading-relaxed max-w-2xl">
                After twelve years coaching collegiate athletes, physicians, and startup founders in
                Los Angeles, one pattern holds true: consistency outperforms intensity. We design
                training blocks that integrate smoothly into a demanding workweek while producing
                verifiable body composition and strength gains.
              </p>
            </div>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {METHODOLOGY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="py-5 flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-[#162033] border border-white/10 text-[#22c55e] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-400">
                <span>NSCA Certified Strength Specialist</span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>USA Weightlifting Level 1</span>
              </div>
              <button
                type="button"
                onClick={onBookSession}
                className="px-5 py-2.5 text-sm font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Schedule Strategy Call
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
