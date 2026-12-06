export type ZodiacSign =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export type PlanetKey =
  | "sun"
  | "moon"
  | "mercury"
  | "venus"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune"
  | "pluto";

export type AngleKey = "ascendant" | "midheaven";

export interface BirthInput {
  year: number;
  /** 0-indexed month (January = 0), matching circular-natal-horoscope-js */
  month: number;
  date: number;
  hour: number;
  minute: number;
  latitude: number;
  longitude: number;
  /** IANA timezone if known; library falls back to geo lookup when omitted */
  timezone?: string;
}

export interface ChartPoint {
  key: string;
  label: string;
  sign: ZodiacSign;
  signLabel: string;
  /** Absolute ecliptic longitude 0–360 */
  longitude: number;
  /** Degree within sign 0–30 */
  degreeInSign: number;
  formatted: string;
  house: number | null;
  retrograde?: boolean;
}

export interface HouseCusp {
  id: number;
  sign: ZodiacSign;
  signLabel: string;
  longitude: number;
  formatted: string;
}

export interface Aspect {
  point1: string;
  point2: string;
  type: string;
  label: string;
  orb: number;
}

export interface NatalChartResult {
  calculatedAt: string;
  birthTimeKnown: boolean;
  housesUncertain: boolean;
  uncertaintyNote: string | null;
  bodies: ChartPoint[];
  angles: ChartPoint[];
  houses: HouseCusp[];
  aspects: Aspect[];
  summary: {
    sunSign: string;
    moonSign: string;
    risingSign: string | null;
  };
}

export interface TransitSnapshot {
  calculatedAt: string;
  dateLabel: string;
  bodies: ChartPoint[];
  /** Aspects between current sky and natal bodies, when natal provided */
  toNatal: Aspect[];
  sampleLabeled: false;
}
