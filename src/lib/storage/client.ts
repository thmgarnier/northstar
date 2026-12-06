"use client";

import { STORAGE_KEY } from "./keys";
import { emptyState } from "./defaults";
import type { StoredAppState } from "./types";

export function loadState(): StoredAppState {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as StoredAppState;
    if (parsed?.version !== 1) return emptyState();
    return {
      ...emptyState(),
      ...parsed,
      settings: { ...emptyState().settings, ...parsed.settings },
      journal: Array.isArray(parsed.journal) ? parsed.journal : [],
    };
  } catch {
    return emptyState();
  }
}

export function saveState(state: StoredAppState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
