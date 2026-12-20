import { CountUp } from "./CountUp";

export type DiagramStage = {
  kind: string;
  name: string;
  note: string;
  flow?: string;
  rejects?: string[];
};

// Deux paquets par lien, à une demi-période d'écart (voir --flow-period dans globals.css).
const PACKETS = [0, 1];

/**
 * Étapes d'un pipeline reliées par des flux animés.
 * - `wide` : à l'horizontale sur grand écran (hero) ; sinon toujours à la verticale (fiches).
 */
export function PipelineDiagram({
  stages,
  rejectsLabel,
  wide = false,
}: {
  stages: DiagramStage[];
  rejectsLabel?: string;
  wide?: boolean;
}) {
  const w = (classes: string) => (wide ? classes : "");

  return (
    <ol
      data-wide={wide ? "true" : undefined}
      className={`flex flex-col ${w("xl:grid xl:items-center xl:grid-cols-[1fr_6.25rem_1fr_6.25rem_1fr_6.25rem_1fr_6.25rem_1fr]")}`}
    >
      {stages.map((stage, i) => (
        <li
          key={stage.name}
          className={`flex flex-col ${w("xl:contents")}`}
          style={{ "--i": i } as React.CSSProperties}
        >
          {stage.flow ? (
            <div className="relative flex items-center gap-3">
              <span aria-hidden="true" className={`flow block h-12 w-6 shrink-0 ${w("xl:h-3 xl:w-full")}`}>
                {PACKETS.map((k) => (
                  <span key={k} className="runner" style={{ "--k": k } as React.CSSProperties} />
                ))}
              </span>
              <span
                className={`font-mono text-[0.7rem] leading-tight text-accent-ink ${w("xl:absolute xl:inset-x-0 xl:bottom-[calc(50%+0.75rem)] xl:px-0.5 xl:text-center")}`}
              >
                <CountUp text={stage.flow} />
              </span>
            </div>
          ) : i > 0 ? (
            <span aria-hidden="true" className="flow block h-8 w-6 shrink-0">
              {PACKETS.map((k) => (
                <span key={k} className="runner" style={{ "--k": k } as React.CSSProperties} />
              ))}
            </span>
          ) : null}

          <div
            className={`stage relative flex flex-col rounded-xl border border-line bg-bg p-4 ${w("xl:min-w-0 xl:p-3.5")} ${i > 0 ? "stage-lit" : ""}`}
          >
            <p
              className={`font-mono text-[0.7rem] uppercase tracking-wider text-ink-muted ${w("xl:tracking-normal")}`}
            >
              {stage.kind}
            </p>
            <p className="mt-2 font-display text-base font-semibold leading-tight">{stage.name}</p>
            <p className="mt-1.5 text-sm leading-snug text-ink-muted">{stage.note}</p>
            {stage.rejects ? (
              <div className="mt-3 border-t border-dashed border-line pt-3">
                <p
                  className={`font-mono text-[0.65rem] uppercase tracking-wider text-ink-muted ${w("xl:tracking-normal")}`}
                >
                  {rejectsLabel}
                </p>
                <ul className="mt-1 font-mono text-[0.7rem] leading-relaxed">
                  {stage.rejects.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
