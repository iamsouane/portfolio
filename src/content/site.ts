/**
 * Coordonnées publiques. Règle : jamais de numéro de téléphone ici.
 * L'ORCID ne s'affiche que sur la page /cv.
 */
export const site = {
  // Adresse publique du site : sert aux URL canoniques, au sitemap et aux images de partage.
  // NEXT_PUBLIC_SITE_URL permet de tester une autre adresse (prévisualisation, mesure locale).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-iamsouane.vercel.app",
  name: "Serigne Ismaïla Souane",
  shortName: "S. I. Souane",
  email: "ismailasouane08@gmail.com",
  github: "https://github.com/iamsouane",
  linkedin:
    "https://www.linkedin.com/in/serigne-isma%C3%AFla-souane-b78b04392",
  orcid: "0009-0001-2736-626X",
} as const;
