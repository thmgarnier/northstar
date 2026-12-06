import { Origin, Horoscope } from "circular-natal-horoscope-js";
import type {
  Aspect,
  BirthInput,
  ChartPoint,
  HouseCusp,
  NatalChartResult,
  PlanetKey,
  ZodiacSign,
} from "./types";

const PLANET_KEYS: PlanetKey[] = [
  "sun",
  "moon",
  "mercury",
  "venus",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
  "pluto",
];

function asSign(key: string): ZodiacSign {
  return key as ZodiacSign;
}

function mapBody(raw: {
  key: string;
  label: string;
  Sign: { key: string; label: string };
  ChartPosition: {
    Ecliptic: { DecimalDegrees: number; ArcDegreesFormatted30: string };
  };
  House?: { id: number } | null;
  isRetrograde?: boolean;
}): ChartPoint {
  return {
    key: raw.key,
    label: raw.label,
    sign: asSign(raw.Sign.key),
    signLabel: raw.Sign.label,
    longitude: raw.ChartPosition.Ecliptic.DecimalDegrees,
    degreeInSign: raw.ChartPosition.Ecliptic.DecimalDegrees % 30,
    formatted: raw.ChartPosition.Ecliptic.ArcDegreesFormatted30,
    house: raw.House?.id ?? null,
    retrograde: Boolean(raw.isRetrograde),
  };
}

function buildHoroscope(input: BirthInput) {
  const origin = new Origin({
    year: input.year,
    month: input.month,
    date: input.date,
    hour: input.hour,
    minute: input.minute,
    latitude: input.latitude,
    longitude: input.longitude,
  });

  return new Horoscope({
    origin,
    houseSystem: "placidus",
    zodiac: "tropical",
    aspectPoints: ["bodies", "points", "angles"],
    aspectWithPoints: ["bodies", "points", "angles"],
    aspectTypes: ["major"],
    customOrbs: {},
  });
}

/**
 * Compute a natal chart from birth data using circular-natal-horoscope-js
 * (astronomy-engine / ephemeris-backed). Never invents positions.
 *
 * When birthTimeKnown is false, Ascendant and houses are marked uncertain.
 * A noon placeholder may be used only to compute planetary longitudes —
 * house/angle results must not be presented as definitive.
 */
export function calculateNatalChart(
  input: BirthInput,
  options: { birthTimeKnown: boolean }
): NatalChartResult {
  const birthTimeKnown = options.birthTimeKnown;
  const effective: BirthInput = birthTimeKnown
    ? input
    : { ...input, hour: 12, minute: 0 };

  const horoscope = buildHoroscope(effective);
  const bodies = PLANET_KEYS.map((key) =>
    mapBody(horoscope.CelestialBodies[key])
  );

  const angles: ChartPoint[] = [
    mapBody(horoscope.Ascendant),
    mapBody(horoscope.Midheaven),
  ].map((a) =>
    birthTimeKnown
      ? a
      : {
          ...a,
          house: null,
        }
  );

  const houses: HouseCusp[] = (horoscope.Houses as Array<{
    id: number;
    Sign: { key: string; label: string };
    ChartPosition: {
      StartPosition: {
        Ecliptic: { DecimalDegrees: number; ArcDegreesFormatted30: string };
      };
    };
  }>).map((h) => ({
    id: h.id,
    sign: asSign(h.Sign.key),
    signLabel: h.Sign.label,
    longitude: h.ChartPosition.StartPosition.Ecliptic.DecimalDegrees,
    formatted: h.ChartPosition.StartPosition.Ecliptic.ArcDegreesFormatted30,
  }));

  const aspects: Aspect[] = (
    (horoscope.Aspects?.all as Array<{
      point1Key: string;
      point2Key: string;
      aspectKey: string;
      label: string;
      orb: number;
    }>) ?? []
  )
    .filter((a) => PLANET_KEYS.includes(a.point1Key as PlanetKey) || a.point1Key === "ascendant" || a.point1Key === "midheaven")
    .map((a) => ({
      point1: a.point1Key,
      point2: a.point2Key,
      type: a.aspectKey,
      label: a.label,
      orb: Number(a.orb.toFixed(2)),
    }));

  const sun = bodies.find((b) => b.key === "sun");
  const moon = bodies.find((b) => b.key === "moon");
  const rising = birthTimeKnown
    ? angles.find((a) => a.key === "ascendant")?.signLabel ?? null
    : null;

  return {
    calculatedAt: new Date().toISOString(),
    birthTimeKnown,
    housesUncertain: !birthTimeKnown,
    uncertaintyNote: birthTimeKnown
      ? null
      : "Birth time unknown — Ascendant and houses are uncertain. Planetary sign positions remain reliable; noon was used only as a temporary placeholder for longitude calculations and must not be treated as a definitive chart angle.",
    bodies: birthTimeKnown
      ? bodies
      : bodies.map((b) => ({ ...b, house: null })),
    angles: birthTimeKnown ? angles : [],
    houses: birthTimeKnown ? houses : [],
    aspects: birthTimeKnown
      ? aspects
      : aspects.filter(
          (a) =>
            a.point1 !== "ascendant" &&
            a.point1 !== "midheaven" &&
            a.point2 !== "ascendant" &&
            a.point2 !== "midheaven"
        ),
    summary: {
      sunSign: sun?.signLabel ?? "—",
      moonSign: moon?.signLabel ?? "—",
      risingSign: rising,
    },
  };
}

export function calculateSkyForDate(input: {
  year: number;
  month: number;
  date: number;
  hour?: number;
  minute?: number;
  latitude?: number;
  longitude?: number;
}): ChartPoint[] {
  const origin = new Origin({
    year: input.year,
    month: input.month,
    date: input.date,
    hour: input.hour ?? 12,
    minute: input.minute ?? 0,
    latitude: input.latitude ?? 0,
    longitude: input.longitude ?? 0,
  });

  const horoscope = new Horoscope({
    origin,
    houseSystem: "whole-sign",
    zodiac: "tropical",
    aspectPoints: ["bodies"],
    aspectWithPoints: ["bodies"],
    aspectTypes: ["major"],
    customOrbs: {},
  });

  return PLANET_KEYS.map((key) => mapBody(horoscope.CelestialBodies[key]));
}

/** Major aspects between two longitude sets (transit → natal). */
export function aspectsBetween(
  moving: ChartPoint[],
  natal: ChartPoint[],
  orbLimit = 3
): Aspect[] {
  const majors: { type: string; label: string; angle: number; orb: number }[] =
    [
      { type: "conjunction", label: "Conjunction", angle: 0, orb: orbLimit },
      { type: "sextile", label: "Sextile", angle: 60, orb: orbLimit },
      { type: "square", label: "Square", angle: 90, orb: orbLimit },
      { type: "trine", label: "Trine", angle: 120, orb: orbLimit },
      { type: "opposition", label: "Opposition", angle: 180, orb: orbLimit },
    ];

  const out: Aspect[] = [];
  for (const m of moving) {
    for (const n of natal) {
      let diff = Math.abs(m.longitude - n.longitude) % 360;
      if (diff > 180) diff = 360 - diff;
      for (const aspect of majors) {
        const orb = Math.abs(diff - aspect.angle);
        if (orb <= aspect.orb) {
          out.push({
            point1: `t-${m.key}`,
            point2: `n-${n.key}`,
            type: aspect.type,
            label: `${m.label} ${aspect.label} natal ${n.label}`,
            orb: Number(orb.toFixed(2)),
          });
        }
      }
    }
  }
  return out.sort((a, b) => a.orb - b.orb);
}
