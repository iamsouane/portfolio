import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import type { Locale } from "@/i18n/routing";

/**
 * Un projet = un fichier `content/projects/<slug>.mdx`.
 * Tout est dans le frontmatter, en français et en anglais, validé ici.
 * Sans bloc `detail`, le projet n'a qu'une carte ; avec, il a aussi sa fiche.
 */
const text = z.object({ fr: z.string().min(1), en: z.string().min(1) });
const paragraphs = z.object({
  fr: z.array(z.string().min(1)).min(1),
  en: z.array(z.string().min(1)).min(1),
});
const url = z.url().refine((u) => u.startsWith("https://"), "Lien https attendu");

const detailSchema = z.object({
  problem: paragraphs,
  solution: paragraphs,
  role: paragraphs,
  // Méthode de travail (outils, usage de l'IA) : une phrase courte.
  method: text.optional(),
  pipeline: z
    .array(z.object({ kind: text, name: text, note: text, flow: text.optional() }))
    .optional(),
  // Résultats chiffrés : chacun cite le fichier d'où il vient.
  results: z.array(z.object({ value: text, label: text, source: z.string().min(1) })).optional(),
  figures: z
    .array(
      z.object({
        src: z.string().startsWith("/"),
        width: z.number().int().positive(),
        height: z.number().int().positive(),
        alt: text,
        caption: text,
        // Traduction des libellés d'une figure restée en français.
        labels: z.object({ en: z.string().min(1) }).optional(),
      }),
    )
    .optional(),
  limits: paragraphs.optional(),
});

const projectSchema = z
  .object({
    order: z.number(),
    featured: z.boolean().default(false),
    category: z.enum(["data", "fullstack", "distributed"]),
    // done : abouti, en vitrine · in-progress : à terminer · planned : à venir
    // course : travail de cours, listé à part dans « Travaux de cours ».
    status: z.enum(["done", "in-progress", "planned", "course"]),
    title: text,
    summary: text,
    period: text.optional(),
    context: text.optional(),
    team: text.optional(),
    stack: z.array(z.string().min(1)).min(1),
    links: z.object({ github: url.optional(), demo: url.optional() }).optional(),
    linksNote: text.optional(),
    // Ce qui reste à faire, affiché sur la carte d'un projet en cours.
    todo: text.optional(),
    detail: detailSchema.optional(),
  })
  // Règle du projet : une carte « À venir » ne montre aucun résultat.
  .refine((p) => p.status !== "planned" || !p.detail?.results, {
    message: "Un projet à venir ne peut pas afficher de résultats",
  })
  .refine((p) => p.status !== "in-progress" || p.todo, {
    message: "Un projet en cours doit dire ce qui reste à faire (todo)",
  });

export type Project = z.infer<typeof projectSchema> & { slug: string };
export type Category = Project["category"];
export type Status = Project["status"];

const DIR = path.join(process.cwd(), "content", "projects");

let cache: Project[] | undefined;

export function getProjects(): Project[] {
  // En développement, on relit les fichiers à chaque appel pour voir les modifications.
  if (process.env.NODE_ENV !== "production") cache = undefined;
  cache ??= fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const parsed = projectSchema.safeParse(matter.read(path.join(DIR, file)).data);
      if (!parsed.success) {
        throw new Error(`content/projects/${file} : ${z.prettifyError(parsed.error)}`);
      }
      return { slug, ...parsed.data };
    })
    .sort((a, b) => a.order - b.order);
  return cache;
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function localize<T>(value: { fr: T; en: T }, locale: string): T {
  return value[locale as Locale] ?? value.fr;
}
