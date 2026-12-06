import type { BirthInput } from "@/lib/calc";
import type { BirthProfile } from "@/lib/storage/types";

/** Convert stored profile → calculation BirthInput (month is 0-indexed). */
export function profileToBirthInput(profile: BirthProfile): BirthInput {
  const [y, m, d] = profile.birthDate.split("-").map(Number);
  let hour = 12;
  let minute = 0;
  if (profile.birthTimeKnown && profile.birthTime) {
    const [hh, mm] = profile.birthTime.split(":").map(Number);
    hour = hh;
    minute = mm;
  }
  return {
    year: y,
    month: m - 1,
    date: d,
    hour,
    minute,
    latitude: profile.latitude,
    longitude: profile.longitude,
    timezone: profile.timezone,
  };
}
