"use client";

import { useEffect, useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { profileToBirthInput } from "@/lib/profile-to-birth";
import type { TransitSnapshot } from "@/lib/calc";
import { Panel } from "@/components/ui/Panel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AspectList } from "@/components/chart/AspectList";
import { PlanetList } from "@/components/chart/PlanetList";

export function TransitsView() {
  const { ready, profile } = useAppState();
  const [sky, setSky] = useState<TransitSnapshot | null>(null);
  const [withNatal, setWithNatal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load(includeNatal: boolean) {
    setLoading(true);
    setError(null);
    try {
      let res: Response;
      if (includeNatal && profile) {
        const input = profileToBirthInput(profile);
        res = await fetch("/api/transits", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            latitude: profile.latitude,
            longitude: profile.longitude,
            natal: { ...input, birthTimeKnown: profile.birthTimeKnown },
          }),
        });
      } else {
        res = await fetch("/api/transits");
      }
      if (!res.ok) throw new Error("Failed to load transits");
      setSky(await res.json());
      setWithNatal(includeNatal && Boolean(profile));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!ready) return;
    void load(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="ns-animate-in">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="ns-display text-4xl text-[var(--ns-navy)]">Current Transits</h1>
          <Badge tone="gold">Standalone</Badge>
        </div>
        <p className="mt-3 max-w-2xl text-[var(--ns-text-soft)]">
          Planetary positions for this moment from a real ephemeris. Works with or
          without birth data — no onboarding required.
        </p>
      </header>

      <Panel className="ns-animate-in-delay flex flex-wrap items-center gap-3 p-4">
        <Button variant={!withNatal ? "primary" : "soft"} onClick={() => load(false)} disabled={loading}>
          Sky only
        </Button>
        <Button
          variant={withNatal ? "primary" : "soft"}
          onClick={() => load(true)}
          disabled={loading || !profile}
          title={!profile ? "Add a birth profile to compare" : undefined}
        >
          Compare to natal
        </Button>
        {!profile ? (
          <span className="text-xs text-[var(--ns-muted)]">
            Natal comparison unlocks after setup.
          </span>
        ) : null}
      </Panel>

      {loading ? (
        <p className="text-sm text-[var(--ns-muted)]">Calculating…</p>
      ) : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}

      {sky ? (
        <>
          <Panel className="ns-animate-in-delay-2 p-6" strong>
            <p className="text-sm text-[var(--ns-muted)]">{sky.dateLabel}</p>
            <h2 className="ns-display mt-2 text-2xl text-[var(--ns-navy)]">Bodies in the sky</h2>
            <div className="mt-4">
              <PlanetList bodies={sky.bodies} hideHouses />
            </div>
            <p className="mt-4 text-xs text-[var(--ns-muted)]">
              House column intentionally omitted for the standalone sky view.
            </p>
          </Panel>

          <Panel className="p-6" id="natal">
            <h2 className="ns-display text-2xl text-[var(--ns-navy)]">
              Aspects to natal
            </h2>
            {withNatal ? (
              <div className="mt-4">
                <AspectList aspects={sky.toNatal} />
              </div>
            ) : (
              <p className="mt-3 text-sm text-[var(--ns-muted)]">
                Choose “Compare to natal” when a profile is saved.
              </p>
            )}
          </Panel>
        </>
      ) : null}
    </div>
  );
}
