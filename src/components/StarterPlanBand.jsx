import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import Reveal, { HairlineRule } from './Reveal';
import { getWhatsAppHref } from '../config/site';
import { STARTER_PLAN } from '../data/services';

/**
 * Clean architectural pricing strip for the ₹499/month starter offer.
 */
export default function StarterPlanBand({ compact = false }) {
  const waHref = getWhatsAppHref(
    'Hello Sanazora Labs, I am interested in the Dynamic Responsive Website plan (₹499 for one month).',
  );

  return (
    <section
      id="starter-plan"
      className={compact ? 'py-12 lg:py-16' : 'bg-navy-deep py-16 sm:py-24 lg:py-28'}
    >
      <div className="container-shell">
        <HairlineRule className="mb-12 lg:mb-16" />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          {/* Left: Offer headline & features */}
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="mono-label">{STARTER_PLAN.eyebrow}</span>
              <span className="mono-meta text-cloud/60">{STARTER_PLAN.badge}</span>
            </div>

            <h2 className="mt-4 break-words text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
              {STARTER_PLAN.title}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cloud/72 sm:text-base">
              {STARTER_PLAN.description}
            </p>

            <ul className="mt-7 grid gap-3 border-t border-rule pt-6 sm:grid-cols-2">
              {STARTER_PLAN.features.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-cloud/85">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 bg-lavender"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right: Stark price lockup & CTAs */}
          <Reveal
            delay={0.08}
            className="hairline-frame min-w-0 bg-navy p-6 sm:p-8 lg:col-span-5"
          >
            <p className="mono-meta text-lavender">{STARTER_PLAN.priceLabel}</p>

            <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-heading text-5xl font-bold tabular-nums tracking-[-0.03em] text-white sm:text-6xl">
                {STARTER_PLAN.price}
              </span>
              <span className="text-sm font-medium text-cloud/65">
                {STARTER_PLAN.billingCycle}
              </span>
            </div>

            <p className="mt-3 border-b border-rule pb-5 text-sm font-medium text-cloud/80">
              {STARTER_PLAN.billingNote}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                to={`/contact?service=${encodeURIComponent(STARTER_PLAN.serviceOption)}&budget=${encodeURIComponent(STARTER_PLAN.budgetOption)}`}
                className="btn-sharp-primary w-full justify-center"
              >
                {STARTER_PLAN.ctaLabel}
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sharp-secondary w-full justify-center"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Book on WhatsApp
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
