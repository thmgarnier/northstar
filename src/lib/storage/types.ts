export interface BirthProfile {
  displayName: string;
  birthDate: string; // YYYY-MM-DD
  /** HH:mm local birth time; null/empty when unknown */
  birthTime: string | null;
  birthTimeKnown: boolean;
  birthPlaceLabel: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  body: string;
  mood?: string;
  tags: string[];
  /** Explicit opt-in flag — journal text is never sent to AI unless true at request time */
  allowAiShare: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  houseSystemPreference: "placidus";
  shareJournalWithAiDefault: false;
  onboardingComplete: boolean;
}

export interface StoredAppState {
  version: 1;
  profile: BirthProfile | null;
  journal: JournalEntry[];
  settings: AppSettings;
}
