import type { ChartPoint } from "@/lib/calc";
import { Badge } from "@/components/ui/Badge";

export function PlanetList({
  bodies,
  housesUncertain,
  hideHouses = false,
}: {
  bodies: ChartPoint[];
  housesUncertain?: boolean;
  hideHouses?: boolean;
}) {
  return (
    <ul className="divide-y divide-[rgba(40,50,70,0.06)]">
      {bodies.map((b) => (
        <li
          key={b.key}
          className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
        >
          <div>
            <p className="font-medium text-[var(--ns-navy)]">{b.label}</p>
            <p className="text-sm text-[var(--ns-muted)]">
              {b.signLabel} · {b.formatted}
              {b.retrograde ? " · Rx" : ""}
            </p>
          </div>
          {hideHouses ? null : housesUncertain ? (
            <Badge tone="warn">House uncertain</Badge>
          ) : b.house != null ? (
            <Badge tone="muted">House {b.house}</Badge>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
