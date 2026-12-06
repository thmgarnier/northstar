import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: "muted" | "gold" | "navy" | "warn";
}) {
  const tones = {
    muted: "bg-white/50 text-[var(--ns-muted)]",
    gold: "bg-[var(--ns-gold-soft)] text-[var(--ns-gold)]",
    navy: "bg-[var(--ns-navy)] text-white",
    warn: "bg-[#f3e4c8] text-[#7a5a28]",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
