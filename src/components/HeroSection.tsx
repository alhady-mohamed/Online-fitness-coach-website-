import { useRef, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowRight, ChevronDown, Timer } from 'lucide-react';
import { HERO_IMAGE } from '../data/coachingData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onBookSession: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HEADLINE_LINE_ONE = ['Transform', 'Your', 'Body,'];
const HEADLINE_LINE_TWO = ['Elevate', 'Your', 'Mind'];

interface ExerciseStage {
  id: string;
  index: string;
  shortLabel: string;
  phaseTitle: string;
  cue: string;
  image: string;
  alt: string;
  targetProgress: number;
  objectClass: string;
}

const EXERCISE_STAGES: ExerciseStage[] = [
  {
    id: 'setup',
    index: '01',
    shortLabel: 'Setup',
    phaseTitle: 'Setup & Brace',
    cue: 'Feet planted shoulder-width, core braced, chalked grip locked on the bar.',
    image: HERO_IMAGE,
    alt: 'Strength athlete chalking hands before an Olympic barbell lift',
    targetProgress: 0.08,
    objectClass: 'object-cover object-center',
  },
  {
    id: 'descent',
    index: '02',
    shortLabel: 'Descent',
    phaseTitle: 'Controlled Descent',
    cue: 'Hips hinge back with knees tracking over toes through parallel depth.',
    image: '/assets/aistudio/fitness_551ef95d.png',
    alt: 'Athlete lowering a loaded barbell into a parallel back squat',
    // Zoom slightly to cleanly crop side white margins from the uploaded frame
    targetProgress: 0.5,
    objectClass: 'object-cover object-[50%_28%] scale-[1.26]',
  },
  {
    id: 'bottom',
    index: '03',
    shortLabel: 'Depth',
    phaseTitle: 'Full-Depth Drive',
    cue: 'Upright torso at the bottom hole, driving forcefully through mid-foot.',
    image: '/assets/aistudio/squats_f46b90de.jpg',
    alt: 'Athlete holding the bottom of a deep barbell back squat inside a power rack',
    targetProgress: 0.92,
    objectClass: 'object-cover object-[50%_24%] scale-[1.04]',
  },
];

const HERO_METRICS = [
  { value: '1,450+', label: 'Clients Transformed' },
  { value: '96.4%', label: '90-Day Goal Rate' },
  { value: '12 Yrs', label: 'CSCS Coaching' },
];

/**
 * Scroll-driven sticky Hero Section showcasing a live 3-stage Barbell Squat
 * progression animated directly by vertical scroll position, paired with
 * kinetic word-by-word typography, pointer-reactive parallax, and clickable
 * stage scrubbing.
 */
export function HeroSection({ onBookSession }: HeroSectionProps) {
  const scrollTrackRef = useRef<HTMLElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [depthPercent, setDepthPercent] = useState(0);

  // Track scroll progress across the pinned hero sequence
  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Update discrete phase index and integer depth % cleanly
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const nextDepth = Math.round(clamped * 100);
    setDepthPercent((prev) => (prev === nextDepth ? prev : nextDepth));

    const nextStage = clamped < 0.34 ? 0 : clamped < 0.68 ? 1 : 2;
    setActiveStageIdx((prev) => (prev === nextStage ? prev : nextStage));
  });

  // Layer 1: Setup & Lockout (0.00 -> 0.42)
  const stage1Opacity = useTransform(smoothProgress, [0, 0.28, 0.44], [1, 1, 0]);
  const stage1Scale = useTransform(smoothProgress, [0, 0.44], [1.02, 1.1]);
  const stage1Y = useTransform(smoothProgress, [0, 0.44], ['0%', '3%']);

  // Layer 2: Parallel Descent Squat (0.26 -> 0.76)
  const stage2Opacity = useTransform(
    smoothProgress,
    [0.24, 0.4, 0.6, 0.76],
    [0, 1, 1, 0]
  );
  const stage2Scale = useTransform(smoothProgress, [0.24, 0.52, 0.76], [1.08, 1.0, 1.06]);
  const stage2Y = useTransform(smoothProgress, [0.24, 0.76], ['-3%', '4%']);

  // Layer 3: Full-Depth Bottom Squat (0.58 -> 1.00)
  const stage3Opacity = useTransform(smoothProgress, [0.58, 0.75, 1], [0, 1, 1]);
  const stage3Scale = useTransform(smoothProgress, [0.58, 1], [1.08, 1.01]);
  const stage3Y = useTransform(smoothProgress, [0.58, 1], ['4%', '0%']);

  // Progress bar & subtle barbell vertical travel marker
  const barTravelY = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  // Pointer-reactive camera depth on desktop
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const camShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [14, -14]);
  const camShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const jumpToStage = (targetProgress: number) => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = track.offsetHeight - (window.innerHeight - 64);
    const targetY = trackTop + scrollableDistance * targetProgress;
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  };

  const activeStage = EXERCISE_STAGES[activeStageIdx];
  const stageTransforms = [
    { opacity: stage1Opacity, scale: stage1Scale, y: stage1Y },
    { opacity: stage2Opacity, scale: stage2Scale, y: stage2Y },
    { opacity: stage3Opacity, scale: stage3Scale, y: stage3Y },
  ];

  return (
    <section
      id="home"
      ref={scrollTrackRef}
      aria-label="Hero and scroll-animated barbell squat progression"
      className="relative h-[220vh] md:h-[250vh] bg-[#0b1120] border-b border-white/10"
    >
      {/* Sticky full-viewport stage positioned cleanly beneath the 4rem navbar */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-16 h-[calc(100vh-4rem)] min-h-[600px] w-full flex items-center overflow-hidden"
      >
        {/* Scroll-scrubbed 3-frame exercise sequence */}
        <motion.div
          style={{ x: camShiftX, y: camShiftY }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          {EXERCISE_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.id}
              style={{
                opacity: stageTransforms[idx].opacity,
                scale: stageTransforms[idx].scale,
                y: stageTransforms[idx].y,
              }}
              className="absolute inset-0 will-change-transform"
            >
              <ImageWithFallback
                src={stage.image}
                alt={stage.alt}
                className={`w-full h-full ${stage.objectClass}`}
                fallbackLabel={stage.phaseTitle}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Measured contrast scrims so headlines remain crisp on every frame */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/80 to-[#0f172a]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/15 to-[#0f172a]/45"
        />

        {/* Subtle ambient studio lighting glow */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0.14, 0.28, 0.14],
            x: ['-12%', '6%', '-12%'],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-1/4 z-0 h-[420px] w-[520px] rounded-full bg-[#22c55e]/15 blur-[130px] will-change-transform"
        />

        {/* Subtle vertical barbell depth rail (desktop edge accent) */}
        <div
          aria-hidden="true"
          className="hidden xl:flex flex-col items-center gap-2 absolute right-5 top-1/2 -translate-y-1/2 z-20"
        >
          <span className="font-mono text-[10px] text-slate-400">TOP</span>
          <div className="relative h-44 w-[2px] bg-white/15 rounded-full overflow-hidden">
            <motion.div
              style={{ scaleY: smoothProgress, transformOrigin: '50% 0%' }}
              className="absolute inset-0 bg-[#22c55e]"
            />
            <motion.div
              style={{ top: barTravelY }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#22c55e]"
            />
          </div>
          <span className="font-mono text-[10px] text-[#22c55e]">LOW</span>
        </div>

        {/* Main foreground layout grid */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            {/* Left: Primary Headline & Actions */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col items-start text-left max-w-2xl w-full">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] sm:text-xs md:text-sm font-medium tracking-wide text-[#22c55e] mb-3 sm:mb-4"
              >
                <span className="whitespace-nowrap">NSCA Certified Strength Coaching</span>
                <span aria-hidden="true" className="hidden sm:inline text-slate-500">
                  ·
                </span>
                <span className="text-slate-300 whitespace-nowrap">
                  Los Angeles Studio &amp; Global Online
                </span>
              </motion.div>

              <h1 className="font-display text-[clamp(2.5rem,7.2vw,5rem)] sm:text-[clamp(3.25rem,6vw,4.75rem)] font-bold tracking-tight text-white leading-[0.95] text-balance w-full">
                <span className="flex flex-wrap gap-x-2.5 sm:gap-x-3.5 overflow-hidden pb-0.5">
                  {HEADLINE_LINE_ONE.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={{ y: '108%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.08 + idx * 0.07,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="inline-block will-change-transform"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                <span className="flex flex-wrap gap-x-2.5 sm:gap-x-3.5 overflow-hidden pb-1">
                  {HEADLINE_LINE_TWO.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={{ y: '108%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.28 + idx * 0.07,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="inline-block text-[#22c55e] will-change-transform"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.48, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: '0% 50%' }}
                className="mt-4 sm:mt-5 h-[2px] w-20 sm:w-24 bg-gradient-to-r from-[#22c55e] to-[#4ade80]/30"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.52, ease: EASE_OUT_EXPO }}
                className="mt-3.5 sm:mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl"
              >
                Periodized strength programming, calibrated nutrition targets, and weekly coach
                form audits built for busy professionals ready for measurable, lasting change.
              </motion.p>

              {/* Action buttons: stacked full-width on narrow mobile, inline row from sm+ */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.62, ease: EASE_OUT_EXPO }}
                className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
              >
                <motion.button
                  type="button"
                  onClick={onBookSession}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[46px] text-sm sm:text-base font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg shadow-[0_0_26px_rgba(34,197,94,0.4)] hover:shadow-[0_0_38px_rgba(34,197,94,0.65)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/35 transition-transform duration-700 ease-out group-hover:translate-x-[480%]"
                  />
                  <span className="relative z-10">Start Your Transformation</span>
                  <ArrowRight
                    className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.a
                  href="#programs"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm sm:text-base font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 rounded-lg backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]"
                >
                  <span>Explore Programs</span>
                  <ChevronDown className="w-4 h-4 text-slate-300" aria-hidden="true" />
                </motion.a>
              </motion.div>

              {/* Balanced 3-column inline proof strip across all viewports */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.72, ease: EASE_OUT_EXPO }}
                className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-lg"
              >
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <div className="font-mono tabular-nums text-base sm:text-xl font-semibold text-white truncate">
                      {metric.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-400 leading-snug">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Scroll-Synced Live Exercise Phase Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.68, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 xl:col-span-4 w-full"
            >
              <div className="rounded-xl bg-[#0f172a]/78 backdrop-blur-md border border-white/15 p-4 sm:p-5 shadow-2xl">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <span className="block text-[11px] font-medium text-slate-400">
                      Scroll-Driven Form Breakdown
                    </span>
                    <span className="font-display text-lg font-bold text-white tracking-tight">
                      Barbell Back Squat
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono tabular-nums text-xl font-semibold text-[#22c55e]">
                      {depthPercent}%
                    </span>
                    <span className="block text-[10px] text-slate-400">Depth</span>
                  </div>
                </div>

                {/* Animated active phase copy */}
                <div className="relative min-h-[68px] pt-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <span className="font-mono text-xs text-[#22c55e]">
                          {activeStage.index}.
                        </span>
                        <span>{activeStage.phaseTitle}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                        {activeStage.cue}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Scroll progress track */}
                <div className="mt-3 h-[3px] w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
                    className="h-full w-full bg-[#22c55e]"
                  />
                </div>

                {/* Interactive 3-Stage Scrubbing Buttons */}
                <div
                  role="tablist"
                  aria-label="Barbell squat stages"
                  className="mt-3.5 grid grid-cols-3 gap-2"
                >
                  {EXERCISE_STAGES.map((stage, idx) => {
                    const isActive = idx === activeStageIdx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => jumpToStage(stage.targetProgress)}
                        className={`relative overflow-hidden rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e] ${
                          isActive
                            ? 'border-[#22c55e] bg-[#22c55e]/15'
                            : 'border-white/10 bg-[#0b1120]/80 hover:border-white/30'
                        }`}
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <ImageWithFallback
                            src={stage.image}
                            alt={stage.shortLabel}
                            className={`w-full h-full ${stage.objectClass}`}
                            fallbackLabel={stage.shortLabel}
                          />
                        </div>
                        <div className="px-2 py-1 flex items-center justify-between gap-1 text-[11px] font-medium">
                          <span className={isActive ? 'text-white' : 'text-slate-400'}>
                            {stage.shortLabel}
                          </span>
                          <span className="font-mono text-[10px] text-[#22c55e]">
                            {stage.index}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-3 text-[11px]">
                  <span className="text-slate-400">
                    Scroll down to animate exercise
                  </span>
                  <a
                    href="#timer"
                    className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#22c55e] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Timer className="w-3.5 h-3.5 text-[#22c55e]" aria-hidden="true" />
                    <span>Tabata Timer</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Subtle bottom scroll cue */}
        <motion.a
          href="#programs"
          aria-label="Scroll to training programs"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.85, ease: EASE_OUT_EXPO }}
          className="hidden sm:inline-flex items-center gap-2 absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-xs font-medium text-slate-300 hover:text-white transition-colors"
        >
          <span
            className="relative h-4 w-[2px] overflow-hidden rounded-full bg-white/20"
            aria-hidden="true"
          >
            <motion.span
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-2 rounded-full bg-[#22c55e]"
            />
          </span>
          <span>Scroll to drive movement</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#22c55e]" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
