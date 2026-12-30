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
  domain: import.meta.env.VITE_SITE_URL || 'https://sanazora-labs.sanazora.workers.dev',

  /**
   * Contact details. Configured via environment variables:
   *   VITE_CONTACT_EMAIL
   *   VITE_WHATSAPP_NUMBER (digits only with country code)
   *   VITE_LOCATION
   *   VITE_FORM_ENDPOINT
   */
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || 'sanazoralabs@gmail.com',
    emailPlaceholder: 'Configure VITE_CONTACT_EMAIL',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '918838358734',
    whatsappMessage:
      'Hello Sanazora Labs, I would like to discuss a project.',
    location: import.meta.env.VITE_LOCATION || '',
  },

  /**
   * Form submission endpoint (Web3Forms delivers directly to sanazoralabs@gmail.com).
   * Override via VITE_FORM_ENDPOINT / VITE_WEB3FORMS_KEY if needed.
   */
  formEndpoint:
    import.meta.env.VITE_FORM_ENDPOINT || 'https://api.web3forms.com/submit',
  web3formsKey:
    import.meta.env.VITE_WEB3FORMS_KEY || '14a1be5e-a588-492c-894b-18516f04b274',

  /**
   * Social profile links.
   * Replace `url` with your real account URLs; leave `url: ''` to display
   * a clearly labelled "Coming soon" placeholder without fake links.
   */
  social: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: import.meta.env.VITE_SOCIAL_LINKEDIN || 'https://linkedin.com/company/sanazora-labs/',
      handle: 'sanazora-labs',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: import.meta.env.VITE_SOCIAL_INSTAGRAM || 'https://www.instagram.com/sanazora_labs/',
      handle: '@sanazora_labs',
    },
  ],
};

export function getMailtoHref({ subject = '', body = '' } = {}) {
  if (!SITE_CONFIG.contact.email) return null;
  const parts = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${SITE_CONFIG.contact.email}${parts.length ? `?${parts.join('&')}` : ''}`;
}

export function getWhatsAppHref(customMessage) {
  const digits = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.contact.whatsappMessage,
  );
  return `https://wa.me/${digits}?text=${text}`;
}
