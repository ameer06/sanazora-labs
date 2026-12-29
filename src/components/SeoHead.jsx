import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

function upsertMeta(selector, attributes) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead({ title, fullTitle, description, path = '/' }) {
  useEffect(() => {
    const resolvedTitle =
      fullTitle ||
      (title
        ? `${title} | ${SITE_CONFIG.name}`
        : `Websites Starting at Just ₹499 | ${SITE_CONFIG.name}`);
    const metaDesc = description || SITE_CONFIG.shortDescription;

    document.title = resolvedTitle;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: metaDesc,
    });
    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: resolvedTitle,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: metaDesc,
    });
    upsertMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: 'website',
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: resolvedTitle,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: metaDesc,
    });

    if (SITE_CONFIG.domain) {
      const cleanDomain = SITE_CONFIG.domain.replace(/\/$/, '');
      const canonical = `${cleanDomain}${path === '/' ? '/' : path}`;
      upsertMeta('meta[property="og:url"]', {
        property: 'og:url',
        content: canonical,
      });
      upsertLink('canonical', canonical);
    }
  }, [title, fullTitle, description, path]);

  return null;
}
