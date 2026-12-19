/**
 * Public address of the site, for canonical links, hreflang, the sitemap and link previews.
 * NEXT_PUBLIC_SITE_URL wins; on Vercel the production domain is used automatically.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
