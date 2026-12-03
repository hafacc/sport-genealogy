import { siteUrl } from "#lib/site.ts";

/** Builds the file once, at export time. */
export const prerender = true;

/** Serves robots.txt, pointing crawlers at the sitemap. */
export function GET(): Response {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`;
  return new Response(body, { headers: { "content-type": "text/plain" } });
}
