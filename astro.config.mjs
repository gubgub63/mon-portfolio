// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    // Same values the Pages workflow passes with --site/--base; kept here so that
    // local builds produce correct canonical URLs, sitemap and robots.txt.
    site: 'https://gubgub63.github.io',
    base: '/mon-portfolio',
    devToolbar: { enabled: false },
    integrations: [
        sitemap({
            i18n: {
                defaultLocale: 'en',
                locales: { en: 'en', fr: 'fr' },
            },
            filter: (page) => !page.includes('/preview-'),
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
