import { getMessages, getTranslations } from "next-intl/server";
import { CountUp } from "./CountUp";

type Figure = { value: string; label: string; source: string };

export async function Figures() {
  const t = await getTranslations("figures");
  const messages = await getMessages();
  const items = (messages.figures as { items: Figure[] }).items;

  return (
    <section
      id="chiffres"
      aria-labelledby="figures-title"
      className="border-t border-line bg-surface-2"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
        <h2 id="figures-title" className="font-display text-2xl font-bold text-primary sm:text-3xl">
          {t("title")}
        </h2>
        <p className="mt-2 max-w-[62ch] text-ink-muted">{t("intro")}</p>

        <ul className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.value} className="border-t-2 border-primary pt-4">
              <p className="font-display text-3xl font-bold tracking-tight">
                <CountUp text={item.value} />
              </p>
              <p className="mt-2 text-sm leading-snug">{item.label}</p>
              <p className="mt-3 font-mono text-[0.7rem] text-ink-muted">
                {t("sourceLabel")} : {item.source}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
