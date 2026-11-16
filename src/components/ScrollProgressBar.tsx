import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Fixed 3px neon-green scroll progress indicator pinned to the top edge
 * of the viewport. Animates strictly via compositor `scaleX`.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-white/5"
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[#22c55e] via-[#4ade80] to-[#22c55e] shadow-[0_0_12px_rgba(34,197,94,0.85)]"
      />
    </div>
  );
}
