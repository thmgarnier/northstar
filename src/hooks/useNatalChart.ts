"use client";

import { useEffect, useState } from "react";
import type { NatalChartResult } from "@/lib/calc";
import { profileToBirthInput } from "@/lib/profile-to-birth";
import type { BirthProfile } from "@/lib/storage/types";

export function useNatalChart(profile: BirthProfile | null) {
  const [chart, setChart] = useState<NatalChartResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!profile) {
      setChart(null);
      return;
    }
    let cancelled = false;
    async function run() {
      setLoading(true);
      setError(null);
      try {
        const input = profileToBirthInput(profile!);
        const res = await fetch("/api/chart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...input,
            birthTimeKnown: profile!.birthTimeKnown,
          }),
        });
        if (!res.ok) throw new Error("Chart request failed");
        const data = (await res.json()) as NatalChartResult;
        if (!cancelled) setChart(data);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void run();
    return () => {
      cancelled = true;
    };
  }, [profile]);

  return { chart, loading, error };
}
