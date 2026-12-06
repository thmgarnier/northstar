import type { NatalChartResult } from "@/lib/calc";
import { APP_NAME } from "@/lib/brand";

/** Deterministic, clearly-labeled demo copy when no AI API key is configured. */
export function buildDemoInterpretation(
  chart: NatalChartResult,
  focus: "overview" | "today" | "transit" | "journal" = "overview",
  journalExcerpt?: string
): { mode: "demo"; text: string } {
  const { sunSign, moonSign, risingSign } = chart.summary;
  const risingLine = risingSign
    ? `Rising in ${risingSign}.`
    : "Rising sign unavailable — birth time not known, so Ascendant and houses stay uncertain.";

  const base = [
    `[Demo interpretation — ${APP_NAME} is not calling a live model. Add OPENAI_API_KEY on the server to enable live AI.]`,
    "",
    `Your chart centers on Sun in ${sunSign} and Moon in ${moonSign}. ${risingLine}`,
  ];

  if (focus === "overview") {
    base.push(
      "",
      `The Sun in ${sunSign} describes the core style of attention and vitality in this chart. The Moon in ${moonSign} sketches how comfort and emotion move day to day.`,
      chart.housesUncertain
        ? "Because the birth time is unknown, house topics and the Ascendant are withheld rather than guessed from a noon chart."
        : "With a known birth time, house placements and the Ascendant can frame where these themes tend to show up in lived experience.",
      "",
      "This demo text is assembled from calculated placements only — planetary longitudes come from the ephemeris layer, not from the language model."
    );
  }

  if (focus === "today") {
    base.push(
      "",
      "For today, treat the current sky as weather around a fixed landscape: your natal placements stay put while transiting bodies form temporary conversations with them.",
      "Open Current Transits for the live sky without needing a birth profile."
    );
  }

  if (focus === "transit") {
    base.push(
      "",
      "Transit notes in demo mode summarize that the sky is calculated from a real ephemeris. Pair this with the Transits view for concrete sign positions and orbs."
    );
  }

  if (focus === "journal" && journalExcerpt) {
    base.push(
      "",
      "You explicitly opted to share a journal excerpt. Demo mode acknowledges the themes without sending data to an external model:",
      `"${journalExcerpt.slice(0, 280)}${journalExcerpt.length > 280 ? "…" : ""}"`
    );
  }

  return { mode: "demo", text: base.join("\n") };
}
