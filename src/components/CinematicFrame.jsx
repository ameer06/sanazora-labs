import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Reusable razor-sharp (0px) cinematic frame with:
 * - Smooth clip-path curtain reveal on scroll entry
 * - Subtle continuous vertical parallax on the inner media element
 * Automatically respects `<MotionConfig reducedMotion="user">`.
 */
export default function CinematicFrame({
  children,
  aspectClass = 'aspect-[16/10]',
  autoAspect = false,
  className = '',
  parallax = true,
  parallaxOffset = 22,
  delay = 0,
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Use percentage-based shift inside a 120% tall inner layer so parallax
  // never exposes empty gaps on narrow mobile viewports (e.g. 320px).
  const maxPct = Math.min(6, Math.max(0, parallaxOffset * 0.25));
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    parallax ? [`-${maxPct}%`, `${maxPct}%`] : ['0%', '0%'],
  );

  const isAuto = autoAspect || aspectClass === 'auto';
  const resolvedAspect = isAuto
    ? 'aspect-auto min-h-[280px] sm:aspect-[16/10] sm:min-h-[440px]'
    : aspectClass;

  return (
    <motion.div
      ref={containerRef}
      initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.25 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: isAuto ? 0.06 : 0.12 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
      className={`hairline-frame relative bg-navy-deep ${
        isAuto ? 'flex flex-col overflow-x-clip' : 'overflow-hidden'
      } ${resolvedAspect} ${className}`}
    >
      {parallax ? (
        <motion.div
          style={{ y }}
          className="absolute inset-x-0 -top-[10%] h-[120%] w-full will-change-transform"
        >
          {children}
        </motion.div>
      ) : isAuto ? (
        <div className="flex min-h-0 w-full flex-1 flex-col">{children}</div>
      ) : (
        <div className="h-full w-full">{children}</div>
      )}
    </motion.div>
  );
}
