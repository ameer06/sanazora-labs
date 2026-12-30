import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Copy, Loader2, Mail } from 'lucide-react';
import Reveal, { HairlineRule } from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import SeoHead from '../components/SeoHead';
import { SITE_CONFIG, getMailtoHref, getWhatsAppHref } from '../config/site';
import { SERVICES, STARTER_PLAN } from '../data/services';

const BUDGET_OPTIONS = [
  'To be discussed',
  STARTER_PLAN.budgetOption,
  'Under ₹10,000',
  '₹10,000 to ₹25,000',
  '₹25,000 to ₹50,000',
  '₹50,000+',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  company: '',
  service: '',
  budget: 'To be discussed',
  description: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.service) {
    errors.service = 'Please select the service you need.';
  }
  if (!values.description.trim() || values.description.trim().length < 15) {
    errors.description = 'Please include a brief description (15+ characters).';
  }
  return errors;
}

function buildInquiryText(values) {
  return [
    `Full Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    values.company.trim() ? `Company: ${values.company.trim()}` : null,
    `Service Required: ${values.service}`,
    `Estimated Budget: ${values.budget || 'To be discussed'}`,
    '',
    'Project Description:',
    values.description.trim(),
  ]
    .filter((line) => line !== null)
    .join('\n');
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | fallback | error
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const uniqueServiceOptions = [
    ...new Set([
      STARTER_PLAN.serviceOption,
      ...SERVICES.map((s) => s.title),
      'Business Website',
      'AI Application',
      'Management Platform',
      'General Inquiry',
    ]),
  ];

  useEffect(() => {
    const requestedService = searchParams.get('service');
    const requestedBudget = searchParams.get('budget');
    setFormData((prev) => ({
      ...prev,
      ...(requestedService && uniqueServiceOptions.includes(requestedService)
        ? { service: requestedService }
        : {}),
      ...(requestedBudget && BUDGET_OPTIONS.includes(requestedBudget)
        ? { budget: requestedBudget }
        : {}),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const mailHref = getMailtoHref({ subject: 'Project Inquiry: Sanazora Labs' });
  const whatsappHref = getWhatsAppHref();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'fallback') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryText(formData));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setFeedback('Could not access clipboard. Please copy the brief manually.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    setFeedback('');

    if (SITE_CONFIG.formEndpoint) {
      try {
        const response = await fetch(SITE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...(SITE_CONFIG.formEndpoint.includes('web3forms.com')
              ? {
                  access_key: SITE_CONFIG.web3formsKey,
                  from_name: 'Sanazora Labs Website',
                  subject: `Project Inquiry: ${formData.service} (${formData.fullName.trim()})`,
                  replyto: formData.email.trim(),
                  botcheck: '',
                }
              : {}),
            name: formData.fullName.trim(),
            email: formData.email.trim(),
            company: formData.company.trim() || 'Not specified',
            service: formData.service,
            budget: formData.budget,
            message: formData.description.trim(),
          }),
        });

        const result = await response.json().catch(() => null);
        if (
          !response.ok ||
          result?.success === false ||
          result?.success === 'false'
        ) {
          throw new Error(result?.message || `Submission failed (${response.status})`);
        }

        setStatus('success');
        setFeedback('Your inquiry has been sent. We will respond promptly.');
        setFormData(INITIAL_FORM);
      } catch {
        setStatus('error');
        setFeedback(
          'Automated delivery failed right now. Please try again or use the email/copy fallback below.',
        );
      }
      return;
    }

    const draftHref = getMailtoHref({
      subject: `Project Inquiry: ${formData.service} (${formData.fullName.trim()})`,
      body: buildInquiryText(formData),
    });

    setStatus('fallback');
    setFeedback(
      draftHref
        ? 'Your brief is validated and ready. Open a pre-filled email draft or copy your brief below.'
        : 'Your brief is validated and ready. Direct submission is not active yet. Copy your structured brief below to share with us.',
    );
  };

  const draftMailHref =
    formData.fullName && formData.email
      ? getMailtoHref({
          subject: `Project Inquiry: ${formData.service || 'General'} (${formData.fullName.trim()})`,
          body: buildInquiryText(formData),
        })
      : null;

  return (
    <>
      <SeoHead
        title="Contact Us"
        path="/contact"
        description="Contact Sanazora Labs to discuss your web development, software engineering, AI automation, UI/UX design, or digital growth project."
      />

      <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32">
        <div className="container-shell">
          <SectionHeading
            as="h1"
            index="01"
            eyebrow="Contact"
            title="Let's Build Something Great Together."
            description="Share your goals, scope, or early idea. We respond with clarity and practical next steps."
          />

          <HairlineRule className="my-10 sm:my-14 lg:my-20" />

          <div className="grid gap-12 sm:gap-16 lg:grid-cols-12 lg:items-start">
            {/* Architectural studio brief with underline-only inputs */}
            <Reveal className="min-w-0 lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-7 sm:space-y-9">
                <div className="grid gap-7 sm:grid-cols-2 sm:gap-9">
                  <div>
                    <label htmlFor="fullName" className="mono-meta block text-cloud/70">
                      Full Name <span className="text-lavender">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className="input-underline"
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="mt-2 font-sans text-[11px] text-rose-300">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="mono-meta block text-cloud/70">
                      Email Address <span className="text-lavender">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className="input-underline"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 font-sans text-[11px] text-rose-300">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="company" className="mono-meta block text-cloud/70">
                      Company <span className="text-cloud/40">(Optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Organisation name"
                      className="input-underline"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="mono-meta block text-cloud/70">
                      Service Required <span className="text-lavender">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      className="input-underline"
                    >
                      <option value="">Select service</option>
                      {uniqueServiceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="service-error" className="mt-2 font-sans text-[11px] text-rose-300">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className="mono-meta block text-cloud/70">
                    Project Budget <span className="text-cloud/40">(Optional)</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="input-underline"
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="description" className="mono-meta block text-cloud/70">
                    Project Description <span className="text-lavender">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    required
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Tell us about your project, goals, and timeline..."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'description-error' : undefined}
                    className="input-underline resize-y"
                  />
                  {errors.description && (
                    <p id="description-error" className="mt-2 font-sans text-[11px] text-rose-300">
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Status feedback */}
                {status === 'success' && (
                  <div role="status" className="border-l-2 border-emerald-300 bg-deep-blue/40 p-5 text-sm text-emerald-100">
                    {feedback}
                  </div>
                )}

                {(status === 'error' || status === 'fallback') && (
                  <div
                    role={status === 'error' ? 'alert' : 'status'}
                    className={`border-l-2 p-5 ${
                      status === 'error'
                        ? 'border-rose-300 bg-rose-500/10 text-rose-100'
                        : 'border-lavender bg-deep-blue/45 text-cloud/85'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{feedback}</p>
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      {draftMailHref && (
                        <a href={draftMailHref} className="btn-sharp-primary w-full !px-5 !py-2.5 !text-[11px] sm:w-auto">
                          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Open Email Draft
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="btn-sharp-secondary w-full !px-5 !py-2.5 !text-[11px] sm:w-auto"
                      >
                        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {copied ? 'Copied' : 'Copy Inquiry Brief'}
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-sharp-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                        Sending
                      </>
                    ) : (
                      <>
                        {SITE_CONFIG.formEndpoint ? 'Send Inquiry' : 'Prepare Inquiry'}
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </>
                    )}
                  </button>
                  {!SITE_CONFIG.formEndpoint && (
                    <span className="font-sans text-[10px] uppercase tracking-[0.12em] text-cloud/45">
                      Fallback active until backend configured
                    </span>
                  )}
                </div>
              </form>
            </Reveal>

            {/* Hairline direct channels directory */}
            <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
              <h2 className="mono-label text-white">Direct Channels</h2>
              <dl className="mt-6 border-t border-rule">
                <div className="border-b border-rule py-5">
                  <dt className="mono-meta">Email</dt>
                  <dd className="mt-2 min-w-0">
                    {mailHref ? (
                      <a href={mailHref} className="link-rule max-w-full break-all !text-sm !normal-case !tracking-normal sm:break-normal">
                        {SITE_CONFIG.contact.email}
                      </a>
                    ) : (
                      <span className="font-sans text-xs uppercase tracking-[0.14em] text-lavender/55">
                        Coming soon
                      </span>
                    )}
                  </dd>
                </div>

                <div className="border-b border-rule py-5">
                  <dt className="mono-meta">WhatsApp</dt>
                  <dd className="mt-2">
                    {whatsappHref ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-rule min-h-[44px] sm:min-h-0"
                      >
                        Chat on WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-sans text-xs uppercase tracking-[0.14em] text-lavender/55">
                        Coming soon
                      </span>
                    )}
                  </dd>
                </div>

                {SITE_CONFIG.contact.location && (
                  <div className="border-b border-rule py-5">
                    <dt className="mono-meta">Location</dt>
                    <dd className="mt-2 text-base text-white">
                      {SITE_CONFIG.contact.location}
                    </dd>
                  </div>
                )}
              </dl>

              <h2 className="mono-label mt-12 text-white">Social</h2>
              <div className="mt-5 border-t border-rule">
                {SITE_CONFIG.social.map((item) => (
                  <div
                    key={item.id}
                    className="flex min-w-0 items-center justify-between gap-3 border-b border-rule py-1"
                  >
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[44px] w-full items-center justify-between gap-3 py-2 text-sm text-cloud/80 transition-colors hover:text-lavender"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-lavender" aria-hidden="true" />
                      </a>
                    ) : (
                      <div className="flex min-h-[44px] w-full items-center justify-between gap-3 py-2">
                        <span className="text-sm text-cloud/45">{item.label}</span>
                        <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.14em] text-lavender/50">
                          [soon]
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
