"use client";
import { useEffect, useRef, useState } from "react";

type VantaEffect = { destroy: () => void };

/**
 * Vanta NET background — hero only. Neutral-tuned, loaded client-side,
 * destroyed on unmount. Falls back to a static neutral texture for
 * reduced-motion, small screens and data-saver connections.
 */
export default function VantaBackground({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
    );
    if (reduce || small || saveData) return;

    let effect: VantaEffect | undefined;
    let cancelled = false;

    (async () => {
      try {
        const THREE = await import("three");
        const NET = (await import("vanta/dist/vanta.net.min")).default;
        if (cancelled || !ref.current) return;
        effect = NET({
          el: ref.current,
          THREE,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0xa3a3a3, // neutral-400
          backgroundColor: 0xf5f5f5, // neutral-100
          points: 8,
          maxDistance: 20,
          spacing: 18,
          showDots: true,
        });
        setActive(true);
      } catch {
        // WebGL unavailable — static fallback stays visible
      }
    })();

    return () => {
      cancelled = true;
      effect?.destroy();
    };
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Static fallback */}
      <div
        className={`absolute inset-0 bg-neutral-100 transition-opacity duration-700 ${active ? "opacity-0" : "opacity-100"}`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(163 163 163 / 0.35) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <div ref={ref} className="pointer-events-auto absolute inset-0" />
      {/* Readability wash */}
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-50 via-neutral-50/85 to-neutral-50/20 lg:via-neutral-50/90 lg:to-neutral-50/70" />
    </div>
  );
}
