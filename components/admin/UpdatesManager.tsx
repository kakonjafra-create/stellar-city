"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import type { ProjectUpdate } from "@/lib/content";
import { ImageField, inputClass } from "./fields";

type Draft = Omit<ProjectUpdate, "id"> & { id?: string };

const EMPTY: Draft = {
  slug: "",
  title: "",
  date: new Date().toISOString().slice(0, 10),
  summary: "",
  body: "",
  cover: "",
  published: false,
};

/** Admin CRUD panel for project updates / news posts. */
export function UpdatesManager() {
  const [updates, setUpdates] = useState<ProjectUpdate[] | null>(null);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/updates");
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Failed to load updates.");
      setError("");
      setUpdates(json.updates);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load updates.");
      setUpdates([]);
    }
  }, []);

  useEffect(() => {
    // Fetch-on-mount: state updates happen after the awaited response, not synchronously.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  async function save() {
    if (!draft) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/updates", {
        method: draft.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Save failed.");
      setDraft(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this update permanently?")) return;
    setError("");
    const res = await fetch(`/api/admin/updates?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      setError(json.error ?? "Delete failed.");
      return;
    }
    await load();
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-[-0.01em]">Project updates</h1>
        {!draft && (
          <button
            type="button"
            onClick={() => setDraft(EMPTY)}
            className="flex h-11 items-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-ink transition-colors hover:bg-white"
          >
            <Plus className="h-4 w-4" aria-hidden /> New update
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
          {error}
        </p>
      )}

      {draft ? (
        <div className="space-y-5 rounded-2xl border border-white/10 bg-navy p-6">
          <FieldRow label="Title">
            <input
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              className={inputClass}
            />
          </FieldRow>
          <div className="grid gap-5 sm:grid-cols-2">
            <FieldRow label="Slug (optional — generated from title)">
              <input
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                placeholder="my-update"
                className={inputClass}
              />
            </FieldRow>
            <FieldRow label="Date">
              <input
                type="date"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                className={inputClass}
              />
            </FieldRow>
          </div>
          <FieldRow label="Cover image">
            <ImageField value={draft.cover} onChange={(cover) => setDraft({ ...draft, cover })} />
          </FieldRow>
          <FieldRow label="Short summary">
            <textarea
              value={draft.summary}
              rows={3}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
              className={`${inputClass} resize-y`}
            />
          </FieldRow>
          <FieldRow label="Body (separate paragraphs with a blank line)">
            <textarea
              value={draft.body}
              rows={10}
              onChange={(e) => setDraft({ ...draft, body: e.target.value })}
              className={`${inputClass} resize-y`}
            />
          </FieldRow>
          <label className="flex items-center gap-2.5 text-sm text-silver">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
              className="h-4 w-4 accent-[#5b8cff]"
            />
            Published (visible on the website)
          </label>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              disabled={saving || !draft.title.trim()}
              onClick={save}
              className="flex h-11 items-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-ink transition-colors hover:bg-white disabled:opacity-50"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              {draft.id ? "Save changes" : "Create update"}
            </button>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="h-11 rounded-full border border-white/15 px-6 text-sm font-medium text-silver transition-colors hover:text-cream"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : updates === null ? (
        <p className="flex items-center gap-2 text-sm text-mist">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading…
        </p>
      ) : updates.length === 0 ? (
        <p className="text-sm text-mist">No updates yet. Create your first one.</p>
      ) : (
        <ul className="space-y-3">
          {updates.map((update) => (
            <li
              key={update.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-navy px-5 py-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-cream">{update.title}</p>
                <p className="mt-0.5 text-xs text-mist">
                  {update.date} · /updates/{update.slug} ·{" "}
                  <span className={update.published ? "text-emerald-400" : "text-amber-400"}>
                    {update.published ? "published" : "draft"}
                  </span>
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDraft(update)}
                  className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs text-silver transition-colors hover:border-stellar/50 hover:text-cream"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => remove(update.id)}
                  className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs text-red-300 transition-colors hover:border-red-400/50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.14em] text-mist">{label}</p>
      {children}
    </div>
  );
}
