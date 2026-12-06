import type { NatalChartResult } from "@/lib/calc";
import { APP_NAME } from "@/lib/brand";
import { buildDemoInterpretation } from "./demo";

export type InterpretFocus = "overview" | "today" | "transit" | "journal";

export interface InterpretRequest {
  chart: NatalChartResult;
  focus?: InterpretFocus;
  /** Only included when the user explicitly opts in */
  journalExcerpt?: string;
}

export interface InterpretResponse {
  mode: "live" | "demo";
  text: string;
  model?: string;
}

function chartBrief(chart: NatalChartResult): string {
  const lines = chart.bodies.map(
    (b) =>
      `${b.label}: ${b.signLabel} ${b.formatted}${b.house ? ` (house ${b.house})` : ""}${b.retrograde ? " Rx" : ""}`
  );
  if (chart.housesUncertain) {
    lines.push(
      "NOTE: Birth time unknown — do not invent Ascendant, houses, or definitive angular strength."
    );
  } else {
    for (const a of chart.angles) {
      lines.push(`${a.label}: ${a.signLabel} ${a.formatted}`);
    }
  }
  if (chart.uncertaintyNote) {
    lines.push(`Uncertainty: ${chart.uncertaintyNote}`);
  }
  return lines.join("\n");
}

export async function interpretChart(
  req: InterpretRequest
): Promise<InterpretResponse> {
  const focus = req.focus ?? "overview";
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return buildDemoInterpretation(req.chart, focus, req.journalExcerpt);
  }

  const system = `You are a thoughtful astrologer writing for ${APP_NAME}, a calm personal workspace.
Use only the provided calculated placements. Never invent planetary positions, house cusps, or aspects.
If houses/Ascendant are marked uncertain, say so and avoid definitive house claims.
Tone: grounded, non-fatalistic, sparse poetry allowed, no emoji, no hype.
Keep responses under 400 words.`;

  const user = [
    `Focus: ${focus}`,
    "",
    "Calculated chart:",
    chartBrief(req.chart),
    req.journalExcerpt
      ? `\nUser-opted journal excerpt:\n${req.journalExcerpt.slice(0, 1500)}`
      : "",
  ].join("\n");

  try {
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("OpenAI error", res.status, errText);
      return buildDemoInterpretation(req.chart, focus, req.journalExcerpt);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) {
      return buildDemoInterpretation(req.chart, focus, req.journalExcerpt);
    }
    return { mode: "live", text, model };
  } catch (err) {
    console.error("interpretChart failed", err);
    return buildDemoInterpretation(req.chart, focus, req.journalExcerpt);
  }
}
