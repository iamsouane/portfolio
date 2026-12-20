import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <section
      aria-labelledby="not-found-title"
      className="mx-auto w-full max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-accent-ink">{t("code")}</p>
      <h1
        id="not-found-title"
        className="mt-3 font-display text-[clamp(2.2rem,6vw,3.6rem)] font-bold leading-none tracking-tight text-primary"
      >
        {t("title")}
      </h1>
      <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-muted sm:text-lg">
        {t("text")}
      </p>
      <p className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-on-primary hover:bg-primary-hover"
        >
          {t("home")}
        </Link>
        <Link
          href="/projets"
          className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold text-ink hover:bg-surface-2"
        >
          {t("projects")}
        </Link>
      </p>
    </section>
  );
}
