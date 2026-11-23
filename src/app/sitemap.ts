import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";

const LAST_MODIFIED = "2026-11-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return LOCALES.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        en: `${siteUrl}/en`,
        ar: `${siteUrl}/ar`,
      },
    },
  }));
}
