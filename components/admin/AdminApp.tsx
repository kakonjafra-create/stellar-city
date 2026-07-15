"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Loader2, Lock, LogOut } from "lucide-react";
import type { ContentKey, SiteContent } from "@/lib/content";
import { ObjectEditor } from "./fields";
import { VideoEditor } from "./VideoEditor";
import { UpdatesManager } from "./UpdatesManager";
import { SubmissionsTable } from "./SubmissionsTable";

/** Content sections shown in the sidebar, in editing-priority order. */
const SECTIONS: { key: ContentKey; label: string }[] = [
  { key: "general", label: "General & Social" },
  { key: "hero", label: "Hero" },
  { key: "stats", label: "Statistics" },
  { key: "vision", label: "Vision" },
  { key: "founder", label: "Founder" },
  { key: "team", label: "Leadership Team" },
  { key: "video", label: "Presentation Video" },
  { key: "experience", label: "City Experience" },
  { key: "network", label: "City Network" },
  { key: "stellar", label: "Stellar Integration" },
  { key: "token", label: "Token Details" },
  { key: "timeline", label: "Timeline" },
  { key: "updates", label: "Updates Copy" },
  { key: "investor", label: "Investor Copy" },
  { key: "contact", label: "Contact Copy" },
  { key: "legal", label: "Legal Pages" },
];

const DATA_TABS = [
  { key: "posts", label: "Project Updates" },
  { key: "contact", label: "Messages" },
  { key: "investor", label: "Investor Submissions" },
  { key: "newsletter", label: "Newsletter" },
] as const;

type Tab = ContentKey | (typeof DATA_TABS)[number]["key"];

export function AdminApp({ initialAuthed }: { initialAuthed: boolean }) {
  const [authed, setAuthed] = useState(initialAuthed);
  return (
    <div className="min-h-dvh bg-ink text-cream">
      {authed ? <Dashboard onLogout={() => setAuthed(false)} /> : <Login onLogin={() => setAuthed(true)} />}
    </div>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error ?? "Login failed.");
        return;
      }
      onLogin();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-5">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-navy p-8"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-stellar">
          <Lock className="h-5 w-5" aria-hidden />
        </span>
        <h1 className="mt-5 text-xl font-semibold tracking-[-0.01em]">Admin access</h1>
        <p className="mt-1 text-sm text-mist">The Stellar City control panel.</p>
        <label htmlFor="admin-pass" className="mt-6 block text-xs font-medium text-silver">
          Password
        </label>
        <input
          id="admin-pass"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-2 w-full rounded-lg border border-white/10 bg-ink/60 px-3.5 py-2.5 text-sm text-cream focus:border-stellar/60 focus:outline-none focus:ring-1 focus:ring-stellar/30"
        />
        {error && (
          <p role="alert" className="mt-3 text-xs text-red-400">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-cream text-sm font-semibold text-ink transition-colors hover:bg-white disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          Sign in
        </button>
        <Link href="/" className="mt-5 block text-center text-xs text-mist hover:text-silver">
          ← Back to website
        </Link>
      </form>
    </main>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("general");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [backend, setBackend] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/content");
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Failed to load content.");
      setContent(json.content);
      setBackend(json.backend);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Failed to load content.");
    }
  }, []);

  useEffect(() => {
    // Fetch-on-mount: state updates happen after the awaited response, not synchronously.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  async function saveSection(key: ContentKey) {
    if (!content) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value: content[key] }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Save failed.");
      setNotice({ kind: "ok", text: "Saved. The website reflects changes immediately." });
    } catch (err) {
      setNotice({ kind: "err", text: err instanceof Error ? err.message : "Save failed." });
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    onLogout();
  }

  const isContentTab = SECTIONS.some((s) => s.key === tab);

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="shrink-0 border-b border-white/10 bg-navy px-5 py-6 lg:w-72 lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold tracking-[0.16em] uppercase">
            <span aria-hidden className="mr-2 inline-block h-2 w-2 rounded-full bg-gradient-to-br from-stellar to-violet" />
            Stellar City
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs text-mist transition-colors hover:border-stellar/50 hover:text-cream"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden /> Sign out
          </button>
        </div>

        {!backend && (
          <p className="mt-5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-300">
            Supabase is not configured — you can browse the defaults but saving is disabled. Add
            keys to <code>.env.local</code>.
          </p>
        )}

        <nav aria-label="Admin sections" className="mt-6 flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          <p className="kicker hidden text-mist lg:block">Website content</p>
          {SECTIONS.map((section) => (
            <TabButton key={section.key} active={tab === section.key} onClick={() => setTab(section.key)}>
              {section.label}
            </TabButton>
          ))}
          <p className="kicker mt-0 hidden text-mist lg:mt-5 lg:block">Data</p>
          {DATA_TABS.map((dataTab) => (
            <TabButton key={dataTab.key} active={tab === dataTab.key} onClick={() => setTab(dataTab.key)}>
              {dataTab.label}
            </TabButton>
          ))}
        </nav>
      </aside>

      {/* Main panel */}
      <main className="flex-1 px-5 py-8 lg:px-10 lg:py-10">
        {loadError && <p className="text-sm text-red-400">{loadError}</p>}
        {!content && !loadError && (
          <p className="flex items-center gap-2 text-sm text-mist">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading content…
          </p>
        )}

        {content && isContentTab && (
          <div className="max-w-3xl">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-2xl font-semibold tracking-[-0.01em]">
                {SECTIONS.find((s) => s.key === tab)?.label}
              </h1>
              <button
                type="button"
                disabled={saving || !backend}
                onClick={() => saveSection(tab as ContentKey)}
                className="flex h-11 items-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-ink transition-colors hover:bg-white disabled:opacity-50"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                Save section
              </button>
            </div>

            {notice && (
              <p
                role="status"
                className={`mb-6 rounded-lg border p-3 text-xs ${
                  notice.kind === "ok"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-red-500/30 bg-red-500/10 text-red-300"
                }`}
              >
                {notice.text}
              </p>
            )}

            {tab === "video" ? (
              <VideoEditor
                value={content.video}
                onChange={(next) => setContent({ ...content, video: next })}
              />
            ) : (
              <ObjectEditor
                value={content[tab as ContentKey] as unknown as Record<string, unknown>}
                onChange={(next) => setContent({ ...content, [tab]: next })}
              />
            )}
          </div>
        )}

        {tab === "posts" && <UpdatesManager />}
        {tab === "contact" && (
          <SubmissionsTable
            table="contact"
            title="Contact messages"
            columns={["created_at", "name", "email", "subject", "message"]}
          />
        )}
        {tab === "investor" && (
          <SubmissionsTable
            table="investor"
            title="Investor submissions"
            columns={[
              "created_at",
              "full_name",
              "email",
              "phone",
              "country",
              "company",
              "interest_area",
              "interest_range",
              "message",
            ]}
          />
        )}
        {tab === "newsletter" && (
          <SubmissionsTable
            table="newsletter"
            title="Newsletter subscribers"
            columns={["created_at", "email"]}
          />
        )}
      </main>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-lg px-3.5 py-2 text-left text-sm transition-colors lg:w-full ${
        active ? "bg-stellar/15 font-medium text-cream" : "text-mist hover:bg-white/5 hover:text-silver"
      }`}
    >
      {children}
    </button>
  );
}
