import { NextResponse } from "next/server";
import { z } from "zod";
import { calculateCurrentTransits } from "@/lib/calc";

const natalSchema = z
  .object({
    year: z.number().int(),
    month: z.number().int().min(0).max(11),
    date: z.number().int(),
    hour: z.number().int(),
    minute: z.number().int(),
    latitude: z.number(),
    longitude: z.number(),
    birthTimeKnown: z.boolean(),
  })
  .optional();

const bodySchema = z.object({
  isoDate: z.string().datetime().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  natal: natalSchema,
});

export async function GET() {
  const snapshot = calculateCurrentTransits();
  return NextResponse.json(snapshot);
}

export async function POST(req: Request) {
  try {
    const json = await req.json().catch(() => ({}));
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    const { isoDate, latitude, longitude, natal } = parsed.data;
    const snapshot = calculateCurrentTransits({
      when: isoDate ? new Date(isoDate) : undefined,
      latitude,
      longitude,
      natal: natal
        ? {
            input: {
              year: natal.year,
              month: natal.month,
              date: natal.date,
              hour: natal.hour,
              minute: natal.minute,
              latitude: natal.latitude,
              longitude: natal.longitude,
            },
            birthTimeKnown: natal.birthTimeKnown,
          }
        : undefined,
    });
    return NextResponse.json(snapshot);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Transit calculation failed" },
      { status: 500 }
    );
  }
}
