import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import ProjectPreview from './previews/ProjectPreview';

/**
 * Sharp-edged full-height architectural slide-over inspection sheet.
 */
export default function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex justify-end bg-navy-deep/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-4xl flex-col overflow-x-clip overflow-y-auto overscroll-contain border-l border-rule bg-navy"
          >
            {/* Sticky header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-rule bg-navy/95 px-5 py-3.5 backdrop-blur-md sm:px-10 sm:py-4">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span className="mono-meta shrink-0 text-lavender">{project.index}</span>
                <span className="h-3 w-px shrink-0 bg-lavender/25" aria-hidden="true" />
                <span className="mono-label truncate">{project.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project detail sheet"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 border border-rule px-3 font-sans text-[10px] uppercase tracking-[0.14em] text-cloud/80 transition-colors hover:border-white hover:text-white"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 p-5 pb-[max(2rem,env(safe-area-inset-bottom))] sm:p-10">
              <h2
                id="project-drawer-title"
                className="break-words text-[1.625rem] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl sm:leading-[1.08]"
              >
                {project.title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cloud/72 sm:text-base">
                {project.overview}
              </p>

              {/* Larger live interactive preview: flexible height on mobile, 16:10 with 440px floor on tablet/desktop */}
              <div className="hairline-frame mt-6 flex aspect-auto min-h-[280px] w-full flex-col overflow-x-clip bg-navy-deep sm:mt-8 sm:aspect-[16/10] sm:min-h-[440px]">
                <ProjectPreview project={project} expanded />
              </div>

              {project.isDemo && (
                <p className="mt-3 font-sans text-[10px] uppercase leading-relaxed tracking-[0.14em] text-cloud/45">
                  Note: Clearly labelled demonstration concept showcasing interface and engineering direction. Not commissioned client work.
                </p>
              )}

              {/* Crisp technical spec ledger table */}
              <dl className="mt-8 border-t border-rule sm:mt-10">
                <div className="grid gap-1.5 border-b border-rule py-4 sm:grid-cols-12 sm:gap-2">
                  <dt className="mono-meta sm:col-span-4">Scope</dt>
                  <dd className="min-w-0 text-sm text-white sm:col-span-8">
                    {project.caseStudyScope}
                  </dd>
                </div>
                <div className="grid gap-1.5 border-b border-rule py-4 sm:grid-cols-12 sm:gap-2">
                  <dt className="mono-meta sm:col-span-4">Status</dt>
                  <dd className="min-w-0 text-sm text-white sm:col-span-8">
                    {project.status || (project.isDemo ? 'Demonstration Concept' : 'Delivered')}
                  </dd>
                </div>
                <div className="grid gap-1.5 border-b border-rule py-4 sm:grid-cols-12 sm:gap-2">
                  <dt className="mono-meta sm:col-span-4">Stack</dt>
                  <dd className="min-w-0 break-words font-sans text-xs leading-relaxed text-lavender sm:col-span-8">
                    {project.technologies.join(' · ')}
                  </dd>
                </div>
                <div className="grid gap-2.5 border-b border-rule py-5 sm:grid-cols-12 sm:gap-3">
                  <dt className="mono-meta sm:col-span-4">Deliverables</dt>
                  <dd className="min-w-0 sm:col-span-8">
                    <ul className="space-y-2 text-sm text-cloud/78">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-lavender/70" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  to={`/contact?service=${encodeURIComponent(project.category)}`}
                  onClick={onClose}
                  className="btn-sharp-primary w-full sm:w-auto"
                >
                  Build Something Similar
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sharp-secondary w-full sm:w-auto"
                  >
                    Visit Live Project
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
