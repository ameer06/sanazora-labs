import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import BrandMark from './BrandMark';
import { SITE_CONFIG, getMailtoHref } from '../config/site';
import { FOOTER_SERVICE_LINKS, NAV_LINKS } from '../data/navigation';

export default function Footer() {
  const year = new Date().getFullYear();
  const mailHref = getMailtoHref({ subject: 'Project Inquiry: Sanazora Labs' });

  return (
    <footer className="relative overflow-hidden border-t border-rule bg-navy-deep">
      <div className="container-shell pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="min-w-0 lg:col-span-5">
            <Link
              to="/"
              className="inline-block transition-opacity hover:opacity-85"
              aria-label="Sanazora Labs Home"
            >
              <BrandMark variant="inline" emblemClassName="h-9 w-9" />
            </Link>
            <p className="mt-5 font-sans text-[11px] uppercase tracking-[0.22em] text-lavender">
              {SITE_CONFIG.tagline}.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cloud/60">
              {SITE_CONFIG.shortDescription}
            </p>
            <div className="mt-7">
              {mailHref ? (
                <a href={mailHref} className="link-rule max-w-full break-all sm:break-normal">
                  {SITE_CONFIG.contact.email}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <Link to="/contact" className="link-rule">
                  Start a conversation
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {/* 3-column mono directory */}
          <div className="grid min-w-0 grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-10 lg:col-span-7">
            <div className="min-w-0">
              <h3 className="mono-label text-white">Index</h3>
              <ul className="mt-4 space-y-1 sm:mt-5 sm:space-y-3">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-[38px] items-center text-sm text-cloud/60 transition-colors hover:text-white sm:min-h-0"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="mono-label text-white">Services</h3>
              <ul className="mt-4 space-y-1 sm:mt-5 sm:space-y-3">
                {FOOTER_SERVICE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-[38px] items-center text-sm text-cloud/60 transition-colors hover:text-white sm:min-h-0"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 min-w-0 sm:col-span-1">
              <h3 className="mono-label text-white">Connect</h3>
              <ul className="mt-4 space-y-1 sm:mt-5 sm:space-y-3">
                {SITE_CONFIG.social.map((item) => (
                  <li key={item.id}>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-sm text-cloud/60 transition-colors hover:text-white sm:min-h-0"
                      >
                        {item.label}
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-lavender/70" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        className="inline-flex min-h-[36px] items-center gap-2 text-sm text-cloud/40 sm:min-h-0"
                        title={`Configure ${item.handle} in .env`}
                      >
                        {item.label}
                        <span className="font-sans text-[9px] uppercase tracking-[0.14em] text-lavender/50">
                          [soon]
                        </span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom metadata bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-rule pt-7 sm:mt-16 sm:flex-row sm:items-center">
          <p className="font-sans text-[11px] uppercase leading-relaxed tracking-[0.12em] text-cloud/45">
            &copy; {year} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-cloud/40">
            {SITE_CONFIG.name} · {SITE_CONFIG.tagline}
          </p>
        </div>
      </div>

      {/* Giant subtle cropped wordmark watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-2 leading-none sm:px-4"
      >
        <p className="translate-y-[18%] whitespace-nowrap text-center font-heading text-[clamp(3.1rem,13.6vw,15rem)] font-extrabold uppercase tracking-[0.05em] text-white/[0.028]">
          SANAZORA
        </p>
      </div>
    </footer>
  );
}
