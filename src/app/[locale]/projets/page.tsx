import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectGrid, type Filter, type ProjectCard } from "@/components/ProjectGrid";
import { getProjects, localize } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

// Statuts d'abord (« Publiés » est le filtre par défaut), puis catégories.
const FILTER_IDS = ["done", "in-progress", "planned", "data", "fullstack", "distributed"] as const;
const STATUSES: readonly string[] = ["done", "in-progress", "planned"];

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projets">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return pageMetadata({ locale, href: "/projets", title: t("metaTitle"), description: t("intro") });
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projets">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const projects = getProjects();

  const showcase = projects.filter((p) => p.status !== "course");
  const coursework = projects.filter((p) => p.status === "course");

  const cards: ProjectCard[] = showcase.map((p) => ({
    slug: p.slug,
    title: localize(p.title, locale),
    summary: localize(p.summary, locale),
    category: p.category,
    categoryLabel: t(`categories.${p.category}`),
    status: p.status,
    statusLabel: p.status === "done" ? undefined : t(`status.${p.status}`),
    team: p.team ? localize(p.team, locale) : undefined,
    todo: p.todo ? localize(p.todo, locale) : undefined,
    stack: p.stack,
    hasCase: Boolean(p.detail),
    github: p.links?.github,
    demo: p.links?.demo,
  }));

  const countFor = (id: string) =>
    cards.filter((c) => (STATUSES.includes(id) ? c.status === id : c.category === id)).length;

  // Un filtre sans projet n'est pas affiché.
  const filters: Filter[] = FILTER_IDS.filter((id) => countFor(id) > 0).map((id) => ({
    id,
    label: t(`filters.${id}`),
    kind: STATUSES.includes(id) ? "status" : "category",
  }));
  const counts = Object.fromEntries(
    filters.map((f) => [f.id, t("count", { count: countFor(f.id) })]),
  );

  return (
    <section
      aria-labelledby="projects-title"
      className="mx-auto w-full max-w-7xl px-5 pb-20 pt-8 sm:px-8 sm:pt-14"
    >
      <h1
        id="projects-title"
        className="enter font-display text-[clamp(2.4rem,6vw,4rem)] font-bold leading-none tracking-tight text-primary"
      >
        {t("title")}
      </h1>
      <p
        className="enter mt-5 max-w-[62ch] text-base leading-relaxed text-ink-muted sm:text-lg"
        style={{ "--d": 1 } as React.CSSProperties}
      >
        {t("intro")}
      </p>

      <div className="enter mt-9" style={{ "--d": 2 } as React.CSSProperties}>
        <ProjectGrid
          projects={cards}
          filters={filters}
          labels={{
            filter: t("filterLabel"),
            openCase: t("openCase"),
            github: t("github"),
            demo: t("demo"),
            todo: t("todo"),
            counts,
          }}
        />
      </div>

      {coursework.length > 0 ? (
        <section aria-labelledby="coursework-title" className="mt-20 border-t border-line pt-10">
          <h2
            id="coursework-title"
            className="font-display text-xl font-semibold tracking-tight text-primary"
          >
            {t("coursework.title")}
          </h2>
          <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-ink-muted">
            {t("coursework.intro")}
          </p>
          <ul className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
            {coursework.map((p) => (
              <li key={p.slug} className="text-sm leading-relaxed">
                <p className="font-semibold text-ink">
                  {localize(p.title, locale)}
                  <span className="ml-2 font-mono text-[0.7rem] font-normal uppercase tracking-wider text-ink-muted">
                    {p.stack.join(" · ")}
                  </span>
                </p>
                <p className="mt-1 text-ink-muted">{localize(p.summary, locale)}</p>
                {p.links?.github ? (
                  <a
                    href={p.links.github}
                    aria-label={`${t("github")} : ${localize(p.title, locale)}`}
                    className="mt-1 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
                  >
                    {t("github")}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </section>
  );
}
