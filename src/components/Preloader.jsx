import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandMark from './BrandMark';
import emblemImg from '../assets/sanazora-emblem.png';
import wordmarkImg from '../assets/sanazora-wordmark.png';

const TOTAL_HOLD_MS = 1880;
const EASE = [0.22, 1, 0.36, 1];

// Clean regular hexagon vertices inside a 300x300 viewBox
const HEX_OUTER = '150,14 268,82 268,218 150,286 32,218 32,82';
const HEX_MID = '150,42 243,96 243,204 150,258 57,204 57,96';
const HEX_INNER = '150,70 219,110 219,190 150,230 81,190 81,110';

function shouldShowPreloader() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  return true;
}

/**
 * 3D Emblem Forge Preloader (plays on every full page refresh).
 * Zero counters, zero bars, zero status clutter. Three depth-layered
 * SVG hexagon planes draw and align in CSS 3D space around the official
 * Sanazora Labs emblem, capped by a metallic sheen and tiny wordmark,
 * then zoom smoothly forward into the Hero.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(() => shouldShowPreloader());

  useEffect(() => {
    if (!visible) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, TOTAL_HOLD_MS);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.62, ease: EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#060A13] px-5"
        >
          {/* Quiet deep-navy center illumination */}
          <motion.div
            initial={{ opacity: 0.25, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(32,43,70,0.46)_0%,rgba(11,17,29,0.85)_44%,rgba(6,10,19,1)_100%)]"
          />

          {/* True CSS 3D perspective stage */}
          <motion.div
            initial={{ scale: 1 }}
            exit={{
              scale: 1.55,
              opacity: 0,
              filter: 'blur(5px)',
              transition: { duration: 0.64, ease: EASE },
            }}
            className="relative flex h-[260px] w-[260px] items-center justify-center will-change-transform sm:h-[330px] sm:w-[330px]"
            style={{
              perspective: '1000px',
              perspectiveOrigin: '50% 50%',
            }}
          >
            <div
              className="relative flex h-full w-full items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Intersecting hexagonal construction axes (0°, 60°, 120°) */}
              {[0, 60, 120].map((angle, i) => (
                <motion.div
                  key={angle}
                  initial={{ scaleX: 0, opacity: 0, z: -170, rotate: angle }}
                  animate={{ scaleX: 1, opacity: [0, 0.34, 0.14], z: -170, rotate: angle }}
                  transition={{
                    scaleX: { duration: 0.72, delay: 0.08 + i * 0.07, ease: EASE },
                    opacity: { duration: 1.25, delay: 0.08 + i * 0.07, times: [0, 0.5, 1] },
                  }}
                  className="pointer-events-none absolute h-px w-[118%] bg-gradient-to-r from-transparent via-lavender/60 to-transparent"
                />
              ))}

              {/* Deepest Outer Hexagon Plane */}
              <motion.svg
                viewBox="0 0 300 300"
                initial={{
                  opacity: 0,
                  rotateZ: -45,
                  rotateX: 48,
                  rotateY: -22,
                  scale: 0.84,
                  z: -150,
                }}
                animate={{
                  opacity: 0.62,
                  rotateZ: 0,
                  rotateX: 0,
                  rotateY: 0,
                  scale: 1,
                  z: -150,
                }}
                exit={{ scale: 1.7, opacity: 0, z: 120, transition: { duration: 0.55, ease: EASE } }}
                transition={{ duration: 1.32, ease: EASE }}
                className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
              >
                <motion.polygon
                  points={HEX_OUTER}
                  fill="none"
                  stroke="rgba(165, 180, 252, 0.42)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.92, ease: EASE }}
                />
              </motion.svg>

              {/* Middle Hexagon Plane */}
              <motion.svg
                viewBox="0 0 300 300"
                initial={{
                  opacity: 0,
                  rotateZ: 52,
                  rotateX: -38,
                  rotateY: 28,
                  scale: 0.86,
                  z: -65,
                }}
                animate={{
                  opacity: 0.82,
                  rotateZ: 0,
                  rotateX: 0,
                  rotateY: 0,
                  scale: 1,
                  z: -65,
                }}
                exit={{ scale: 1.48, opacity: 0, z: 140, transition: { duration: 0.55, ease: EASE } }}
                transition={{ duration: 1.24, delay: 0.08, ease: EASE }}
                className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
              >
                <motion.polygon
                  points={HEX_MID}
                  fill="rgba(16, 24, 39, 0.25)"
                  stroke="rgba(255, 255, 255, 0.26)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.88, delay: 0.1, ease: EASE }}
                />
              </motion.svg>

              {/* Inner Precision Hexagon Ring */}
              <motion.svg
                viewBox="0 0 300 300"
                initial={{
                  opacity: 0,
                  rotateZ: -36,
                  rotateX: 28,
                  rotateY: 24,
                  scale: 0.9,
                  z: 30,
                }}
                animate={{
                  opacity: 0.92,
                  rotateZ: 0,
                  rotateX: 0,
                  rotateY: 0,
                  scale: 1,
                  z: 30,
                }}
                exit={{ scale: 1.28, opacity: 0, z: 160, transition: { duration: 0.52, ease: EASE } }}
                transition={{ duration: 1.15, delay: 0.16, ease: EASE }}
                className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
              >
                <motion.polygon
                  points={HEX_INNER}
                  fill="none"
                  stroke="rgba(165, 180, 252, 0.68)"
                  strokeWidth="1.25"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.82, delay: 0.18, ease: EASE }}
                />
              </motion.svg>

              {/* Subtle perimeter lock pulse right as all rings align */}
              <motion.svg
                viewBox="0 0 300 300"
                initial={{ opacity: 0, scale: 0.78, z: 10 }}
                animate={{ opacity: [0, 0.48, 0], scale: [0.78, 1.18, 1.28], z: 10 }}
                transition={{ duration: 0.68, delay: 1.16, ease: EASE }}
                className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
              >
                <polygon
                  points={HEX_OUTER}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.45)"
                  strokeWidth="0.75"
                />
              </motion.svg>

              {/* Official Sanazora Labs Emblem unfolding in true 3D */}
              <motion.div
                initial={{
                  opacity: 0,
                  rotateY: -78,
                  rotateX: 22,
                  scale: 0.72,
                  z: -90,
                }}
                animate={{
                  opacity: 1,
                  rotateY: 0,
                  rotateX: 0,
                  scale: 1,
                  z: 48,
                }}
                transition={{ duration: 0.96, delay: 0.36, ease: EASE }}
                className="relative w-20 will-change-transform sm:w-24"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <BrandMark variant="emblem" className="relative z-10 h-auto w-full" />

                {/* Specular glint strictly masked to the exact emblem silhouette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                  style={{
                    WebkitMaskImage: `url(${emblemImg})`,
                    maskImage: `url(${emblemImg})`,
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                  }}
                >
                  <motion.div
                    initial={{ x: '-140%', opacity: 0 }}
                    animate={{ x: '155%', opacity: [0, 0.92, 0] }}
                    transition={{
                      duration: 0.72,
                      delay: 1.18,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    className="preloader-emblem-sheen h-full w-full"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Official Sanazora Labs wordmark anchored cleanly beneath the 3D stage */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.35, ease: EASE } }}
            transition={{ duration: 0.65, delay: 1.12, ease: EASE }}
            className="pointer-events-none relative z-10 mt-7 flex w-full justify-center sm:mt-8"
          >
            <img
              src={wordmarkImg}
              alt=""
              draggable="false"
              className="h-auto w-36 select-none object-contain sm:w-44"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
