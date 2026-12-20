import type { MetadataRoute } from "next";
import { getProjects } from "@/content/projects";
import { routing } from "@/i18n/routing";
import { absoluteUrl, languageUrls, type Href } from "@/lib/seo";

/** Toutes les pages publiées, dans les deux langues, avec leurs alternances. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Href[] = [
    "/",
    "/projets",
    "/cv",
    ...getProjects()
      .filter((p) => p.detail)
      .map((p): Href => ({ pathname: "/projets/[slug]", params: { slug: p.slug } })),
  ];

  return pages.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, href),
      alternates: { languages: languageUrls(href) },
    })),
  );
}
