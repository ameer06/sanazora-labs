import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Whisper-thin 1px progress sweep at the top edge of the viewport
 * whenever the user navigates between routes.
 */
export default function RouteProgressBar() {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);
  const [activeKey, setActiveKey] = useState(0);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }

    const nextKey = Date.now();
    setActiveKey(nextKey);
    const timer = window.setTimeout(() => {
      setActiveKey((current) => (current === nextKey ? 0 : current));
    }, 520);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-px overflow-hidden"
    >
      <AnimatePresence>
        {activeKey !== 0 && (
          <motion.div
            key={activeKey}
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              scaleX: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.2 },
            }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-full w-full bg-lavender"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
