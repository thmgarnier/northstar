"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { APP_NAME, APP_TAGLINE } from "@/lib/brand";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { useAppState } from "@/context/AppStateContext";
import type { BirthProfile } from "@/lib/storage/types";

/** Curated places — avoids shipping a full geocoder; users can refine in Profile. */
const PLACES: { label: string; latitude: number; longitude: number; timezone: string }[] = [
  { label: "New York, USA", latitude: 40.7128, longitude: -74.006, timezone: "America/New_York" },
  { label: "Los Angeles, USA", latitude: 34.0522, longitude: -118.2437, timezone: "America/Los_Angeles" },
  { label: "London, UK", latitude: 51.5074, longitude: -0.1278, timezone: "Europe/London" },
  { label: "Paris, France", latitude: 48.8566, longitude: 2.3522, timezone: "Europe/Paris" },
  { label: "Buenos Aires, Argentina", latitude: -34.6037, longitude: -58.3816, timezone: "America/Argentina/Buenos_Aires" },
  { label: "São Paulo, Brazil", latitude: -23.5505, longitude: -46.6333, timezone: "America/Sao_Paulo" },
  { label: "Mexico City, Mexico", latitude: 19.4326, longitude: -99.1332, timezone: "America/Mexico_City" },
  { label: "Tokyo, Japan", latitude: 35.6762, longitude: 139.6503, timezone: "Asia/Tokyo" },
  { label: "Sydney, Australia", latitude: -33.8688, longitude: 151.2093, timezone: "Australia/Sydney" },
  { label: "Berlin, Germany", latitude: 52.52, longitude: 13.405, timezone: "Europe/Berlin" },
  { label: "Toronto, Canada", latitude: 43.6532, longitude: -79.3832, timezone: "America/Toronto" },
  { label: "Custom / enter coordinates later", latitude: 0, longitude: 0, timezone: "UTC" },
];

export function OnboardingWizard() {
  const router = useRouter();
  const { setProfile } = useAppState();
  const [step, setStep] = useState(0);
  const [displayName, setDisplayName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [birthTimeKnown, setBirthTimeKnown] = useState(true);
  const [birthTime, setBirthTime] = useState("12:00");
  const [placeIndex, setPlaceIndex] = useState(0);

  const place = PLACES[placeIndex];
  const canContinue = useMemo(() => {
    if (step === 0) return displayName.trim().length > 0;
    if (step === 1) return Boolean(birthDate);
    if (step === 2) return birthTimeKnown ? Boolean(birthTime) : true;
    return true;
  }, [step, displayName, birthDate, birthTimeKnown, birthTime]);

  function finish() {
    const now = new Date().toISOString();
    const profile: BirthProfile = {
      displayName: displayName.trim(),
      birthDate,
      birthTime: birthTimeKnown ? birthTime : null,
      birthTimeKnown,
      birthPlaceLabel: place.label,
      latitude: place.latitude,
      longitude: place.longitude,
      timezone: place.timezone,
      createdAt: now,
      updatedAt: now,
    };
    setProfile(profile, true);
    router.push("/today");
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-4 py-10">
      <div className="ns-animate-in mb-8 text-center">
        <p className="ns-display text-4xl text-[var(--ns-navy)] sm:text-5xl">
          {APP_NAME}
        </p>
        <p className="mt-3 text-[var(--ns-text-soft)]">{APP_TAGLINE}</p>
      </div>

      <Panel className="ns-animate-in-delay p-6 sm:p-8" strong>
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--ns-muted)]">
          Step {step + 1} of 4
        </p>

        {step === 0 && (
          <div className="mt-4">
            <h1 className="ns-display text-3xl text-[var(--ns-navy)]">What should we call you?</h1>
            <p className="mt-2 text-sm text-[var(--ns-muted)]">
              Stored only on this device.
            </p>
            <input
              className="ns-inset mt-6 w-full rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-[var(--ns-navy)]"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              autoFocus
            />
          </div>
        )}

        {step === 1 && (
          <div className="mt-4">
            <h1 className="ns-display text-3xl text-[var(--ns-navy)]">Birth date</h1>
            <p className="mt-2 text-sm text-[var(--ns-muted)]">
              Used for ephemeris-backed planetary positions.
            </p>
            <input
              type="date"
              className="ns-inset mt-6 w-full rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-[var(--ns-navy)]"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />
          </div>
        )}

        {step === 2 && (
          <div className="mt-4">
            <h1 className="ns-display text-3xl text-[var(--ns-navy)]">Birth time</h1>
            <p className="mt-2 text-sm text-[var(--ns-muted)]">
              Without a time, Ascendant and houses stay marked uncertain — we never
              present a noon chart as definitive.
            </p>
            <label className="mt-6 flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={birthTimeKnown}
                onChange={(e) => setBirthTimeKnown(e.target.checked)}
              />
              I know my birth time
            </label>
            {birthTimeKnown ? (
              <input
                type="time"
                className="ns-inset mt-4 w-full rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-[var(--ns-navy)]"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
              />
            ) : (
              <p className="mt-4 rounded-2xl bg-[var(--ns-gold-soft)] px-4 py-3 text-sm text-[#7a5a28]">
                Rising sign and houses will be withheld until a time is added.
              </p>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="mt-4">
            <h1 className="ns-display text-3xl text-[var(--ns-navy)]">Birth place</h1>
            <p className="mt-2 text-sm text-[var(--ns-muted)]">
              Coordinates set house cusps when time is known. You can refine lat/long in Profile.
            </p>
            <select
              className="ns-inset mt-6 w-full rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-[var(--ns-navy)]"
              value={placeIndex}
              onChange={(e) => setPlaceIndex(Number(e.target.value))}
            >
              {PLACES.map((p, i) => (
                <option key={p.label} value={i}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            Back
          </Button>
          {step < 3 ? (
            <Button
              type="button"
              disabled={!canContinue}
              onClick={() => setStep((s) => s + 1)}
            >
              Continue
            </Button>
          ) : (
            <Button type="button" onClick={finish}>
              Enter {APP_NAME}
            </Button>
          )}
        </div>
      </Panel>

      <p className="ns-animate-in-delay-2 mt-6 text-center text-sm text-[var(--ns-muted)]">
        Or{" "}
        <button
          type="button"
          className="underline decoration-[var(--ns-gold)] underline-offset-4"
          onClick={() => router.push("/transits")}
        >
          open Current Transits
        </button>{" "}
        without setup.
      </p>
    </div>
  );
}
