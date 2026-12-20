"use client";

import { useEffect, useRef } from "react";

const NUMBER = /\d+(?:[\u00a0 .,]\d+)*/g;
const DURATION = 1100;

/** Réécrit `value` chiffre par chiffre dans le gabarit du nombre final (mêmes séparateurs). */
function format(value: number, template: string): string {
  const slots = template.replace(/\D/g, "").length;
  // Décimal : « 7,7 » ou « 0,750 ». Sinon le séparateur est celui des milliers.
  const decimalAt = template.search(/^0[.,]\d+$/) === 0 ? 1 : template.search(/[.,]\d{1,2}$/);
  const decimals = decimalAt >= 0 ? template.length - decimalAt - 1 : 0;
  const digits = String(value).padStart(decimals + 1, "0").slice(-slots);
  let out = "";
  let d = digits.length - 1;
  for (let i = template.length - 1; i >= 0 && d >= 0; i--) {
    out = (/\d/.test(template[i]) ? digits[d--] : template[i]) + out;
  }
  return out;
}

/**
 * Affiche `text` tel quel (rendu serveur, sans JS, mouvement réduit), puis fait
 * défiler ses nombres de 0 à leur valeur quand l'élément entre dans l'écran.
 */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = (text.match(NUMBER) ?? []).map((t) => Number(t.replace(/\D/g, "")));
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          let n = 0;
          el.textContent = text.replace(NUMBER, (token) =>
            p === 1 ? token : format(Math.round(targets[n++] * eased), token),
          );
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = text;
    };
  }, [text]);

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
