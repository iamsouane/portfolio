"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";

export type ProjectCard = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  categoryLabel: string;
  status: string;
  statusLabel?: string;
  team?: string;
  todo?: string;
  stack: string[];
  hasCase: boolean;
  github?: string;
  demo?: string;
};

export type Filter = { id: string; label: string; kind: "status" | "category" };

export function ProjectGrid({
  projects,
  filters,
  labels,
}: {
  projects: ProjectCard[];
  filters: Filter[];
  labels: {
    filter: string;
    openCase: string;
    github: string;
    demo: string;
    todo: string;
    counts: Record<string, string>;
  };
}) {
  // Par défaut, seuls les projets aboutis (« Publiés ») sont affichés.
  const [active, setActive] = useState(filters[0]?.id ?? "done");
  const kind = filters.find((f) => f.id === active)?.kind;
  const matches = (p: ProjectCard) => (kind === "status" ? p.status === active : p.category === active);
  const visible = projects.filter(matches);

  return (
    <>
      <div role="group" aria-label={labels.filter} className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-medium text-ink hover:bg-surface-2 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-primary"
          >
            {f.label}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-5 font-mono text-xs text-ink-muted">
        {labels.counts[active]}
      </p>

      <ul className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p) => (
          <li
            key={p.slug}
            className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-primary"
          >
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted">
              {p.categoryLabel}
              {p.statusLabel ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 normal-case tracking-normal text-accent-ink">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                  {p.statusLabel}
                </span>
              ) : null}
            </p>
            <h2 className="mt-3 font-display text-xl font-semibold leading-tight text-primary">
              {p.hasCase ? (
                <Link
                  href={{ pathname: "/projets/[slug]", params: { slug: p.slug } }}
                  className="hover:underline hover:underline-offset-4"
                >
                  {p.title}
                </Link>
              ) : (
                p.title
              )}
            </h2>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">{p.summary}</p>
            {p.team ? <p className="mt-3 text-sm font-medium">{p.team}</p> : null}
            {p.todo ? (
              <p className="mt-3 border-l-2 border-accent pl-3 text-sm leading-relaxed">
                <span className="font-semibold">{labels.todo}</span>{" "}
                {p.todo}
              </p>
            ) : null}

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="rounded bg-surface-2 px-2 py-1 font-mono text-[0.7rem]">
                  {s}
                </li>
              ))}
            </ul>

            {p.hasCase || p.github || p.demo ? (
              <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-5 text-sm font-semibold text-primary">
                {p.hasCase ? (
                  <Link
                    href={{ pathname: "/projets/[slug]", params: { slug: p.slug } }}
                    aria-label={`${labels.openCase} : ${p.title}`}
                    className="inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    {labels.openCase}
                  </Link>
                ) : null}
                {p.github ? (
                  <a
                    href={p.github}
                    aria-label={`${labels.github} : ${p.title}`}
                    className="inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    {labels.github}
                  </a>
                ) : null}
                {p.demo ? (
                  <a
                    href={p.demo}
                    aria-label={`${labels.demo} : ${p.title}`}
                    className="inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    {labels.demo}
                  </a>
                ) : null}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </>
  );
}
