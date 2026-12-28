# Sanazora Labs — Official Website

A production-quality, responsive website for **Sanazora Labs** (*Beyond Technology*), built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Tech Stack

- React 18 + Vite 6
- React Router v6 (code-split lazy routes)
- Tailwind CSS v3 (custom Sanazora brand token system)
- Framer Motion (reduced-motion safe)
- Lucide React icons

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Configuration Before Deployment

1. Copy `.env.example` to `.env`:
   - `VITE_SITE_URL`: Your production URL (e.g. `https://sanazoralabs.com`).
   - `VITE_CONTACT_EMAIL`: Your verified business email address.
   - `VITE_WHATSAPP_NUMBER`: WhatsApp digits with country code (no `+` or spaces).
   - `VITE_LOCATION`: Optional location shown on the Contact page when provided.
   - `VITE_FORM_ENDPOINT`: Optional form endpoint (Formspree, Basin, or custom REST API accepting JSON `POST`).
   - `VITE_SOCIAL_*`: Live URLs for LinkedIn, GitHub, Instagram, and X.

2. Update domain placeholders in:
   - `public/robots.txt`
   - `public/sitemap.xml`

3. Adding Real Portfolio Projects:
   - Save project visuals in `src/assets/`.
   - Import and add entries inside `src/data/projects.js` with `isDemo: false`.
   - Remove demonstration concepts whenever you are ready.

4. Connecting a Real Form Backend:
   - Set `VITE_FORM_ENDPOINT` to a Formspree/Basin endpoint or your own API endpoint.
   - The form submits JSON `{ name, email, company, service, budget, message, source }`.
   - When unset, the form gracefully validates input and provides a pre-filled `mailto:` draft (if `VITE_CONTACT_EMAIL` is set) and one-click brief copy fallback—no fake submissions.

## Hosting Note (SPA Routing)

Configure your host (Vercel, Netlify, Cloudflare Pages, Nginx) to rewrite unknown paths to `index.html` so direct navigation to `/about`, `/services`, `/portfolio`, and `/contact` works cleanly.
