"use client";

import { Panel } from "@/components/ui/Panel";

const SIGNS = [
  { name: "Aries", tone: "Initiative, heat, beginnings" },
  { name: "Taurus", tone: "Steady value, body, patience" },
  { name: "Gemini", tone: "Curiosity, language, duality" },
  { name: "Cancer", tone: "Care, memory, shelter" },
  { name: "Leo", tone: "Heart, visibility, play" },
  { name: "Virgo", tone: "Craft, discernment, service" },
  { name: "Libra", tone: "Relation, balance, aesthetics" },
  { name: "Scorpio", tone: "Depth, bond, transformation" },
  { name: "Sagittarius", tone: "Meaning, range, belief" },
  { name: "Capricorn", tone: "Structure, time, responsibility" },
  { name: "Aquarius", tone: "Pattern, community, future" },
  { name: "Pisces", tone: "Image, empathy, dissolution" },
];

const HOUSES = [
  "Self and approach",
  "Resources and worth",
  "Mind and near environment",
  "Roots and private life",
  "Creativity and pleasure",
  "Work and upkeep",
  "Partnership",
  "Shared depth and change",
  "Meaning and farther horizons",
  "Vocation and public face",
  "Community and future networks",
  "Rest, release, and unseen work",
];

const ASPECTS = [
  { name: "Conjunction", note: "Fusion — themes blend" },
  { name: "Sextile", note: "Opportunity — easy to activate" },
  { name: "Square", note: "Friction — growth through tension" },
  { name: "Trine", note: "Flow — support that can go unnoticed" },
  { name: "Opposition", note: "Polarity — awareness through the other" },
];

export function ExploreView() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="ns-animate-in">
        <h1 className="ns-display text-4xl text-[var(--ns-navy)]">Explore</h1>
        <p className="mt-2 max-w-2xl text-[var(--ns-text-soft)]">
          A spare glossary so chart language stays readable — without glyph overload
          or fortune-cookie noise.
        </p>
      </header>

      <Panel className="ns-animate-in-delay p-6" id="signs" strong>
        <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Signs</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNS.map((s) => (
            <li key={s.name} className="ns-inset rounded-2xl px-4 py-3">
              <p className="font-medium text-[var(--ns-navy)]">{s.name}</p>
              <p className="mt-1 text-sm text-[var(--ns-muted)]">{s.tone}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel className="ns-animate-in-delay-2 p-6" id="houses">
        <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Houses</h2>
        <p className="mt-2 text-sm text-[var(--ns-muted)]">
          House topics need a reliable birth time. Without one, Northstar marks them
          uncertain instead of guessing.
        </p>
        <ol className="mt-5 grid gap-2 sm:grid-cols-2">
          {HOUSES.map((h, i) => (
            <li key={h} className="ns-inset rounded-2xl px-4 py-3 text-sm">
              <span className="font-medium text-[var(--ns-navy)]">House {i + 1}</span>
              <span className="mt-1 block text-[var(--ns-muted)]">{h}</span>
            </li>
          ))}
        </ol>
      </Panel>

      <Panel className="p-6" id="aspects">
        <h2 className="ns-display text-2xl text-[var(--ns-navy)]">Major aspects</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {ASPECTS.map((a) => (
            <li key={a.name} className="ns-inset rounded-2xl px-4 py-3">
              <p className="font-medium text-[var(--ns-navy)]">{a.name}</p>
              <p className="mt-1 text-sm text-[var(--ns-muted)]">{a.note}</p>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
