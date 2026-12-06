import type { ReactNode } from "react";

export function Panel({
  children,
  className = "",
  strong = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`${strong ? "ns-frost-strong" : "ns-frost"} rounded-[1.75rem] ${className}`}
    >
      {children}
    </section>
  );
}
