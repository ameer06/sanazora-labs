import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { SERVICES } from '../data/services';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Interactive split service index for the Home page:
 * - Left: hairline-ruled index rows for all 5 services.
 * - Right (desktop): sticky sharp 0px 16:10 reference frame cross-fading smoothly
 *   as visitors hover, focus, or select a service.
 * - Mobile/tablet: active service photo reveals smoothly inline beneath its row.
 */
export default function ServiceSplitIndex() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  return (
    <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-14">
      {/* Hairline-ruled interactive rows */}
      <div className="min-w-0 border-t border-rule lg:col-span-6">
        {SERVICES.map((service, idx) => {
          const isActive = service.id === activeId;
          return (
            <div key={service.id} className="border-b border-rule">
              <div
                onMouseEnter={() => setActiveId(service.id)}
                onFocus={() => setActiveId(service.id)}
                className={`group flex flex-col py-5 transition-colors duration-300 sm:py-6 lg:py-7 ${
                  isActive ? 'bg-deep-blue/15' : 'hover:bg-deep-blue/10'
                }`}
              >
                <div className="flex items-start justify-between gap-3 px-1.5 sm:gap-4 sm:px-3">
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-expanded={isActive}
                    className="flex min-h-[44px] min-w-0 flex-1 items-baseline gap-3 text-left sm:gap-5"
                  >
                    <span
                      className={`mono-meta shrink-0 transition-colors duration-200 ${
                        isActive ? 'text-lavender' : 'text-cloud/45'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`break-words font-heading text-lg font-bold tracking-[-0.02em] transition-colors duration-200 sm:text-2xl ${
                          isActive
                            ? 'text-white'
                            : 'text-cloud/65 group-hover:text-white'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`mt-2 max-w-md text-sm leading-relaxed transition-colors duration-200 ${
                          isActive ? 'text-cloud/72' : 'text-cloud/45'
                        }`}
                      >
                        {service.tagline}
                      </p>
                    </div>
                  </button>

                  <Link
                    to={`/services#${service.id}`}
                    aria-label={`Explore ${service.title}`}
                    className={`mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-all duration-300 ease-cinematic ${
                      isActive
                        ? 'border-white bg-white text-navy'
                        : 'border-rule text-cloud/60 hover:border-white hover:text-white'
                    }`}
                  >
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 ease-cinematic group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Inline expandable reference photo for mobile/tablet */}
                <AnimatePresence initial={false}>
                  {isActive && service.image && (
                    <motion.div
                      key={`mobile-${service.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.36, ease: EASE }}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="px-1.5 pt-4 sm:px-3 sm:pt-5">
                        <div className="hairline-frame aspect-[16/10] w-full overflow-hidden bg-navy-deep">
                          <EditorialImage
                            src={service.image}
                            alt={service.imageAlt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop sticky sharp 16:10 reference visual */}
      <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
        <div className="skeleton-sheen hairline-frame relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeService.id}
              src={activeService.image}
              alt={activeService.imageAlt}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.015 }}
              transition={{ duration: 0.48, ease: EASE }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-transparent to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
            <div>
              <p className="mono-meta text-lavender">
                0{SERVICES.findIndex((s) => s.id === activeService.id) + 1} · {activeService.shortTitle}
              </p>
              <p className="mt-1 font-sans text-[11px] text-cloud/75">
                {activeService.deliverables.slice(0, 3).join(' · ')}
              </p>
            </div>
            <Link
              to={`/services#${activeService.id}`}
              className="link-rule shrink-0 !text-[11px]"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
