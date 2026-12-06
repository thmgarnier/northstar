"use client";

import Link from "next/link";
import { useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { useNatalChart } from "@/hooks/useNatalChart";
import { NatalWheel } from "./NatalWheel";
import { PlanetList } from "./PlanetList";
import { AspectList } from "./AspectList";
import { Panel } from "@/components/ui/Panel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function ChartView() {
  const { ready, profile } = useAppState();
  const { chart, loading, error } = useNatalChart(profile);
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [mode, setMode] = useState<"demo" | "live" | null>(null);
  const [busy, setBusy] = useState(false);

  async function interpret() {
    if (!chart) return;
    setBusy(true);
    try {
      const res = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chart, focus: "overview" }),
      });
      const data = await res.json();
      setInterpretation(data.text);
      setMode(data.mode);
    } finally {
      setBusy(false);
    }
  }

  if (!ready) return <p className="text-sm text-[var(--ns-muted)]">Loading…</p>;

  if (!profile) {
    return (
      <Panel className="mx-auto max-w-lg p-8 text-center">
        <h1 className="ns-display text-3xl text-[var(--ns-navy)]">Birth Chart</h1>
        <p className="mt-3 text-sm text-[var(--ns-muted)]">
          Save birth details to calculate your natal chart with a real ephemeris.
        </p>
        <Link href="/onboarding" className="mt-6 inline-block">
          <Button>Set up profile</Button>
        </Link>
      </Panel>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="ns-animate-in">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="ns-display text-4xl text-[var(--ns-navy)]">Birth Chart</h1>
          {chart?.housesUncertain ? <Badge tone="warn">Houses uncertain</Badge> : null}
        </div>
        <p className="mt-2 text-[var(--ns-text-soft)]">
          {profile.displayName} · {profile.birthDate}
          {profile.birthTimeKnown && profile.birthTime ? ` · ${profile.birthTime}` : " · time unknown"}
          {" · "}
          {profile.birthPlaceLabel}
        </p>
      </header>

      {loading ? (
        <p className="text-sm text-[var(--ns-muted)]">Calculating from ephemeris…</p>
      ) : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}

      {chart ? (
        <>
          <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Panel className="ns-animate-in-delay flex min-h-[28rem] items-center justify-center p-4 sm:p-6" strong>
              <NatalWheel chart={chart} className="w-full max-w-[480px]" />
            </Panel>
            <Panel className="ns-animate-in-delay-2 p-6" id="planets">
              <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Planets</h2>
              <div className="mt-4">
                <PlanetList bodies={chart.bodies} housesUncertain={chart.housesUncertain} />
              </div>
            </Panel>
          </div>

          {chart.uncertaintyNote ? (
            <Panel className="border border-[rgba(184,147,90,0.35)] p-5">
              <p className="text-sm text-[#7a5a28]">{chart.uncertaintyNote}</p>
            </Panel>
          ) : null}

          <Panel className="p-6" id="aspects">
            <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Major aspects</h2>
            <div className="mt-4">
              <AspectList aspects={chart.aspects} />
            </div>
          </Panel>

          <Panel className="p-6" id="interpret">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Interpretation</h2>
                <p className="mt-1 text-sm text-[var(--ns-muted)]">
                  Replaceable server integration · never invents positions
                </p>
              </div>
              <Button onClick={interpret} disabled={busy}>
                {busy ? "Writing…" : "Interpret chart"}
              </Button>
            </div>
            {mode ? (
              <div className="mt-3">
                <Badge tone={mode === "live" ? "navy" : "muted"}>
                  {mode === "live" ? "Live AI" : "Demo mode"}
                </Badge>
              </div>
            ) : null}
            {interpretation ? (
              <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[var(--ns-text-soft)]">
                {interpretation}
              </pre>
            ) : null}
          </Panel>
        </>
      ) : null}
    </div>
  );
}
