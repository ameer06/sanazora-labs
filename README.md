# Sanazora Labs

Official website for **Sanazora Labs** (Beyond Technology).

Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
public/          Favicons, OG cover, robots.txt, sitemap.xml
src/
  assets/        Brand marks and service photography
  components/    Layout, navigation, preloader, interactive previews
  config/        Site configuration and contact helpers (site.js)
  data/          Navigation, services, projects, and about content
  pages/         Home, About, Services, Portfolio, Contact, 404
```

## Environment Variables

Copy `.env.example` to `.env` before deploying and fill in your details:

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Live site URL for canonical links and Open Graph metadata |
| `VITE_CONTACT_EMAIL` | Business email address for direct contact and mailto fallback |
| `VITE_WHATSAPP_NUMBER` | WhatsApp digits with country code (no `+` or spaces) |
| `VITE_LOCATION` | Optional location displayed on the Contact page |
| `VITE_FORM_ENDPOINT` | Optional JSON POST endpoint (Formspree, Basin, or custom API) |
| `VITE_SOCIAL_LINKEDIN` | LinkedIn profile URL |
| `VITE_SOCIAL_GITHUB` | GitHub profile URL |
| `VITE_SOCIAL_INSTAGRAM` | Instagram profile URL |
| `VITE_SOCIAL_X` | X profile URL |

When `VITE_FORM_ENDPOINT` is unset, the contact form validates input and offers an email draft (if `VITE_CONTACT_EMAIL` is set) or a one-click copy of the inquiry brief.

## Deployment Notes

- Update `https://your-domain.com` in `public/robots.txt` and `public/sitemap.xml`.
- Configure your host (Vercel, Netlify, Cloudflare Pages, or Nginx) to rewrite unknown paths to `index.html` for client-side routing.
- To publish real projects, add images to `src/assets/` and update `src/data/projects.js` with `isDemo: false`.
