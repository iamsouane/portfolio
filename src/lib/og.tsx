import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const CYPRUS = "#004643";
const CYPRUS_LIGHT = "#065F5B";
const SAND = "#F0EDE5";
const AMBER = "#F59E0B";

const font = (file: string) => readFile(join(process.cwd(), "src/assets/fonts", file));

/**
 * Image de partage (1200 x 630), palette Cyprus et Sand.
 * Tous les textes viennent du contenu du site : rien n'est écrit en dur ici.
 */
export async function renderOg({
  eyebrow,
  title,
  subtitle,
  steps,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: string[];
  footer: string;
}) {
  const [display, sans, mono] = await Promise.all([
    font("BricolageGrotesque-Bold.ttf"),
    font("HankenGrotesk-Medium.ttf"),
    font("JetBrainsMono-Medium.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: CYPRUS,
          color: SAND,
          padding: "64px 72px",
          fontFamily: "Hanken",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "JetBrains", fontSize: 22, letterSpacing: 4, color: AMBER }}>
            {eyebrow.toUpperCase()}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontFamily: "Bricolage",
              fontSize: title.length > 26 ? 68 : 84,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 32, lineHeight: 1.35, opacity: 0.92, maxWidth: 980 }}>
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {steps.map((step, i) => (
              <div key={step} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 ? (
                  <div style={{ display: "flex", alignItems: "center", width: 44 }}>
                    <div style={{ display: "flex", width: 44, height: 2, background: SAND, opacity: 0.35 }} />
                    {i === 2 ? (
                      <div
                        style={{
                          display: "flex",
                          position: "absolute",
                          left: 16,
                          width: 12,
                          height: 12,
                          borderRadius: 12,
                          background: AMBER,
                        }}
                      />
                    ) : null}
                  </div>
                ) : null}
                <div
                  style={{
                    display: "flex",
                    padding: "12px 20px",
                    borderRadius: 12,
                    background: CYPRUS_LIGHT,
                    border: "1px solid rgba(240,237,229,0.25)",
                    fontFamily: "JetBrains",
                    fontSize: 20,
                  }}
                >
                  {step}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 34, fontFamily: "JetBrains", fontSize: 22, opacity: 0.8 }}>
            {footer}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Bricolage", data: display, weight: 700, style: "normal" },
        { name: "Hanken", data: sans, weight: 500, style: "normal" },
        { name: "JetBrains", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
