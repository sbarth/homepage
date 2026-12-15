// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

/** The sitemap integration writes "/de" and "/support-lefty"; our real URLs are "/de/" and "/support-lefty.html". */
/** @param {string} url */
const toRealUrl = (url) => {
  const u = new URL(url);
  if (u.pathname === '/de') u.pathname = '/de/';
  else if (!u.pathname.endsWith('/') && !u.pathname.endsWith('.html')) u.pathname += '.html';
  return u.href;
};

/** Keep the gallery out of the sitemap while it has no photos yet. */
const hasPhotos = /^\s*-\s*id:/m.test(readFileSync('./src/content/photos.yaml', 'utf8'));

export default defineConfig({
  site: 'https://stefanbarth.eu',

  build: {
    // 'preserve' keeps legacy URLs like /support-lefty.html exactly as they were.
    // DO NOT change: App Store entries link to these URLs.
    format: 'preserve',
  },

  integrations: [
    sitemap({
      filter: (page) => !/\/(404|imprint)(\.html)?$/.test(page) && (hasPhotos || !/\/photos(\.html)?$/.test(page)),
      serialize: (item) => ({
        ...item,
        url: toRealUrl(item.url),
        links: item.links?.map((link) => ({ ...link, url: toRealUrl(link.url) })),
      }),
      // adds hreflang alternates (en <-> de) to every URL in sitemap-index.xml
      i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } },
    }),
  ],
});