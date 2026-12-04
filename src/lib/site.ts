/**
 * The site's public address, used for metadata, the sitemap and social images.
 * On Vercel it picks up the production domain automatically; set NEXT_PUBLIC_SITE_URL
 * to override it (for example once a custom domain is connected).
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
