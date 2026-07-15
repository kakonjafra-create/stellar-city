"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { CheckCircle2, Clapperboard, Loader2 } from "lucide-react";
import type { VideoContent } from "@/lib/content";
import { ImageField, inputClass } from "./fields";

/**
 * Dedicated editor for the presentation video: uploads an mp4 straight into
 * the URL field (auto-selecting the mp4 source type), or accepts a
 * YouTube/Vimeo link. The poster stays a separate image upload.
 */
export function VideoEditor({
  value,
  onChange,
}: {
  value: VideoContent;
  onChange: (next: VideoContent) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploaded, setUploaded] = useState(false);

  async function uploadVideo(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    setUploaded(false);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Upload failed.");
      onChange({ ...value, url: json.url, sourceType: "mp4" });
      setUploaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="space-y-5">
      <Row label="Title">
        <input
          value={value.title}
          onChange={(e) => onChange({ ...value, title: e.target.value })}
          className={inputClass}
        />
      </Row>

      <Row label="Description">
        <textarea
          value={value.description}
          rows={3}
          onChange={(e) => onChange({ ...value, description: e.target.value })}
          className={`${inputClass} resize-y`}
        />
      </Row>

      <Row label="Video source">
        <div className="space-y-3 rounded-xl border border-white/10 bg-navy-2/60 p-4">
          <select
            value={value.sourceType}
            onChange={(e) =>
              onChange({ ...value, sourceType: e.target.value as VideoContent["sourceType"] })
            }
            className={inputClass}
            aria-label="Video source type"
          >
            <option value="none">Not published yet (shows “coming soon”)</option>
            <option value="mp4">Uploaded / hosted MP4 file</option>
            <option value="youtube">YouTube link</option>
            <option value="vimeo">Vimeo link</option>
          </select>

          <div className="flex gap-2">
            <input
              type="url"
              value={value.url}
              placeholder={
                value.sourceType === "youtube"
                  ? "https://www.youtube.com/watch?v=…"
                  : value.sourceType === "vimeo"
                    ? "https://vimeo.com/…"
                    : "https://… (or upload an MP4 →)"
              }
              onChange={(e) => onChange({ ...value, url: e.target.value })}
              className={inputClass}
              aria-label="Video URL"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 px-3.5 text-xs font-medium text-silver transition-colors hover:border-stellar/50 hover:text-cream disabled:opacity-50"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
              ) : (
                <Clapperboard className="h-3.5 w-3.5" aria-hidden />
              )}
              {uploading ? "Uploading…" : "Upload video"}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="video/mp4"
              onChange={uploadVideo}
              className="hidden"
            />
          </div>

          {uploaded && (
            <p className="flex items-center gap-1.5 text-xs text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
              Video uploaded and linked — press “Save section” above to publish it.
            </p>
          )}
          {error && <p className="text-xs text-red-400">{error}</p>}
          <p className="text-xs leading-relaxed text-mist">
            MP4 uploads go to Supabase storage (max 100 MB). For larger files, host on
            YouTube/Vimeo and paste the link instead.
          </p>
        </div>
      </Row>

      <Row label="Poster image (shown before the video plays)">
        <ImageField value={value.poster} onChange={(poster) => onChange({ ...value, poster })} />
      </Row>

      {value.sourceType === "mp4" && value.url ? (
        <Row label="Preview">
          <video src={value.url} poster={value.poster || undefined} controls preload="metadata" className="w-full max-w-md rounded-xl border border-white/10" />
        </Row>
      ) : null}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.14em] text-mist">{label}</p>
      {children}
    </div>
  );
}
