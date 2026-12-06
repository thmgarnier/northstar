"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "soft" | "danger";

const styles: Record<Variant, string> = {
  primary:
    "bg-[var(--ns-navy)] text-white hover:bg-[var(--ns-navy-soft)] shadow-[var(--ns-shadow-out)]",
  ghost:
    "bg-transparent text-[var(--ns-text-soft)] hover:bg-white/40 border border-transparent",
  soft: "ns-frost text-[var(--ns-navy)] hover:bg-white/70",
  danger: "bg-[#8b3a3a] text-white hover:bg-[#7a3030]",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium transition disabled:opacity-50 disabled:pointer-events-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ns-navy)] ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
