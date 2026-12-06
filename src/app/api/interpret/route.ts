import { NextResponse } from "next/server";
import { z } from "zod";
import { interpretChart } from "@/lib/ai/interpret";
import type { NatalChartResult } from "@/lib/calc";

const chartPoint = z.object({
  key: z.string(),
  label: z.string(),
  sign: z.string(),
  signLabel: z.string(),
  longitude: z.number(),
  degreeInSign: z.number(),
  formatted: z.string(),
  house: z.number().nullable(),
  retrograde: z.boolean().optional(),
});

const chartSchema = z.object({
  calculatedAt: z.string(),
  birthTimeKnown: z.boolean(),
  housesUncertain: z.boolean(),
  uncertaintyNote: z.string().nullable(),
  bodies: z.array(chartPoint),
  angles: z.array(chartPoint),
  houses: z.array(
    z.object({
      id: z.number(),
      sign: z.string(),
      signLabel: z.string(),
      longitude: z.number(),
      formatted: z.string(),
    })
  ),
  aspects: z.array(
    z.object({
      point1: z.string(),
      point2: z.string(),
      type: z.string(),
      label: z.string(),
      orb: z.number(),
    })
  ),
  summary: z.object({
    sunSign: z.string(),
    moonSign: z.string(),
    risingSign: z.string().nullable(),
  }),
});

const bodySchema = z.object({
  chart: chartSchema,
  focus: z.enum(["overview", "today", "transit", "journal"]).optional(),
  journalExcerpt: z.string().max(2000).optional(),
  /** Must be true to include journal text — privacy gate */
  journalOptIn: z.boolean().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const journalExcerpt =
      parsed.data.journalOptIn && parsed.data.journalExcerpt
        ? parsed.data.journalExcerpt
        : undefined;

    const result = await interpretChart({
      chart: parsed.data.chart as NatalChartResult,
      focus: parsed.data.focus,
      journalExcerpt,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Interpretation failed" }, { status: 500 });
  }
}
