import { NextResponse } from "next/server";
import { z } from "zod";
import { calculateNatalChart } from "@/lib/calc";

const bodySchema = z.object({
  year: z.number().int().min(1800).max(2100),
  month: z.number().int().min(0).max(11),
  date: z.number().int().min(1).max(31),
  hour: z.number().int().min(0).max(23),
  minute: z.number().int().min(0).max(59),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  birthTimeKnown: z.boolean(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid birth data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const { birthTimeKnown, ...input } = parsed.data;
    const chart = calculateNatalChart(input, { birthTimeKnown });
    return NextResponse.json(chart);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Chart calculation failed" },
      { status: 500 }
    );
  }
}
