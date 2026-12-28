import aboutSculptureImg from '../assets/about-sculpture.jpg';
import BrandMark from '../components/BrandMark';
import CinematicFrame from '../components/CinematicFrame';
import CtaSection from '../components/CtaSection';
import EditorialImage from '../components/EditorialImage';
import Reveal, { HairlineRule } from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SeoHead from '../components/SeoHead';
import { ABOUT_CONTENT } from '../data/about';

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us"
        path="/about"
        description="Learn about Sanazora Labs: our mission, vision, values, and approach to building modern software, AI automation, and digital experiences."
      />

      {/* Poster hero */}
      <section className="pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28">
        <div className="container-shell">
          <div className="grid items-end gap-10 sm:gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <SectionHeading
                as="h1"
                index="01"
                eyebrow="About Sanazora Labs"
                title={ABOUT_CONTENT.heading}
                description={ABOUT_CONTENT.intro}
              />
            </div>
            <Reveal delay={0.12} className="min-w-0 lg:col-span-4 lg:flex lg:justify-end">
              <div className="hairline-frame flex items-center justify-center bg-navy-deep p-7 sm:p-10">
                <BrandMark variant="stacked" className="w-full max-w-[230px]" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Who We Are + sharp architectural sculpture frame */}
      <section className="bg-navy-deep py-16 sm:py-24 lg:py-32">
        <div className="container-shell">
          <HairlineRule className="mb-10 sm:mb-16" />
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-6">
              <CinematicFrame aspectClass="aspect-[4/3]" parallaxOffset={18}>
                <EditorialImage
                  src={aboutSculptureImg}
                  alt="Minimal interlocking frosted glass and anodized navy prisms representing precision engineering at Sanazora Labs"
                  className="h-full w-full object-cover"
                />
              </CinematicFrame>
              <p className="mono-meta mt-3">Sanazora Labs · Form &amp; Engineering</p>
            </div>

            <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="mono-meta text-lavender/80">02</span>
                <span className="mono-label">Who We Are</span>
              </div>
              <h2 className="mt-5 break-words text-[1.65rem] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl sm:leading-[1.1]">
                Modern software shaped by clarity and intent.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-cloud/72 sm:mt-6 sm:text-lg">
                {ABOUT_CONTENT.whoWeAre}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision hairline ledger split */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-shell">
          <div className="grid border-t border-rule md:grid-cols-2">
            <Reveal className="min-w-0 border-b border-rule py-10 md:border-b-0 md:border-r md:py-12 md:pr-12 lg:py-16">
              <span className="mono-label">Our Mission</span>
              <p className="mt-5 font-heading text-[1.375rem] font-semibold leading-[1.3] tracking-[-0.02em] text-white sm:mt-6 sm:text-3xl">
                &ldquo;{ABOUT_CONTENT.mission}&rdquo;
              </p>
            </Reveal>

            <Reveal delay={0.08} className="min-w-0 border-b border-rule py-10 md:border-b-0 md:py-12 md:pl-12 lg:py-16">
              <span className="mono-label">Our Vision</span>
              <p className="mt-5 font-heading text-[1.375rem] font-semibold leading-[1.3] tracking-[-0.02em] text-white sm:mt-6 sm:text-3xl">
                &ldquo;{ABOUT_CONTENT.vision}&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Approach hairline index rows */}
      <section className="bg-navy-deep py-16 sm:py-24 lg:py-32">
        <div className="container-shell">
          <SectionHeading
            index="03"
            eyebrow="Our Approach"
            title="A calm, structured path from idea to launch."
          />

          <div className="mt-10 border-t border-rule sm:mt-16">
            {ABOUT_CONTENT.approach.map((phase, idx) => (
              <Reveal key={phase.step} delay={idx * 0.04}>
                <div className="grid gap-3 border-b border-rule py-6 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:py-8 lg:py-10">
                  <span className="mono-meta text-lavender sm:col-span-2">
                    {phase.step}
                  </span>
                  <h3 className="min-w-0 font-heading text-xl font-bold text-white sm:col-span-4 sm:text-2xl">
                    {phase.title}
                  </h3>
                  <p className="min-w-0 text-sm leading-relaxed text-cloud/65 sm:col-span-6 sm:text-base">
                    {phase.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values borderless editorial columns */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="container-shell">
          <SectionHeading
            index="04"
            eyebrow="Core Values"
            title="Principles behind every deliverable."
          />

          <div className="mt-10 grid gap-8 sm:mt-16 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
            {ABOUT_CONTENT.values.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 0.05} className="border-t border-rule pt-7">
                <span className="mono-meta text-lavender/80">0{idx + 1}</span>
                <h3 className="mt-4 font-heading text-xl font-bold text-white">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cloud/65">
                  {value.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
