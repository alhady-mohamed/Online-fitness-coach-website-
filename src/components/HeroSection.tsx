import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/coachingData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onBookSession: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Full-motion athletic hero section featuring scroll-linked parallax depth,
 * masked kinetic headline reveal, ambient studio lighting sweep,
 * tactile CTA interactions, and an animated scroll prompt.
 */
export function HeroSection({ onBookSession }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Smooth compositor-only parallax transforms driven by scroll progress
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden border-b border-white/10"
    >
      {/* Parallax athletic photography layer */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <ImageWithFallback
          src={HERO_IMAGE}
          alt="Strength athlete chalking hands before a heavy Olympic barbell lift"
          className="w-full h-full object-cover object-center"
          fallbackLabel="Vanguard Private Performance Studio"
        />
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/85 to-[#0f172a]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-t from-[#0f172a] via-transparent to-[#0f172a]/45"
      />

      {/* Subtle animated atmospheric rim sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: '-20%' }}
        animate={{ opacity: [0.15, 0.32, 0.15], x: ['-15%', '10%', '-15%'] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 z-0 h-[420px] w-[520px] rounded-full bg-[#22c55e]/12 blur-[120px] will-change-transform"
      />

      {/* Foreground editorial content container */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28 will-change-transform"
      >
        <div className="max-w-3xl">
          {/* Staggered credential kicker */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tracking-wide text-[#22c55e] mb-5"
          >
            <span>NSCA Certified Strength Coaching</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-slate-300">Los Angeles Studio &amp; Global Online</span>
          </motion.div>

          {/* Kinetic masked line-by-line headline reveal */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.98] text-balance">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
                className="block"
              >
                Transform Your Body,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.22, ease: EASE_OUT_EXPO }}
                className="block text-[#22c55e]"
              >
                Elevate Your Mind
              </motion.span>
            </span>
          </h1>

          {/* Animated accent divider line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.34, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: '0% 50%' }}
            className="mt-6 h-[2px] w-20 bg-[#22c55e]"
          />

          {/* Concrete value proposition */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38, ease: EASE_OUT_EXPO }}
            className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
          >
            Periodized strength programming, calibrated nutrition targets, and weekly coach form
            audits built for busy professionals ready for measurable, lasting change.
          </motion.p>

          {/* Dual CTA buttons with tactile spring physics */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.48, ease: EASE_OUT_EXPO }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              onClick={onBookSession}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="group relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg shadow-[0_0_26px_rgba(34,197,94,0.4)] hover:shadow-[0_0_38px_rgba(34,197,94,0.65)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="relative z-10">Start Your Transformation</span>
              <ArrowRight
                className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <motion.a
              href="#programs"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 rounded-lg backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]"
            >
              <span>Explore Programs</span>
              <ChevronDown className="w-4 h-4 text-slate-300" aria-hidden="true" />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom scroll indicator */}
      <motion.a
        href="#programs"
        aria-label="Scroll to training programs"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.65, ease: EASE_OUT_EXPO }}
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-xs font-medium text-slate-400 hover:text-white transition-colors"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#22c55e]" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
