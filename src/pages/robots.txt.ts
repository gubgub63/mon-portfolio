import type { APIRoute } from 'astro';

/**
 * robots.txt built from `site` + `base`, so the sitemap URL follows the deployment.
 * Note: on a GitHub Pages project site, crawlers only read the domain-root
 * robots.txt (gubgub63.github.io/robots.txt); submit the sitemap in Google
 * Search Console for it to be taken into account.
 */
export const GET: APIRoute = ({ site }) => {
    const sitemap = new URL(
        `${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`,
        site,
    );
    return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap.href}\n`, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
};
