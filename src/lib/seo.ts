import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { site } from "@/content/site";

export type Href = Parameters<typeof getPathname>[0]["href"];

/** URL absolue d'une page dans une langue donnée (/projets en français, /en/projects en anglais). */
export function absoluteUrl(locale: Locale, href: Href): string {
  const path = getPathname({ locale, href });
  return site.url + (path === "/" ? "" : path);
}

/** Les versions linguistiques d'une page, pour hreflang et pour le sitemap. */
export function languageUrls(href: Href): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, href)])),
    "x-default": absoluteUrl(routing.defaultLocale, href),
  };
}

/** Métadonnées communes : URL canonique, hreflang, Open Graph et carte Twitter. */
export function pageMetadata({
  locale,
  href,
  title,
  description,
  type = "website",
  sharedImage = true,
}: {
  locale: string;
  href: Href;
  title: string;
  description: string;
  type?: "website" | "article" | "profile";
  /** Faux quand le segment a son propre fichier opengraph-image. */
  sharedImage?: boolean;
}): Metadata {
  const url = absoluteUrl(locale as Locale, href);
  // Une page qui redéfinit openGraph perd l'image du segment parent : on la redonne ici.
  const images = sharedImage
    ? [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: `${site.name} · Portfolio` }]
    : undefined;
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(href) },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
      type,
      ...(images ? { images } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images } : {}) },
  };
}
