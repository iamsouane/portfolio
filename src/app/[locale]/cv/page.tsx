import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import portrait from "@/assets/portrait.webp";
import { cv } from "@/content/cv";
import { localize } from "@/content/projects";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/cv">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cv" });
  return pageMetadata({
    locale,
    href: "/cv",
    title: t("metaTitle"),
    description: localize(cv.title, locale),
    type: "profile",
  });
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="cv-block border-t border-line pt-6">
      <h2 id={id} className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const linkClass = "underline underline-offset-4 hover:text-primary";

export default async function CvPage({ params }: PageProps<"/[locale]/cv">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cv");
  const l = <T,>(value: T | { fr: T; en: T }): T =>
    typeof value === "object" && value !== null && "fr" in value ? localize(value, locale) : value;

  return (
    <article className="cv mx-auto w-full max-w-4xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <header className="enter flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-[clamp(2.2rem,6vw,3.5rem)] font-bold leading-none tracking-tight text-primary">
            {site.name}
          </h1>
          <p className="mt-3 font-display text-xl font-medium">{l(cv.title)}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <li>{l(cv.location)}</li>
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.github} className={linkClass}>
                github.com/iamsouane
              </a>
            </li>
            <li>
              <a href={site.linkedin} className={linkClass}>
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`https://orcid.org/${site.orcid}`} className={linkClass}>
                ORCID {site.orcid}
              </a>
            </li>
          </ul>
          <p className="no-print mt-6">
            <a
              href={l(cv.pdf)}
              download
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 font-semibold text-on-primary hover:bg-primary-hover"
            >
              {t("download")}
            </a>
          </p>
        </div>
        <Image
          src={portrait}
          alt={t("portraitAlt")}
          sizes="128px"
          className="cv-photo size-28 shrink-0 rounded-full object-cover ring-2 ring-primary ring-offset-4 ring-offset-bg sm:size-32 dark:ring-accent"
        />
      </header>

      <div className="enter mt-10 space-y-8" style={{ "--d": 1 } as React.CSSProperties}>
        <Block id="cv-profile" title={t("profile")}>
          <p className="leading-relaxed">{l(cv.profile)}</p>
        </Block>

        <Block id="cv-skills" title={t("skills")}>
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[14rem_1fr]">
            {cv.skills.map((s) => (
              <div key={s.label.fr} className="contents">
                <dt className="font-semibold">{l(s.label)}</dt>
                <dd className="text-ink-muted">{l(s.items)}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="cv-experience" title={t("experience")}>
          <ul className="space-y-6">
            {cv.experience.map((e) => (
              <li key={e.dates.fr} className="cv-item">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-lg font-semibold">
                    {l(e.role)} · {l(e.org)}
                  </h3>
                  <p className="font-mono text-xs text-ink-muted">{l(e.dates)}</p>
                </div>
                <p className="mt-0.5 text-sm italic text-ink-muted">
                  {l(e.context)}
                  {e.link ? (
                    <>
                      {" · "}
                      <a href={e.link.href} className={linkClass}>
                        {e.link.label}
                      </a>
                    </>
                  ) : null}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-primary">
                  {l(e.points).map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="cv-projects" title={t("projects")}>
          <ul className="list-disc space-y-2.5 pl-5 marker:text-primary">
            {cv.projects.map((p) => (
              <li key={p.text.fr} className="cv-item">
                <strong className="font-semibold">{l(p.name)}</strong> : {l(p.text)}
                {p.slug ? (
                  <>
                    {" "}
                    <Link
                      href={{ pathname: "/projets/[slug]", params: { slug: p.slug } }}
                      className={`no-print ${linkClass}`}
                    >
                      {t("caseStudy")}
                    </Link>
                  </>
                ) : null}
                {p.link ? (
                  <>
                    {" "}
                    <a href={p.link.href} className={linkClass}>
                      {p.link.label}
                    </a>
                  </>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="no-print mt-4">
            <Link href="/projets" className={`font-semibold text-primary ${linkClass}`}>
              {t("allProjects")}
            </Link>
          </p>
        </Block>

        <Block id="cv-education" title={t("education")}>
          <ul className="space-y-4">
            {cv.education.map((e) => (
              <li key={e.degree.fr} className="cv-item">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-lg font-semibold">
                    {l(e.degree)} · {l(e.school)}
                  </h3>
                  <p className="font-mono text-xs text-ink-muted">{l(e.dates)}</p>
                </div>
                {e.note ? <p className="mt-1 text-ink-muted">{l(e.note)}</p> : null}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="cv-certifications" title={t("certifications")}>
          <ul className="list-disc space-y-2 pl-5 marker:text-primary">
            {l(cv.certifications).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Block>

        <Block id="cv-languages" title={t("languages")}>
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[14rem_1fr]">
            <dt className="font-semibold">{t("languagesLabel")}</dt>
            <dd className="text-ink-muted">{l(cv.languages)}</dd>
            <dt className="font-semibold">{t("communityLabel")}</dt>
            <dd className="text-ink-muted">{l(cv.community)}</dd>
          </dl>
        </Block>
      </div>
    </article>
  );
}
