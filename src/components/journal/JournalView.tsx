"use client";

import { useMemo, useState } from "react";
import { format } from "date-fns";
import { useAppState } from "@/context/AppStateContext";
import { useNatalChart } from "@/hooks/useNatalChart";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function JournalView() {
  const {
    ready,
    state,
    profile,
    addJournalEntry,
    updateJournalEntry,
    deleteJournalEntry,
  } = useAppState();
  const { chart } = useNatalChart(profile);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [allowAiShare, setAllowAiShare] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [aiNote, setAiNote] = useState<string | null>(null);
  const [aiMode, setAiMode] = useState<"demo" | "live" | null>(null);
  const [busy, setBusy] = useState(false);

  const selected = useMemo(
    () => state.journal.find((e) => e.id === selectedId) ?? null,
    [state.journal, selectedId]
  );

  function saveNew() {
    if (!title.trim() && !body.trim()) return;
    const entry = addJournalEntry({
      title: title.trim() || "Untitled",
      body: body.trim(),
      tags: [],
      allowAiShare: false,
    });
    setTitle("");
    setBody("");
    setSelectedId(entry.id);
  }

  async function askAi() {
    if (!selected || !chart || !allowAiShare) return;
    setBusy(true);
    try {
      const res = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chart,
          focus: "journal",
          journalExcerpt: `${selected.title}\n\n${selected.body}`,
          journalOptIn: true,
        }),
      });
      const data = await res.json();
      setAiNote(data.text);
      setAiMode(data.mode);
      updateJournalEntry(selected.id, { allowAiShare: true });
    } finally {
      setBusy(false);
    }
  }

  if (!ready) return <p className="text-sm text-[var(--ns-muted)]">Loading…</p>;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="ns-animate-in">
        <h1 className="ns-display text-4xl text-[var(--ns-navy)]">Journal</h1>
        <p className="mt-2 max-w-2xl text-[var(--ns-text-soft)]">
          Private by default. Entries stay in this browser. Text is sent to AI only
          when you explicitly opt in for a single request.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Panel className="ns-animate-in-delay p-5">
          <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-[var(--ns-muted)]">
            Entries
          </h2>
          <ul className="mt-4 space-y-2">
            {state.journal.length === 0 ? (
              <li className="text-sm text-[var(--ns-muted)]">No entries yet.</li>
            ) : (
              state.journal.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(e.id);
                      setAllowAiShare(false);
                      setAiNote(null);
                    }}
                    className={`w-full rounded-2xl px-3 py-3 text-left transition ${
                      selectedId === e.id
                        ? "bg-[var(--ns-navy)] text-white"
                        : "ns-inset hover:bg-white/60"
                    }`}
                  >
                    <p className="font-medium">{e.title}</p>
                    <p
                      className={`mt-1 text-xs ${
                        selectedId === e.id ? "text-white/70" : "text-[var(--ns-muted)]"
                      }`}
                    >
                      {format(new Date(e.createdAt), "MMM d, yyyy")}
                    </p>
                  </button>
                </li>
              ))
            )}
          </ul>
        </Panel>

        <div className="space-y-6">
          <Panel className="ns-animate-in-delay-2 p-6" id="new" strong>
            <h2 className="ns-display text-2xl text-[var(--ns-navy)]">New entry</h2>
            <input
              className="ns-inset mt-4 w-full rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-[var(--ns-navy)]"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="ns-inset mt-3 min-h-36 w-full resize-y rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-[var(--ns-navy)]"
              placeholder="Write privately…"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <Button className="mt-4" onClick={saveNew}>
              Save entry
            </Button>
          </Panel>

          {selected ? (
            <Panel className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="ns-display text-2xl text-[var(--ns-navy)]">
                    {selected.title}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--ns-muted)]">
                    {format(new Date(selected.updatedAt), "PPpp")}
                  </p>
                </div>
                <Button variant="danger" onClick={() => deleteJournalEntry(selected.id)}>
                  Delete
                </Button>
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ns-text-soft)]">
                {selected.body}
              </p>

              <div className="mt-6 rounded-2xl border border-[rgba(40,50,70,0.08)] bg-white/40 p-4">
                <p className="text-sm font-medium text-[var(--ns-navy)]">
                  Optional AI reflection
                </p>
                <label className="mt-3 flex items-start gap-3 text-sm text-[var(--ns-text-soft)]">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={allowAiShare}
                    onChange={(e) => setAllowAiShare(e.target.checked)}
                  />
                  I explicitly allow sending this entry’s text to the interpretation API
                  for this request only.
                </label>
                <Button
                  className="mt-4"
                  variant="soft"
                  disabled={!allowAiShare || !chart || busy}
                  onClick={askAi}
                >
                  {busy ? "Reflecting…" : "Reflect with AI"}
                </Button>
                {!chart ? (
                  <p className="mt-2 text-xs text-[var(--ns-muted)]">
                    A birth profile is needed so reflection can ground in your chart.
                  </p>
                ) : null}
                {aiMode ? (
                  <div className="mt-3">
                    <Badge tone={aiMode === "live" ? "navy" : "muted"}>
                      {aiMode === "live" ? "Live AI" : "Demo mode"}
                    </Badge>
                  </div>
                ) : null}
                {aiNote ? (
                  <pre className="mt-3 whitespace-pre-wrap font-sans text-sm text-[var(--ns-text-soft)]">
                    {aiNote}
                  </pre>
                ) : null}
              </div>
            </Panel>
          ) : null}
        </div>
      </div>
    </div>
  );
}
