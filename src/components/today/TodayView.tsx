"use client";

import Link from "next/link";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { useNatalChart } from "@/hooks/useNatalChart";
import type { TransitSnapshot } from "@/lib/calc";
import { Panel } from "@/components/ui/Panel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { APP_NAME } from "@/lib/brand";

export function TodayView() {
  const { ready, profile, onboardingComplete } = useAppState();
  const { chart, loading } = useNatalChart(profile);
  const [sky, setSky] = useState<TransitSnapshot | null>(null);
  const [insight, setInsight] = useState<string | null>(null);
  const [insightMode, setInsightMode] = useState<"demo" | "live" | null>(null);
  const [insightLoading, setInsightLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/transits")
      .then((r) => r.json())
      .then((data: TransitSnapshot) => {
        if (!cancelled) setSky(data);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  async function loadInsight() {
    if (!chart) return;
    setInsightLoading(true);
    try {
      const res = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chart, focus: "today" }),
      });
      const data = await res.json();
      setInsight(data.text);
      setInsightMode(data.mode);
    } finally {
      setInsightLoading(false);
    }
  }

  if (!ready) {
    return <p className="ns-muted text-sm">Loading workspace…</p>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="ns-animate-in">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--ns-muted)]">
          {format(new Date(), "EEEE · MMMM d")}
        </p>
        <h1 className="ns-display mt-2 text-4xl text-[var(--ns-navy)] sm:text-5xl">
          {profile ? `Hello, ${profile.displayName}` : `Welcome to ${APP_NAME}`}
        </h1>
        <p className="mt-3 max-w-2xl text-[var(--ns-text-soft)]">
          A quiet dashboard for the sky as it is — and your chart as calculated,
          not invented.
        </p>
      </header>

      {!onboardingComplete || !profile ? (
        <Panel className="ns-animate-in-delay p-6">
          <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Begin with your chart</h2>
          <p className="mt-2 text-sm text-[var(--ns-muted)]">
            Save birth details on this device, or skip straight to the live sky.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/onboarding">
              <Button>Start setup</Button>
            </Link>
            <Link href="/transits">
              <Button variant="soft">Current Transits</Button>
            </Link>
          </div>
        </Panel>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel className="ns-animate-in-delay p-6" strong>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Sky now</h2>
              <p className="mt-1 text-sm text-[var(--ns-muted)]">
                {sky?.dateLabel ?? "Fetching ephemeris…"}
              </p>
            </div>
            <Badge tone="gold">Live calc</Badge>
          </div>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {(sky?.bodies ?? []).slice(0, 8).map((b) => (
              <li key={b.key} className="ns-inset rounded-2xl px-3 py-3 text-sm">
                <span className="font-medium text-[var(--ns-navy)]">{b.label}</span>
                <span className="mt-1 block text-[var(--ns-muted)]">
                  {b.signLabel} · {b.formatted}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <Link href="/transits" className="text-sm text-[var(--ns-navy)] underline-offset-4 hover:underline">
              Open full Current Transits →
            </Link>
          </div>
        </Panel>

        <Panel className="ns-animate-in-delay-2 p-6">
          <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Your anchors</h2>
          {loading ? (
            <p className="mt-4 text-sm text-[var(--ns-muted)]">Calculating natal chart…</p>
          ) : chart ? (
            <div className="mt-4 space-y-3">
              <div className="ns-inset rounded-2xl px-4 py-3">
                <p className="text-xs uppercase tracking-wider text-[var(--ns-muted)]">Sun</p>
                <p className="ns-display text-xl text-[var(--ns-navy)]">{chart.summary.sunSign}</p>
              </div>
              <div className="ns-inset rounded-2xl px-4 py-3">
                <p className="text-xs uppercase tracking-wider text-[var(--ns-muted)]">Moon</p>
                <p className="ns-display text-xl text-[var(--ns-navy)]">{chart.summary.moonSign}</p>
              </div>
              <div className="ns-inset rounded-2xl px-4 py-3">
                <p className="text-xs uppercase tracking-wider text-[var(--ns-muted)]">Rising</p>
                <p className="ns-display text-xl text-[var(--ns-navy)]">
                  {chart.summary.risingSign ?? "Uncertain"}
                </p>
                {!chart.birthTimeKnown ? (
                  <p className="mt-1 text-xs text-[var(--ns-gold)]">Birth time unknown</p>
                ) : null}
              </div>
              <Link href="/chart">
                <Button variant="soft" className="mt-2 w-full">
                  Open birth chart
                </Button>
              </Link>
            </div>
          ) : (
            <p className="mt-4 text-sm text-[var(--ns-muted)]">
              Add a birth profile to see natal anchors here.
            </p>
          )}
        </Panel>
      </div>

      {chart ? (
        <Panel className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Daily note</h2>
              <p className="mt-1 text-sm text-[var(--ns-muted)]">
                Server-side interpretation — demo fallback if no API key.
              </p>
            </div>
            <Button onClick={loadInsight} disabled={insightLoading}>
              {insightLoading ? "Writing…" : insight ? "Refresh" : "Generate"}
            </Button>
          </div>
          {insightMode ? (
            <div className="mt-3">
              <Badge tone={insightMode === "live" ? "navy" : "muted"}>
                {insightMode === "live" ? "Live AI" : "Demo mode"}
              </Badge>
            </div>
          ) : null}
          {insight ? (
            <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[var(--ns-text-soft)]">
              {insight}
            </pre>
          ) : (
            <p className="mt-4 text-sm text-[var(--ns-muted)]">
              Generate a short reading grounded in your calculated placements.
            </p>
          )}
        </Panel>
      ) : null}
    </div>
  );
}
