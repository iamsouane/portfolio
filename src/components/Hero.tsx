import Image from "next/image";
import { getTranslations } from "next-intl/server";
import portrait from "@/assets/portrait.webp";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { Pipeline } from "./Pipeline";

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;

export async function Hero() {
  const t = await getTranslations("hero");
  const outline =
    "inline-flex min-h-11 items-center rounded-full border border-primary px-6 font-semibold text-primary hover:bg-surface-2";

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto w-full max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-14"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-12">
        <div className="order-2 lg:order-1 lg:shrink-0">
          <p className="enter font-mono text-xs uppercase tracking-wider text-ink-muted" style={delay(0)}>
            {t("eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="enter mt-4 font-display text-[clamp(2.6rem,8vw,4rem)] font-bold lg:whitespace-nowrap lg:text-[clamp(4rem,6.4vw,5.5rem)] leading-[0.95] tracking-tight text-primary"
            style={delay(0)}
          >
            {site.name}
          </h1>
          <p
            className="enter mt-5 max-w-2xl font-display text-xl font-medium leading-snug sm:text-2xl"
            style={delay(1)}
          >
            {t("role")}
          </p>
          <p
            className="enter mt-4 max-w-[62ch] text-base leading-relaxed text-ink-muted sm:text-lg"
            style={delay(2)}
          >
            {t("lead")}
          </p>

          <ul className="enter mt-8 flex flex-wrap items-center gap-3" style={delay(3)}>
            <li>
              <Link
                href="/projets"
                className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 font-semibold text-on-primary hover:bg-primary-hover"
              >
                {t("projects")}
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={outline}>
                {t("contact")}
              </a>
            </li>
            <li>
              <a href={site.github} className={outline}>
                {t("github")}
              </a>
            </li>
            <li>
              <a href={site.linkedin} className={outline}>
                {t("linkedin")}
              </a>
            </li>
          </ul>
        </div>

        <Image
          src={portrait}
          alt={t("portraitAlt")}
          priority
          sizes="(min-width: 64rem) 152px, 80px"
          className="enter order-1 size-20 shrink-0 rounded-full object-cover ring-2 ring-primary ring-offset-4 ring-offset-bg lg:order-2 lg:mt-9 lg:size-38 dark:ring-accent"
          style={delay(0)}
        />
      </div>

      <Pipeline />
    </section>
  );
}
