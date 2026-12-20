# Portfolio de Serigne Ismaïla Souane

Code du site [portfolio-iamsouane.vercel.app](https://portfolio-iamsouane.vercel.app) : développeur full-stack junior orienté Data Engineering, en Master 2 Systèmes d'Information à l'Université Alioune Diop de Bambey.

## Principes

- **Vraies données uniquement** : chaque chiffre affiché cite le fichier dont il vient, dans le dépôt du projet concerné.
- **Seuls les projets aboutis sont en vitrine** ; les autres sont rangés dans « En cours », « À venir » ou « Travaux de cours ».
- Français par défaut, anglais en second ; thème clair et sombre ; animations coupées sous `prefers-reduced-motion`.

## Stack

Next.js (App Router, génération statique), React, TypeScript strict, Tailwind CSS 4, next-intl, Zod.
Les animations sont en CSS, sans librairie.

## Lancer en local

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build          # build de production
pnpm lint
```

Node 20 ou plus récent, pnpm 12.

## Organisation

| Dossier | Contenu |
|---|---|
| `content/projects/` | Un fichier par projet : tout est dans le frontmatter, en français et en anglais, validé par Zod (`src/content/projects.ts`). |
| `messages/` | Textes de l'interface, `fr.json` et `en.json`. |
| `src/content/` | Coordonnées publiques (`site.ts`) et contenu du CV (`cv.ts`). |
| `src/app/[locale]/` | Pages : accueil, projets, fiches, CV, 404. |
| `src/lib/` | Métadonnées (canonical, hreflang, Open Graph) et image de partage. |
| `scripts/cv-pdf.sh` | Génère les PDF du CV à partir de la page `/cv`. |

Ajouter un projet revient à ajouter un fichier dans `content/projects/`. Son `status` décide de sa place : `done` (publié), `in-progress` (avec un champ `todo`), `planned` ou `course`.

## Licence

Le code est sous licence [MIT](LICENSE). Les textes, la photo et le CV ne sont pas réutilisables sans accord.
