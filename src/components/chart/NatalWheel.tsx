"use client";

import type { NatalChartResult } from "@/lib/calc";

const SIGN_GLYPHS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
const SIGN_KEYS = [
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
  "capricorn",
  "aquarius",
  "pisces",
];

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export function NatalWheel({
  chart,
  className = "",
}: {
  chart: NatalChartResult;
  className?: string;
}) {
  const size = 420;
  const cx = size / 2;
  const cy = size / 2;
  const outer = 195;
  const inner = 145;
  const planetR = 120;

  // Rotate so Ascendant sits on the left (standard chart orientation) when known
  const ascLong = chart.birthTimeKnown
    ? chart.angles.find((a) => a.key === "ascendant")?.longitude ?? 0
    : 0;
  const toChartDeg = (longitude: number) => (ascLong - longitude + 180 + 360) % 360;

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-auto w-full max-w-[480px]"
        role="img"
        aria-label="Natal chart wheel"
      >
        <defs>
          <radialGradient id="wheelGlow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
            <stop offset="100%" stopColor="rgba(228,230,235,0.2)" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={outer} fill="url(#wheelGlow)" stroke="rgba(28,42,61,0.18)" strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r={inner} fill="rgba(255,255,255,0.35)" stroke="rgba(28,42,61,0.12)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={78} fill="none" stroke="rgba(184,147,90,0.35)" strokeWidth="1" strokeDasharray="3 5" />

        {SIGN_KEYS.map((key, i) => {
          const start = toChartDeg(i * 30);
          const mid = start + 15;
          const a = polar(cx, cy, outer, start);
          const label = polar(cx, cy, (outer + inner) / 2, mid);
          return (
            <g key={key}>
              <line
                x1={cx}
                y1={cy}
                x2={a.x}
                y2={a.y}
                stroke="rgba(28,42,61,0.1)"
                strokeWidth="1"
              />
              <text
                x={label.x}
                y={label.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="rgba(106,120,140,0.85)"
                fontSize="13"
              >
                {SIGN_GLYPHS[i]}
              </text>
            </g>
          );
        })}

        {chart.birthTimeKnown &&
          chart.houses.map((h) => {
            const deg = toChartDeg(h.longitude);
            const p = polar(cx, cy, inner, deg);
            return (
              <line
                key={h.id}
                x1={cx}
                y1={cy}
                x2={p.x}
                y2={p.y}
                stroke={h.id === 1 ? "rgba(28,42,61,0.55)" : "rgba(28,42,61,0.18)"}
                strokeWidth={h.id === 1 || h.id === 10 ? 1.6 : 1}
              />
            );
          })}

        {chart.bodies.map((b, idx) => {
          const deg = toChartDeg(b.longitude);
          const p = polar(cx, cy, planetR - (idx % 3) * 10, deg);
          return (
            <g key={b.key}>
              <circle
                cx={p.x}
                cy={p.y}
                r={11}
                fill="rgba(255,255,255,0.9)"
                stroke="rgba(28,42,61,0.35)"
                strokeWidth="1"
              />
              <text
                x={p.x}
                y={p.y + 0.5}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="8"
                fill="#1c2a3d"
                fontWeight="600"
              >
                {b.label.slice(0, 2)}
              </text>
            </g>
          );
        })}

        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          className="ns-display"
          fill="#1c2a3d"
          fontSize="16"
        >
          {chart.summary.sunSign}
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          fill="#6a788c"
          fontSize="11"
        >
          Sun · Moon {chart.summary.moonSign}
        </text>
      </svg>
      {chart.housesUncertain ? (
        <p className="mt-3 max-w-sm text-center text-xs text-[var(--ns-gold)]">
          Ascendant & houses uncertain — birth time unknown. Wheel shows planetary
          signs only; angles are not asserted.
        </p>
      ) : null}
    </div>
  );
}
