import { motion } from 'framer-motion';

const CINEMATIC_EASE = [0.22, 1, 0.36, 1];

/**
 * Restrained cinematic vertical reveal — no bouncy springs.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className = '',
  as = 'div',
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * Architectural hairline divider that draws smoothly across the viewport.
 */
export function HairlineRule({ className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, delay, ease: CINEMATIC_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px w-full bg-lavender/20 ${className}`}
      aria-hidden="true"
    />
  );
}
