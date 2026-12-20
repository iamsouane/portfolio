import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
  pathnames: {
    "/": "/",
    "/projets": { fr: "/projets", en: "/projects" },
    "/cv": "/cv",
    "/projets/[slug]": { fr: "/projets/[slug]", en: "/projects/[slug]" },
  },
});

export type Locale = (typeof routing.locales)[number];
