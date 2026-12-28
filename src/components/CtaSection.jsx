import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal, { HairlineRule } from './Reveal';

export default function CtaSection({
  index = '→',
  eyebrow = 'Next Step',
  heading = "Have an idea? Let's build something extraordinary.",
  description = 'Share your concept or goals. We respond with clarity and practical next steps.',
  primaryLabel = 'Start a Project',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Services',
  secondaryTo = '/services',
}) {
  return (
    <section className="py-16 sm:py-24 lg:py-36">
      <div className="container-shell">
        <HairlineRule />
        <div className="grid gap-10 pt-12 sm:pt-16 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-20">
          <Reveal className="min-w-0 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="mono-meta text-lavender/80">{index}</span>
              <span className="mono-label">{eyebrow}</span>
            </div>
            <h2 className="mt-5 break-words text-[1.95rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:mt-6 sm:text-5xl sm:leading-[1.04] lg:text-[4rem]">
              {heading}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cloud/65 sm:mt-6 sm:text-lg">
              {description}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex min-w-0 flex-col gap-3.5 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <Link to={primaryTo} className="btn-sharp-primary w-full sm:w-auto lg:min-w-[240px]">
              {primaryLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to={secondaryTo} className="btn-sharp-secondary w-full sm:w-auto lg:min-w-[240px]">
              {secondaryLabel}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
