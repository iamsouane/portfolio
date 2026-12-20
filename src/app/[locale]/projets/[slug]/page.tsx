import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArchitectureFigure } from "@/components/ArchitectureFigure";
import { CountUp } from "@/components/CountUp";
import { PipelineDiagram } from "@/components/PipelineDiagram";
import { getProject, getProjects, localize } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getProjects().filter((p) => p.detail).map((p) => p.slug);
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projets/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    locale,
    href: { pathname: "/projets/[slug]", params: { slug } },
    title: `${localize(project.title, locale)} · Serigne Ismaïla Souane`,
    description: localize(project.summary, locale),
    type: "article",
    sharedImage: false,
  });
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-8">
      <h2 id={id} className="font-display text-2xl font-bold text-primary">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return items.map((text) => (
    <p key={text} className="max-w-[68ch] leading-relaxed">
      {text}
    </p>
  ));
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/projets/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project?.detail) notFound();

  const t = await getTranslations("projects");
  const l = <T,>(value: { fr: T; en: T }) => localize(value, locale);
  const { detail } = project;
  const meta = [project.period, project.context, project.team].filter((m) => m !== undefined);
  const links = [
    project.links?.github && { href: project.links.github, label: t("github") },
    project.links?.demo && { href: project.links.demo, label: t("demo") },
  ].filter((x) => !!x);

  return (
    <article className="mx-auto w-full max-w-7xl px-5 pb-20 pt-6 sm:px-8 sm:pt-10">
      <Link
        href="/projets"
        className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-primary"
      >
        <span aria-hidden="true">←</span> {t("back")}
      </Link>

      <header className="mt-4 max-w-4xl">
        <p className="enter font-mono text-xs uppercase tracking-wider text-ink-muted">
          {t(`categories.${project.category}`)}
          {project.status !== "done" ? ` · ${t(`status.${project.status}`)}` : ""}
        </p>
        <h1 className="enter mt-3 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-bold leading-none tracking-tight text-primary">
          {l(project.title)}
        </h1>
        <p
          className="enter mt-5 max-w-[62ch] text-lg leading-relaxed sm:text-xl"
          style={{ "--d": 1 } as React.CSSProperties}
        >
          {l(project.summary)}
        </p>
        <ul
          className="enter mt-5 flex flex-col gap-1 text-sm text-ink-muted"
          style={{ "--d": 2 } as React.CSSProperties}
        >
          {meta.map((m) => (
            <li key={m.fr}>{l(m)}</li>
          ))}
        </ul>
        <ul
          aria-label={t("sections.stack")}
          className="enter mt-5 flex flex-wrap gap-1.5"
          style={{ "--d": 2 } as React.CSSProperties}
        >
          {project.stack.map((s) => (
            <li key={s} className="rounded bg-surface-2 px-2 py-1 font-mono text-xs">
              {s}
            </li>
          ))}
        </ul>
      </header>

      <div
        className="enter mt-12 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_22rem]"
        style={{ "--d": 3 } as React.CSSProperties}
      >
        <div className="space-y-10">
          <Section id="problem" title={t("sections.problem")}>
            <Paragraphs items={l(detail.problem)} />
          </Section>

          <Section id="solution" title={t("sections.solution")}>
            <Paragraphs items={l(detail.solution)} />
          </Section>

          <Section id="role" title={t("sections.role")}>
            <Paragraphs items={l(detail.role)} />
          </Section>

          {detail.method ? (
            <Section id="method" title={t("sections.method")}>
              <Paragraphs items={[l(detail.method)]} />
            </Section>
          ) : null}

          {detail.results ? (
            <Section id="results" title={t("sections.results")}>
              <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {detail.results.map((r) => (
                  <li key={r.label.fr} className="border-t-2 border-primary pt-3">
                    <p className="font-display text-3xl font-bold tracking-tight">
                      <CountUp text={l(r.value)} />
                    </p>
                    <p className="mt-1.5 text-sm leading-snug">{l(r.label)}</p>
                    <p className="mt-2 font-mono text-[0.7rem] text-ink-muted">
                      {t("sections.source")} : {r.source}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          {detail.figures ? (
            <Section id="figures" title={t("sections.figures")}>
              {detail.figures.map((f) => (
                <figure key={f.src} className="rounded-xl border border-line bg-white p-2">
                  <Image
                    src={f.src}
                    width={f.width}
                    height={f.height}
                    alt={l(f.alt)}
                    sizes="(min-width: 64rem) 52rem, 100vw"
                    className="h-auto w-full rounded-lg"
                  />
                  <figcaption className="px-2 pb-1 pt-3 text-sm leading-snug text-slate-700">
                    {l(f.caption)}
                    {locale === "en" && f.labels ? (
                      <span className="mt-1.5 block text-slate-600">{f.labels.en}</span>
                    ) : null}
                  </figcaption>
                </figure>
              ))}
            </Section>
          ) : null}

          {detail.limits ? (
            <Section id="limits" title={t("sections.limits")}>
              <Paragraphs items={l(detail.limits)} />
            </Section>
          ) : null}

          {links.length > 0 || project.linksNote ? (
            <Section id="links" title={t("sections.links")}>
              {links.length > 0 ? (
                <ul className="flex flex-wrap gap-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-flex min-h-11 items-center rounded-full border border-primary px-6 font-semibold text-primary hover:bg-surface-2"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              {project.linksNote ? (
                <p className="max-w-[68ch] text-ink-muted">{l(project.linksNote)}</p>
              ) : null}
            </Section>
          ) : null}
        </div>

        {detail.pipeline ? (
          <aside aria-labelledby="architecture" className="lg:self-start">
            <ArchitectureFigure
              label={t("architectureLabel")}
              className="pipeline rounded-2xl border border-line bg-surface p-5"
            >
              <figcaption className="mb-5">
                <h2 id="architecture" className="font-display text-lg font-semibold">
                  {t("sections.architecture")}
                </h2>
                <p className="mt-1 text-sm text-ink-muted motion-reduce:hidden">
                  <span className="hint-pointer">{t("sections.architectureHint")}</span>
                  <span className="hint-touch">{t("sections.architectureHintTouch")}</span>
                </p>
              </figcaption>
              <PipelineDiagram
                stages={detail.pipeline.map((s) => ({
                  kind: l(s.kind),
                  name: l(s.name),
                  note: l(s.note),
                  flow: s.flow ? l(s.flow) : undefined,
                }))}
              />
            </ArchitectureFigure>
          </aside>
        ) : null}
      </div>
    </article>
  );
}
