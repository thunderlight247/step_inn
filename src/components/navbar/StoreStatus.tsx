"use client";
import { useStoreStatus } from "@/hooks/useStoreStatus";

/** Compact Open/Closed indicator based on Step Inn's hours in Africa/Accra time. */
export default function StoreStatus({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const status = useStoreStatus();
  const muted = tone === "dark" ? "text-neutral-400" : "text-neutral-500";
  const strong = tone === "dark" ? "text-neutral-50" : "text-neutral-900";

  if (!status) {
    return (
      <span className={`inline-flex items-center gap-2 text-xs ${muted}`} aria-hidden>
        <span className="h-2 w-2 rounded-full bg-neutral-500" />
        Checking hours…
      </span>
    );
  }

  const dot = status.isOpen
    ? status.closingSoon
      ? "bg-amber-400"
      : "bg-emerald-400"
    : "bg-neutral-500";

  return (
    <span className="inline-flex items-center gap-2 text-xs" role="status" aria-live="polite">
      <span className="relative flex h-2 w-2">
        {status.isOpen && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${dot}`}
          />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
      </span>
      <span className={`font-semibold ${strong}`}>{status.label}</span>
      <span className={muted}>· {status.detail}</span>
    </span>
  );
}
