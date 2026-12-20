import { getMessages, getTranslations } from "next-intl/server";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Serigne Ismaïla Souane · Portfolio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const messages = (await getMessages({ locale })) as unknown as {
    pipeline: { stages: { kind: string }[] };
  };

  return renderOg({
    eyebrow: "Portfolio",
    title: site.name,
    subtitle: t("role"),
    steps: messages.pipeline.stages.map((s) => s.kind),
    footer: new URL(site.url).host,
  });
}
