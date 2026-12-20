import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useI18n } from '@/i18n';
import { SITE_URL, findPage, fullTitle, normalizePath } from '@/seo/site';

// The pre-rendered HTML (scripts/prerender.mjs) already carries the full <head>
// for each address. This hook only keeps it in step while a visitor navigates
// inside the app (and switches DE/EN): it updates the existing tags instead of
// adding new ones, so nothing is duplicated.
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSEO(titleKey: string, descriptionKey: string, options: { noindex?: boolean } = {}) {
  const { t, lang } = useI18n();
  const [location] = useLocation();

  useEffect(() => {
    const title = t(titleKey);
    const description = t(descriptionKey);
    const finalTitle = title !== titleKey ? fullTitle(title) : 'NovaDash';
    const finalDescription = description !== descriptionKey ? description : '';

    document.title = finalTitle;
    if (finalDescription) setMeta('name', 'description', finalDescription);
    // Legal pages carry the operator's name; keep them out of search results.
    setMeta('name', 'robots', options.noindex ? 'noindex, follow' : 'index, follow');

    const page = findPage(location);
    if (page) {
      const path = normalizePath(location);
      const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
      setCanonical(url);
      setMeta('property', 'og:url', url);
    }
    setMeta('property', 'og:title', finalTitle);
    setMeta('name', 'twitter:title', finalTitle);
    if (finalDescription) {
      setMeta('property', 'og:description', finalDescription);
      setMeta('name', 'twitter:description', finalDescription);
    }
  }, [t, titleKey, descriptionKey, lang, location, options.noindex]);
}
