"use client";

import { useEffect, useRef, useState } from "react";

/** Bouton pause/lecture du pipeline, et pause automatique hors écran. */
export function PipelineControl({
  pauseLabel,
  playLabel,
}: {
  pauseLabel: string;
  playLabel: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const figure = ref.current?.closest<HTMLElement>(".pipeline");
    if (!figure) return;
    const observer = new IntersectionObserver(([entry]) => {
      figure.dataset.offscreen = String(!entry.isIntersecting);
    });
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const figure = ref.current?.closest<HTMLElement>(".pipeline");
    if (figure) figure.dataset.paused = String(paused);
  }, [paused]);

  const label = paused ? playLabel : pauseLabel;

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => setPaused((p) => !p)}
      aria-label={label}
      title={label}
      className="pipeline-control inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:bg-surface-2"
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
        {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
      </svg>
    </button>
  );
}
