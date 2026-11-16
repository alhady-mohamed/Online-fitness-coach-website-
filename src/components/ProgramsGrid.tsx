import { useState, type MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { TRAINING_PROGRAMS, TrainingProgram } from '../data/coachingData';
import { ImageWithFallback } from './ImageWithFallback';

interface ProgramsGridProps {
  onSelectProgram: (programId: string) => void;
}

interface TiltCardProps {
  program: TrainingProgram;
  billingCycle: 'monthly' | 'quarterly';
  index: number;
  onSelectProgram: (programId: string) => void;
}

/**
 * Interactive training program card with spring-damped 3D perspective tilt,
 * smooth scale elevation, and subtle neon lime hover border glow.
 */
function TiltProgramCard({
  program,
  billingCycle,
  index,
  onSelectProgram,
}: TiltCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activePrice =
    billingCycle === 'monthly' ? program.monthlyPrice : program.quarterlyPrice;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        perspective: 1000,
      }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={`group h-full flex flex-col rounded-xl bg-[#162033] border transition-colors duration-200 overflow-hidden ${
          program.featured
            ? 'border-[#22c55e]/45 shadow-[0_0_32px_rgba(34,197,94,0.12)] hover:border-[#22c55e]/80 hover:shadow-[0_0_40px_rgba(34,197,94,0.22)]'
            : 'border-white/10 hover:border-[#22c55e]/60 hover:shadow-[0_0_32px_rgba(34,197,94,0.16)]'
        }`}
      >
        {/* 4:3 visual header */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0b1120]">
          <ImageWithFallback
            src={program.image}
            alt={program.imageAlt}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            fallbackLabel={program.title}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#162033] via-[#162033]/25 to-transparent"
          />
          <div className="absolute bottom-3 left-5 right-5 flex items-baseline justify-between gap-4">
            <span className="font-mono text-xs font-medium text-[#22c55e]">
              {program.index}.
            </span>
            <span className="text-xs font-medium text-slate-300">
              {program.cadence}
            </span>
          </div>
        </div>

        {/* Card content */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                {program.title}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-slate-400">
                {program.subtitle}
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-mono tabular-nums text-2xl font-semibold text-white">
                ${activePrice}
              </div>
              <div className="text-xs text-slate-400">/ month</div>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            {program.description}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 flex-1">
            {program.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-slate-200"
              >
                <Check
                  className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={() => onSelectProgram(program.id)}
              className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e] ${
                program.featured
                  ? 'bg-[#22c55e] text-[#052e16] hover:bg-[#4ade80] shadow-[0_0_20px_rgba(34,197,94,0.3)]'
                  : 'bg-white/5 text-white border border-white/15 hover:bg-[#22c55e] hover:text-[#052e16] hover:border-[#22c55e]'
              }`}
            >
              <span>Select Program</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

/**
 * Training programs grid with interactive Monthly vs. 12-Week billing
 * segmented control and 3D tilt hover cards.
 */
export function ProgramsGrid({ onSelectProgram }: ProgramsGridProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>(
    'quarterly'
  );

  return (
    <section id="programs" className="py-20 lg:py-28 bg-[#0f172a] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + billing segmented control */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#22c55e]">
              Training Architecture
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Structured Coaching Programs Built Around Measurable Output
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Every plan includes custom exercise selection for your equipment, progressive load
              targets, and nutrition adjustments tracked in real time.
            </p>
          </div>

          {/* Interactive segmented billing control */}
          <div
            role="group"
            aria-label="Billing Cycle"
            className="inline-flex items-center p-1 bg-[#162033] border border-white/10 rounded-lg self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#22c55e] text-[#052e16]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Month-to-Month
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('quarterly')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'quarterly'
                  ? 'bg-[#22c55e] text-[#052e16]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              12-Week Commit (Save 15%)
            </button>
          </div>
        </motion.div>

        {/* 2x2 Desktop grid for generous breathing room and clear card readability */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TRAINING_PROGRAMS.map((program, index) => (
            <TiltProgramCard
              key={program.id}
              program={program}
              billingCycle={billingCycle}
              index={index}
              onSelectProgram={onSelectProgram}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
