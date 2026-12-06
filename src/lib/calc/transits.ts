import { format } from "date-fns";
import { aspectsBetween, calculateNatalChart, calculateSkyForDate } from "./natal";
import type { BirthInput, TransitSnapshot } from "./types";

/**
 * Standalone current-sky snapshot. Works without birth data.
 * Optionally overlays aspects to a natal chart when birth input is provided.
 */
export function calculateCurrentTransits(options?: {
  when?: Date;
  latitude?: number;
  longitude?: number;
  natal?: { input: BirthInput; birthTimeKnown: boolean };
}): TransitSnapshot {
  const when = options?.when ?? new Date();
  const bodies = calculateSkyForDate({
    year: when.getFullYear(),
    month: when.getMonth(),
    date: when.getDate(),
    hour: when.getHours(),
    minute: when.getMinutes(),
    latitude: options?.latitude ?? 0,
    longitude: options?.longitude ?? 0,
  });

  let toNatal: TransitSnapshot["toNatal"] = [];
  if (options?.natal) {
    const natal = calculateNatalChart(options.natal.input, {
      birthTimeKnown: options.natal.birthTimeKnown,
    });
    toNatal = aspectsBetween(bodies, natal.bodies, 2.5);
  }

  return {
    calculatedAt: when.toISOString(),
    dateLabel: format(when, "EEEE, MMMM d, yyyy · HH:mm"),
    bodies,
    toNatal,
    sampleLabeled: false,
  };
}
