import { useState } from 'react';
import { motion } from 'framer-motion';
import CtaSection from '../components/CtaSection';
import ProjectDrawer from '../components/ProjectDrawer';
import ProjectShowcaseRow from '../components/ProjectShowcaseRow';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SeoHead from '../components/SeoHead';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      <SeoHead
        title="Portfolio"
        path="/portfolio"
        description="Explore Sanazora Labs interactive demonstration concepts across business websites, AI-powered applications, and business management platforms."
      />

      <section className="pt-28 pb-8 sm:pt-36 sm:pb-10 lg:pt-44 lg:pb-14">
        <div className="container-shell">
          <SectionHeading
            as="h1"
            index="01"
            eyebrow="Portfolio"
            title="Live concepts built with real architecture."
            description="Every entry below runs directly in your browser as an interactive HTML/CSS demonstration, clearly labelled as concept work rather than fictional client projects."
          />

          {/* Crisp underline category filter bar (horizontal scroll on mobile, no wrapped underline glitch) */}
          <Reveal delay={0.1} className="mt-10 sm:mt-14">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-nowrap gap-x-6 overflow-x-auto border-b border-rule [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-x-8 [&::-webkit-scrollbar]:hidden"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`relative min-h-[44px] shrink-0 whitespace-nowrap pt-2 pb-3.5 font-sans text-[13.5px] font-medium transition-colors ${
                      active ? 'text-white' : 'text-cloud/55 hover:text-white'
                    }`}
                  >
                    {category}
                    {active && (
                      <motion.span
                        layoutId="portfolio-filter-underline"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-lavender"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stacked cinematic interactive showcases */}
      <section className="pb-8 sm:pb-12 lg:pb-20">
        <div className="container-shell">
          {filteredProjects.map((project, idx) => (
            <ProjectShowcaseRow
              key={project.id}
              project={project}
              idx={idx}
              onSelect={setSelectedProject}
            />
          ))}

          {filteredProjects.length === 0 && (
            <div className="border-t border-rule py-16 text-center">
              <p className="mono-meta">No entries match this category yet.</p>
            </div>
          )}
        </div>
      </section>

      <CtaSection
        heading="Ready to build your real product next?"
        description="Share your goals and let's shape a focused, production-ready experience."
        primaryLabel="Start a Project"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
