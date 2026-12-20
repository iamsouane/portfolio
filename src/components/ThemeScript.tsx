"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

// Pose le thème avant le premier affichage : pas de flash clair/sombre.
// Le choix fait avec le bouton (mémorisé) passe avant le réglage de l'appareil.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

/**
 * Le script n'est inséré que dans le HTML servi, une seule fois :
 * l'attribut posé sur <html> reste valable pendant les navigations.
 */
export function ThemeScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
  });

  return null;
}
