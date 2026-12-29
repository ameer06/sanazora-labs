import { ArrowUpRight } from 'lucide-react';
import CinematicFrame from './CinematicFrame';
import ProjectPreview from './previews/ProjectPreview';
import Reveal, { HairlineRule } from './Reveal';

/**
 * Alternating project showcase row.
 */
export default function ProjectShowcaseRow({ project, idx = 0, onSelect }) {
  const reversed = idx % 2 === 1;

  return (
    <article className="py-10 sm:py-12 lg:py-16">
      <HairlineRule className="mb-8 sm:mb-12 lg:mb-16" />
      <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Interactive preview frame */}
        <div
          className={`min-w-0 lg:col-span-8 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <CinematicFrame
            parallax={false}
            autoAspect
            className="transition-colors duration-300 hover:border-rule-strong"
          >
            <ProjectPreview project={project} />
          </CinematicFrame>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <span className="mono-meta">
              {project.isDemo ? 'Interactive Concept · Not Client Work' : project.caseStudyScope}
            </span>
            {project.isDemo ? (
              <span className="mono-meta hidden text-lavender/70 sm:inline">
                Try controls above
              </span>
            ) : (
              <span className="mono-meta text-lavender">
                {project.status || 'Live'}
              </span>
            )}
          </div>
        </div>

        {/* Editorial metadata column */}
        <Reveal
          delay={0.08}
          className={`flex min-w-0 flex-col items-start lg:col-span-4 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="mono-meta text-lavender">{project.index}</span>
            <span className="mono-label">{project.category}</span>
          </div>

          <h3 className="mt-4 break-words text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:mt-5 sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-cloud/68 sm:text-base">
            {project.shortDescription}
          </p>

          {/* Technology tags */}
          <p className="mt-6 w-full break-words border-t border-rule pt-4 font-sans text-[11px] leading-relaxed text-cloud/55">
            {project.technologies.join(' · ')}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="link-rule min-h-[44px] sm:min-h-0"
            >
              View Project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule min-h-[44px] text-lavender sm:min-h-0"
              >
                Visit Live Site
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
