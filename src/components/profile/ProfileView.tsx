"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { APP_NAME } from "@/lib/brand";

export function ProfileView() {
  const { ready, profile, updateProfile, resetAll, onboardingComplete } =
    useAppState();
  const [displayName, setDisplayName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [birthTimeKnown, setBirthTimeKnown] = useState(true);
  const [birthTime, setBirthTime] = useState("12:00");
  const [birthPlaceLabel, setBirthPlaceLabel] = useState("");
  const [latitude, setLatitude] = useState("0");
  const [longitude, setLongitude] = useState("0");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setDisplayName(profile.displayName);
    setBirthDate(profile.birthDate);
    setBirthTimeKnown(profile.birthTimeKnown);
    setBirthTime(profile.birthTime || "12:00");
    setBirthPlaceLabel(profile.birthPlaceLabel);
    setLatitude(String(profile.latitude));
    setLongitude(String(profile.longitude));
  }, [profile]);

  if (!ready) return <p className="text-sm text-[var(--ns-muted)]">Loading…</p>;

  if (!profile || !onboardingComplete) {
    return (
      <Panel className="mx-auto max-w-lg p-8 text-center">
        <h1 className="ns-display text-3xl text-[var(--ns-navy)]">Profile</h1>
        <p className="mt-3 text-sm text-[var(--ns-muted)]">
          No birth profile yet. Setup stores data only in this browser.
        </p>
        <Link href="/onboarding" className="mt-6 inline-block">
          <Button>Start setup</Button>
        </Link>
      </Panel>
    );
  }

  function save() {
    updateProfile({
      displayName: displayName.trim() || profile!.displayName,
      birthDate,
      birthTimeKnown,
      birthTime: birthTimeKnown ? birthTime : null,
      birthPlaceLabel,
      latitude: Number(latitude) || 0,
      longitude: Number(longitude) || 0,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="ns-animate-in">
        <h1 className="ns-display text-4xl text-[var(--ns-navy)]">Profile</h1>
        <p className="mt-2 text-[var(--ns-text-soft)]">
          Birth data powers calculations inside {APP_NAME}. Journal and profile stay
          on-device unless you opt into AI sharing.
        </p>
      </header>

      <Panel className="ns-animate-in-delay space-y-4 p-6" strong>
        <label className="block text-sm">
          <span className="text-[var(--ns-muted)]">Display name</span>
          <input
            className="ns-inset mt-1.5 w-full rounded-2xl px-4 py-3"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          <span className="text-[var(--ns-muted)]">Birth date</span>
          <input
            type="date"
            className="ns-inset mt-1.5 w-full rounded-2xl px-4 py-3"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={birthTimeKnown}
            onChange={(e) => setBirthTimeKnown(e.target.checked)}
          />
          Birth time known
        </label>
        {birthTimeKnown ? (
          <label className="block text-sm">
            <span className="text-[var(--ns-muted)]">Birth time</span>
            <input
              type="time"
              className="ns-inset mt-1.5 w-full rounded-2xl px-4 py-3"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
            />
          </label>
        ) : (
          <p className="rounded-2xl bg-[var(--ns-gold-soft)] px-4 py-3 text-sm text-[#7a5a28]">
            Ascendant and houses remain uncertain until a time is provided.
          </p>
        )}
        <label className="block text-sm">
          <span className="text-[var(--ns-muted)]">Birth place label</span>
          <input
            className="ns-inset mt-1.5 w-full rounded-2xl px-4 py-3"
            value={birthPlaceLabel}
            onChange={(e) => setBirthPlaceLabel(e.target.value)}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-[var(--ns-muted)]">Latitude</span>
            <input
              className="ns-inset mt-1.5 w-full rounded-2xl px-4 py-3"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
            />
          </label>
          <label className="block text-sm">
            <span className="text-[var(--ns-muted)]">Longitude</span>
            <input
              className="ns-inset mt-1.5 w-full rounded-2xl px-4 py-3"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
            />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button onClick={save}>Save changes</Button>
          {saved ? <span className="text-sm text-[var(--ns-gold)]">Saved</span> : null}
        </div>
      </Panel>

      <Panel className="p-6">
        <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Privacy</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--ns-text-soft)]">
          <li>Profile and journal are stored in localStorage on this device.</li>
          <li>API keys never ship to the browser — AI calls are server-side only.</li>
          <li>Journal text is omitted from AI requests unless you opt in.</li>
          <li>Current Transits works without any birth profile.</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/onboarding">
            <Button variant="soft">Redo onboarding</Button>
          </Link>
          <Button
            variant="danger"
            onClick={() => {
              if (confirm("Delete all local Northstar data on this device?")) {
                resetAll();
              }
            }}
          >
            Clear local data
          </Button>
        </div>
      </Panel>
    </div>
  );
}
