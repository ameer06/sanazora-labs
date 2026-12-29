import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import CinematicFrame from '../components/CinematicFrame';
import CtaSection from '../components/CtaSection';
import EditorialImage from '../components/EditorialImage';
import Reveal, { HairlineRule } from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SeoHead from '../components/SeoHead';
import StarterPlanBand from '../components/StarterPlanBand';
import { SERVICES } from '../data/services';

export default function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Services"
        path="/services"
        description="Explore Sanazora Labs services: web development, custom software development, AI and automation, UI/UX and creative design, and digital growth."
      />

      {/* Poster hero + inline mono jump index */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-44 lg:pb-24">
        <div className="container-shell">
          <SectionHeading
            as="h1"
            index="01"
            eyebrow="Services"
            title="Focused capabilities. Engineered to endure."
            description="Web development, custom software, intelligent automation, visual design, and digital growth, structured around real business outcomes."
          />

          <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-x-5 gap-y-1 border-y border-rule py-3.5 sm:mt-14 sm:gap-x-8 sm:gap-y-3 sm:py-5">
            {SERVICES.map((service, idx) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex min-h-[38px] items-center whitespace-nowrap font-sans text-[13px] font-medium text-cloud/70 transition-colors hover:text-lavender sm:min-h-0"
              >
                <span className="mr-2 text-[11px] tabular-nums text-lavender/70">0{idx + 1}</span>
                {service.shortTitle}
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Featured ₹499 / month starter offer */}
      <StarterPlanBand compact />

      {/* Alternating 16:10 visual plates + hairline-ruled service details */}
      <section className="pb-8 sm:pb-12 lg:pb-20">
        <div className="container-shell">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 py-10 sm:py-14 lg:py-24"
              >
                <HairlineRule className="mb-10 sm:mb-12 lg:mb-16" />
                <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Large sharp 16:10 editorial visual plate with curtain reveal + parallax */}
                  <div
                    className={`min-w-0 lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <CinematicFrame aspectClass="aspect-[16/10]" parallaxOffset={22}>
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </CinematicFrame>
                    <p className="mono-meta mt-3">
                      0{idx + 1} · {service.shortTitle}
                    </p>
                  </div>

                  {/* Details & deliverables ledger */}
                  <Reveal
                    delay={0.08}
                    className={`min-w-0 lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="mono-meta text-lavender">0{idx + 1}</span>
                      <span className="mono-label">{service.shortTitle}</span>
                    </div>
                    <h2 className="mt-4 break-words text-[1.65rem] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl sm:leading-[1.08]">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base font-medium text-lavender/90">
                      {service.tagline}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-cloud/72 sm:text-base">
                      {service.detailedDescription}
                    </p>

                    <div className="mt-8 border-t border-rule">
                      <div className="grid gap-2.5 border-b border-rule py-4 sm:grid-cols-12 sm:gap-3">
                        <span className="mono-meta sm:col-span-4">Deliverables</span>
                        <ul className="grid min-w-0 gap-2 text-sm text-white sm:col-span-8 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 bg-lavender/70"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid gap-2.5 border-b border-rule py-4 sm:grid-cols-12 sm:gap-3">
                        <span className="mono-meta sm:col-span-4">Focus Areas</span>
                        <p className="min-w-0 break-words font-sans text-xs leading-relaxed text-lavender sm:col-span-8">
                          {service.technologies.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="btn-sharp-primary w-full sm:w-auto"
                      >
                        {service.ctaLabel}
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaSection
        heading="Not sure which service fits best?"
        description="Describe what you are building and we will recommend a clear, practical scope."
        primaryLabel="Start a Conversation"
        secondaryLabel="View Portfolio"
        secondaryTo="/portfolio"
      />
    </>
  );
}
