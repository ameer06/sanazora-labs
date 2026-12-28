/**
 * Central site configuration for Sanazora Labs.
 *
 * Replace the placeholder values below with your verified business details
 * before deploying to production. No fake contact details or credentials
 * should be committed here.
 */
export const SITE_CONFIG = {
  name: 'Sanazora Labs',
  legalName: 'Sanazora Labs',
  tagline: 'Beyond Technology',
  shortDescription:
    'We build digital solutions that help businesses grow, innovate and move forward through modern software, intelligent automation, and refined design.',

  /**
   * Production domain (used for canonical URLs & Open Graph metadata).
   * Example: 'https://sanazoralabs.com'
   */
  domain: import.meta.env.VITE_SITE_URL || '',

  /**
   * Contact details — leave empty or set via environment variables until
   * your real business channels are active.
   *
   * Supported env vars (create a `.env` file locally or configure in your host):
   *   VITE_CONTACT_EMAIL=hello@your-domain.com
   *   VITE_WHATSAPP_NUMBER=1234567890   (digits only with country code, no + or spaces)
   *   VITE_LOCATION=City, Country
   *   VITE_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   */
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || '',
    emailPlaceholder: 'Configure VITE_CONTACT_EMAIL',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
    whatsappMessage:
      'Hello Sanazora Labs, I would like to discuss a project.',
    location: import.meta.env.VITE_LOCATION || '',
  },

  /**
   * Optional third-party form submission endpoint (e.g. Formspree, Basin, or
   * your own REST API). When empty, the contact form gracefully falls back to
   * opening a pre-filled email draft (if email is configured) or copying the
   * structured inquiry brief to clipboard.
   */
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',

  /**
   * Social profile links.
   * Replace `url` with your real account URLs; leave `url: ''` to display
   * a clearly labelled "Coming soon" placeholder without fake links.
   */
  social: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: import.meta.env.VITE_SOCIAL_LINKEDIN || '',
      handle: 'Set VITE_SOCIAL_LINKEDIN',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: import.meta.env.VITE_SOCIAL_GITHUB || '',
      handle: 'Set VITE_SOCIAL_GITHUB',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: import.meta.env.VITE_SOCIAL_INSTAGRAM || '',
      handle: 'Set VITE_SOCIAL_INSTAGRAM',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      url: import.meta.env.VITE_SOCIAL_X || '',
      handle: 'Set VITE_SOCIAL_X',
    },
  ],
};

export function getMailtoHref({ subject = '', body = '' } = {}) {
  if (!SITE_CONFIG.contact.email) return null;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${SITE_CONFIG.contact.email}${query ? `?${query}` : ''}`;
}

export function getWhatsAppHref(customMessage) {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.contact.whatsappMessage,
  );
  return `https://wa.me/${digits}?text=${text}`;
}
