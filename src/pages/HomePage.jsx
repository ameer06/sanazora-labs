import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import BrandMark from '../components/BrandMark';
import CtaSection from '../components/CtaSection';
import ProjectDrawer from '../components/ProjectDrawer';
import ProjectShowcaseRow from '../components/ProjectShowcaseRow';
import Reveal, { HairlineRule } from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SeoHead from '../components/SeoHead';
import ServiceSplitIndex from '../components/ServiceSplitIndex';
import StarterPlanBand from '../components/StarterPlanBand';
import { WHY_CHOOSE_ITEMS } from '../data/about';
import { PROJECTS } from '../data/projects';
import { STARTER_PLAN } from '../data/services';

const EASE = [0.22, 1, 0.36, 1];

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const emblemY = useTransform(heroScroll, [0, 1], [0, 90]);
  const emblemScale = useTransform(heroScroll, [0, 1], [1, 1.06]);

  return (
    <>
      <SeoHead
        path="/"
        fullTitle="Websites Starting at Just ₹499 | Sanazora Labs"
        description="Get your professional website starting at just ₹499! Affordable, modern, responsive website solutions for businesses, startups, and individuals. Get started with Sanazora Labs."
      />

      {/* FULL-VIEWPORT EDITORIAL POSTER HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pb-16"
      >
        {/* Quiet oversized cropped Sanazora emblem watermark with gentle scroll parallax */}
        <motion.div
          style={{ y: emblemY, scale: emblemScale }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.14 }}
          transition={{ duration: 1.4, ease: EASE }}
          aria-hidden="true"
          className="pointer-events-none absolute right-[-12%] top-[6%] w-[78vw] max-w-[780px] select-none will-change-transform sm:right-[-8%] sm:w-[58vw] lg:right-[-4%] lg:top-[8%] lg:w-[46vw]"
        >
          <BrandMark variant="emblem" className="h-auto w-full opacity-90" />
        </motion.div>

        {/* Bottom-left darkening scrim so massive white type dominates */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/20"
        />

        <div className="container-shell relative z-10 min-w-0">
          {/* Top hook metadata bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 sm:mb-7 lg:mb-9"
          >
            <span className="mono-label">Sanazora Labs</span>
            <span className="mono-meta">Beyond Technology</span>
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
              · ₹499 for one month
            </span>
          </motion.div>

          {/* Primary hook headline above the fold */}
          <div className="overflow-hidden pb-[0.12em]">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              className="max-w-5xl break-words text-[clamp(2.35rem,8.8vw,6.4rem)] font-bold leading-[1.01] tracking-[-0.035em] text-white sm:leading-[0.98]"
            >
              Websites Starting at Just{' '}
              <span className="text-lavender">₹499.</span>
            </motion.h1>
          </div>

          {/* Crisp horizontal hairline rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, delay: 0.25, ease: EASE }}
            style={{ transformOrigin: 'left center' }}
            className="mt-7 h-px w-full bg-lavender/25 sm:mt-10 lg:mt-12"
            aria-hidden="true"
          />

          {/* Bottom-aligned supporting copy + clear CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12 lg:items-end"
          >
            <p className="max-w-xl text-base leading-relaxed text-cloud/80 sm:text-lg lg:col-span-6">
              Affordable, modern, responsive websites for businesses, startups,
              and individuals. Transform your ideas into powerful digital
              experiences with Sanazora Labs.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5 lg:col-span-6 lg:justify-end">
              <Link
                to={`/contact?service=${encodeURIComponent(STARTER_PLAN.serviceOption)}&budget=${encodeURIComponent(STARTER_PLAN.budgetOption)}`}
                className="btn-sharp-primary w-full sm:w-auto"
              >
                Get Your Website Today
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <a href="#starter-plan" className="btn-sharp-secondary w-full sm:w-auto">
                Explore Plans
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* A. COMPANY INTRODUCTION */}
      <section className="bg-navy-deep py-16 sm:py-24 lg:py-36">
        <div className="container-shell">
          <HairlineRule className="mb-10 sm:mb-14 lg:mb-20" />
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="mono-meta text-lavender/80">01</span>
                <span className="mono-label">Statement</span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="min-w-0 lg:col-span-9">
              <blockquote className="font-heading text-[1.375rem] font-medium leading-[1.35] tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.35rem]">
                &ldquo;At Sanazora Labs, we believe technology should do more
                than solve problems. It should create possibilities. We build
                digital solutions that help businesses grow, innovate and move
                forward.&rdquo;
              </blockquote>
              <div className="mt-8 sm:mt-10">
                <Link to="/about" className="link-rule">
                  About Sanazora Labs
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* B. SERVICES SPLIT INDEX (ALL 5 WITH HOVER REFERENCE PHOTOS) */}
      <section className="py-16 sm:py-24 lg:py-36">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              index="02"
              eyebrow="Services"
              title="Disciplined capabilities built for modern businesses."
              description="Hover or select a discipline to preview its visual direction."
            />
            <Reveal delay={0.08}>
              <Link to="/services" className="link-rule">
                Explore all details
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <ServiceSplitIndex />
        </div>
      </section>

      {/* B2. FEATURED ₹499 / MONTH STARTER PLAN */}
      <StarterPlanBand />

      {/* C. WHY CHOOSE SANAZORA LABS */}
      <section className="py-16 sm:py-24 lg:py-36">
        <div className="container-shell">
          <div className="grid gap-10 sm:gap-14 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-5">
              <SectionHeading
                index="03"
                eyebrow="Why Sanazora"
                title="Built for clarity, craft, and endurance."
                description="Focused engineering principles that keep your product dependable long after launch."
              />
            </div>

            <div className="min-w-0 border-t border-rule lg:col-span-7">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <div className="grid gap-2.5 border-b border-rule py-6 sm:grid-cols-12 sm:items-baseline sm:gap-3 sm:py-7">
                    <span className="mono-meta text-lavender/80 sm:col-span-2">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 sm:col-span-10">
                      <h3 className="font-heading text-lg font-semibold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-cloud/62">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. FEATURED PROJECTS */}
      <section className="bg-navy-deep py-16 sm:py-24 lg:py-36">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              index="04"
              eyebrow="Selected Work"
              title="Client projects and interactive concepts."
              description="Featured freelance client work alongside live demonstration blueprints illustrating our design and engineering standards."
            />
            <Reveal delay={0.08}>
              <Link to="/portfolio" className="link-rule">
                Full portfolio
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-8 sm:mt-12 lg:mt-16">
            {PROJECTS.map((project, idx) => (
              <ProjectShowcaseRow
                key={project.id}
                project={project}
                idx={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* E. CTA BAND */}
      <CtaSection />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
