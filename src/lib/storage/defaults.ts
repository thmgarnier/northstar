import type { AppSettings, StoredAppState } from "./types";

export const defaultSettings: AppSettings = {
  houseSystemPreference: "placidus",
  shareJournalWithAiDefault: false,
  onboardingComplete: false,
};

export function emptyState(): StoredAppState {
  return {
    version: 1,
    profile: null,
    journal: [],
    settings: { ...defaultSettings },
  };
}
