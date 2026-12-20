import { getMessages, getTranslations } from "next-intl/server";
import { PipelineControl } from "./PipelineControl";
import { PipelineDiagram, type DiagramStage } from "./PipelineDiagram";

/** Pipeline du hero : la chaîne Olist streaming, avec ses chiffres mesurés. */
export async function Pipeline() {
  const t = await getTranslations("pipeline");
  const messages = await getMessages();
  const stages = (messages.pipeline as { stages: DiagramStage[] }).stages;

  return (
    <figure
      id="pipeline"
      style={{ "--d": 4 } as React.CSSProperties}
      className="pipeline enter mt-14 rounded-2xl border border-line bg-surface p-5 sm:p-7"
    >
      <figcaption className="mb-7 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div>
          <p className="font-display text-lg font-semibold">{t("title")}</p>
          <p className="mt-1 text-sm text-ink-muted">{t("caption")}</p>
        </div>
        <PipelineControl pauseLabel={t("pause")} playLabel={t("play")} />
      </figcaption>

      <PipelineDiagram stages={stages} rejectsLabel={t("rejectsLabel")} wide />
    </figure>
  );
}
