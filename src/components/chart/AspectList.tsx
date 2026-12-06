import type { Aspect } from "@/lib/calc";

export function AspectList({ aspects }: { aspects: Aspect[] }) {
  if (!aspects.length) {
    return (
      <p className="text-sm text-[var(--ns-muted)]">No major aspects in orb.</p>
    );
  }
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {aspects.slice(0, 24).map((a, i) => (
        <li
          key={`${a.point1}-${a.type}-${a.point2}-${i}`}
          className="ns-inset rounded-2xl px-3 py-3 text-sm"
        >
          <p className="font-medium capitalize text-[var(--ns-navy)]">
            {a.point1.replace(/^t-|^n-/, "")} {a.label.includes("natal") ? "" : a.type}{" "}
            {a.point2.replace(/^t-|^n-/, "")}
          </p>
          <p className="mt-1 text-xs text-[var(--ns-muted)]">
            {a.label.includes("natal") ? a.label : a.label} · orb {a.orb}°
          </p>
        </li>
      ))}
    </ul>
  );
}
