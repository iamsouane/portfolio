"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

// Pose le thème avant le premier affichage : pas de flash clair/sombre.
// Clair par défaut pour tout le monde, quel que soit le réglage du système ;
// le sombre ne s'applique que s'il a été choisi avec le bouton (mémorisé).
const themeScript = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}})()`;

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
