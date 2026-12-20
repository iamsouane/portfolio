"use client";

import { useParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** Liens FR / EN vers la page courante dans l'autre langue. */
export function LocaleSwitch({ locale, label }: { locale: string; label: string }) {
  const pathname = usePathname();
  const params = useParams();

  return (
    <nav aria-label={label}>
      <ul className="flex items-center font-mono text-xs uppercase">
        {routing.locales.map((l) => (
          <li key={l}>
            <Link
              // @ts-expect-error -- pathname et params viennent de la route courante, donc ils vont ensemble.
              href={{ pathname, params }}
              locale={l}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded text-ink-muted hover:text-ink aria-[current]:font-bold aria-[current]:text-primary aria-[current]:underline aria-[current]:underline-offset-4"
            >
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
