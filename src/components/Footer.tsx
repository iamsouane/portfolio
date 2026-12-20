import { getTranslations } from "next-intl/server";
import { site } from "@/content/site";

export async function Footer() {
  const t = await getTranslations("footer");
  const linkClass =
    "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary";

  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-10 sm:px-8">
        <h2 className="font-display text-xl font-bold text-primary">{t("contact")}</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-1">
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
          </li>
          <li>
            <a href={site.github} className={linkClass}>
              GitHub
            </a>
          </li>
          <li>
            <a href={site.linkedin} className={linkClass}>
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
