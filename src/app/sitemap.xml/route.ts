import { LOCALES } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";

const LAST_MODIFIED = "2026-11-22";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET(): Promise<Response> {
  const siteUrl = getSiteUrl();
  const enUrl = escapeXml(`${siteUrl}/en`);
  const arUrl = escapeXml(`${siteUrl}/ar`);

  const urlEntries = LOCALES.map((locale) => {
    const loc = escapeXml(`${siteUrl}/${locale}`);
    const priority = locale === "en" ? "1.0" : "0.9";

    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="ar" href="${arUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
      `    <lastmod>${LAST_MODIFIED}</lastmod>`,
      "    <changefreq>monthly</changefreq>",
      `    <priority>${priority}</priority>`,
      "  </url>",
    ].join("\n");
  }).join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/css" href="/sitemap.css"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urlEntries,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
