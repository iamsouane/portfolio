import { getTranslations } from "next-intl/server";
import { getProject, getProjects, localize } from "@/content/projects";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Serigne Ismaïla Souane · Portfolio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getProjects()
      .filter((p) => p.detail)
      .map((p) => ({ locale, slug: p.slug })),
  );
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  const t = await getTranslations({ locale, namespace: "projects" });
  if (!project) return new Response("Not found", { status: 404 });

  // On garde les premières technologies tant que la rangée tient dans la largeur de l'image.
  const steps: string[] = [];
  let length = 0;
  for (const tech of project.stack) {
    if (steps.length === 5 || length + tech.length > 46) break;
    steps.push(tech);
    length += tech.length;
  }

  return renderOg({
    eyebrow: `${t("title")} · ${t(`categories.${project.category}`)}`,
    title: localize(project.title, locale),
    subtitle: site.name,
    steps,
    footer: new URL(site.url).host,
  });
}
