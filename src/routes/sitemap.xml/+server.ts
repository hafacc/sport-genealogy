import { siteUrl } from "#lib/site.ts";

/** Builds the file once, at export time. */
export const prerender = true;

/** Serves the sitemap, which lists the one page. */
export function GET(): Response {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}</loc></url>
</urlset>
`;
  return new Response(body, { headers: { "content-type": "application/xml" } });
}
