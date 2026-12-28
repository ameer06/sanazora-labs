import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { NAV_LINKS } from '../data/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleButtonRef = useRef(null);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleResize = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', handleResize);
    return () => mq.removeEventListener('change', handleResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-300 ${
          mobileOpen
            ? 'border-b border-rule bg-navy-deep'
            : scrolled
              ? 'border-b border-rule bg-navy/95 backdrop-blur-md'
              : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="container-shell flex h-[76px] items-center justify-between gap-4 sm:gap-8">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="min-w-0 shrink-0 transition-opacity hover:opacity-85"
            aria-label="Sanazora Labs Home"
          >
            <BrandMark variant="inline" emblemClassName="h-8 w-8 sm:h-9 sm:w-9" />
          </Link>

          {/* Desktop navigation: clean Inter title-case links with underline indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 font-sans text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-cloud/65 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-lavender"
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link to="/contact" className="btn-sharp-primary !px-5 !py-2.5 !text-[12.5px]">
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile menu trigger (>= 44px touch target) */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-none border border-rule text-white transition-colors hover:border-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Whisper-thin 1px scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-lavender/75"
        />
      </header>

      {/* Full-viewport mobile editorial drawer (rendered outside header to avoid backdrop-filter containing block) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[55] flex flex-col overflow-y-auto overscroll-contain bg-navy-deep pt-[76px] supports-[height:100dvh]:h-[100dvh] lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="container-shell flex flex-1 flex-col justify-between pt-6 pb-[max(2rem,env(safe-area-inset-bottom))] sm:pt-10"
            >
              <div className="border-t border-rule">
                {NAV_LINKS.map((item, idx) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[60px] items-center justify-between gap-4 border-b border-rule py-4 transition-colors sm:py-5 ${
                        isActive ? 'text-lavender' : 'text-white hover:text-lavender'
                      }`
                    }
                  >
                    <div className="flex min-w-0 items-baseline gap-4 sm:gap-5">
                      <span className="mono-meta shrink-0">0{idx + 1}</span>
                      <span className="font-heading text-2xl font-bold tracking-[-0.02em]">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-lavender/70" aria-hidden="true" />
                  </NavLink>
                ))}
              </div>

              <div className="pt-8">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-sharp-primary min-h-[48px] w-full justify-center"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
