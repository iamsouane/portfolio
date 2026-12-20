import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { site } from "@/content/site";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";

export async function Header({ locale }: { locale: string }) {
  const t = await getTranslations();

  return (
    <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 px-5 py-5 sm:px-8">
      <Link
        href="/"
        className="font-display text-lg font-semibold tracking-tight text-primary"
      >
        {site.shortName}
        {/* Le nom accessible reprend le texte visible, puis précise la destination. */}
        <span className="sr-only">, {t("header.home")}</span>
      </Link>

      <div className="flex items-center gap-2">
        <nav aria-label={t("nav.label")}>
          <ul className="flex items-center">
            <li>
              <Link
                href="/projets"
                className="inline-flex min-h-11 items-center rounded px-3 font-medium text-ink hover:text-primary hover:underline hover:underline-offset-4"
              >
                {t("nav.projects")}
              </Link>
            </li>
            <li>
              <Link
                href="/cv"
                className="inline-flex min-h-11 items-center rounded px-3 font-medium text-ink hover:text-primary hover:underline hover:underline-offset-4"
              >
                {t("nav.cv")}
              </Link>
            </li>
          </ul>
        </nav>
        <LocaleSwitch locale={locale} label={t("header.language")} />
        <ThemeToggle label={t("header.themeToggle")} />
      </div>
    </header>
  );
}
