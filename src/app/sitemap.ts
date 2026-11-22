import type { MetadataRoute } from "next";
import { PROJECT_SLUGS } from "@/content/projects";
import { LOCALES } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";

const LAST_MODIFIED = "2026-11-22";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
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

  const projectEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    PROJECT_SLUGS.map((slug) => ({
      url: `${siteUrl}/${locale}/projects/${slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `${siteUrl}/en/projects/${slug}`,
          ar: `${siteUrl}/ar/projects/${slug}`,
        },
      },
    }))
  );

  return [...homeEntries, ...projectEntries];
}
