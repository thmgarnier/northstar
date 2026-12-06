"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { clearState, loadState, saveState } from "@/lib/storage/client";
import { emptyState } from "@/lib/storage/defaults";
import type {
  BirthProfile,
  JournalEntry,
  StoredAppState,
} from "@/lib/storage/types";

interface AppStateContextValue {
  ready: boolean;
  state: StoredAppState;
  profile: BirthProfile | null;
  onboardingComplete: boolean;
  setProfile: (profile: BirthProfile, markOnboardingComplete?: boolean) => void;
  updateProfile: (patch: Partial<BirthProfile>) => void;
  addJournalEntry: (entry: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">) => JournalEntry;
  updateJournalEntry: (id: string, patch: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;
  resetAll: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function uid() {
  return `j_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<StoredAppState>(emptyState);

  useEffect(() => {
    setState(loadState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveState(state);
  }, [state, ready]);

  const setProfile = useCallback(
    (profile: BirthProfile, markOnboardingComplete = true) => {
      setState((prev) => ({
        ...prev,
        profile,
        settings: {
          ...prev.settings,
          onboardingComplete: markOnboardingComplete
            ? true
            : prev.settings.onboardingComplete,
        },
      }));
    },
    []
  );

  const updateProfile = useCallback((patch: Partial<BirthProfile>) => {
    setState((prev) => {
      if (!prev.profile) return prev;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          ...patch,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const addJournalEntry = useCallback(
    (entry: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const full: JournalEntry = {
        ...entry,
        id: uid(),
        createdAt: now,
        updatedAt: now,
      };
      setState((prev) => ({
        ...prev,
        journal: [full, ...prev.journal],
      }));
      return full;
    },
    []
  );

  const updateJournalEntry = useCallback(
    (id: string, patch: Partial<JournalEntry>) => {
      setState((prev) => ({
        ...prev,
        journal: prev.journal.map((e) =>
          e.id === id
            ? { ...e, ...patch, updatedAt: new Date().toISOString() }
            : e
        ),
      }));
    },
    []
  );

  const deleteJournalEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      journal: prev.journal.filter((e) => e.id !== id),
    }));
  }, []);

  const resetAll = useCallback(() => {
    clearState();
    setState(emptyState());
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      ready,
      state,
      profile: state.profile,
      onboardingComplete: state.settings.onboardingComplete,
      setProfile,
      updateProfile,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
      resetAll,
    }),
    [
      ready,
      state,
      setProfile,
      updateProfile,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
      resetAll,
    ]
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
