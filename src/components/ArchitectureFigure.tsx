"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Schéma d'architecture des fiches. Immobile au repos : il s'anime au survol
 * et au focus (CSS), et, sur écran tactile, quand on le touche (un second
 * toucher l'arrête). Hors écran, il s'arrête de lui-même.
 */
export function ArchitectureFigure({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const figure = ref.current;
    if (!figure || !active) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setActive(false);
    });
    observer.observe(figure);
    return () => observer.disconnect();
  }, [active]);

  return (
    <figure
      ref={ref}
      tabIndex={0}
      data-trigger="hover"
      data-active={active ? "true" : undefined}
      aria-label={label}
      className={className}
      onPointerUp={(e) => {
        if (e.pointerType === "touch" || e.pointerType === "pen") setActive((a) => !a);
      }}
    >
      {children}
    </figure>
  );
}
