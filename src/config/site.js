/**
 * Site configuration for Sanazora Labs.
 * Set real values via environment variables (see .env.example) before deploying.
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
   * Contact details. Configured via environment variables:
   *   VITE_CONTACT_EMAIL
   *   VITE_WHATSAPP_NUMBER (digits only with country code)
   *   VITE_LOCATION
   *   VITE_FORM_ENDPOINT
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
