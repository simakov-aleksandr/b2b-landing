import type { APIRoute } from "astro";
import { homePath, locales } from "../i18n";

/**
 * The sitemap: the home page in every language, each entry naming all the
 * versions, as the hreflang links in the page's head do. The 404 page stays out.
 */
export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const alternates = [
    ...locales.map((locale) => ({ hreflang: locale, path: homePath(locale) })),
    { hreflang: "x-default", path: homePath("en") },
  ]
    .map(
      ({ hreflang, path }) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${url(path)}"/>`,
    )
    .join("\n");
  const entries = locales
    .map(
      (locale) =>
        `  <url>\n    <loc>${url(homePath(locale))}</loc>\n${alternates}\n  </url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
