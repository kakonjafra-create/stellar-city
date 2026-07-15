"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef, useState, type ChangeEvent } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";

/**
 * Generic editor that renders form controls for any content section value.
 * Strings become inputs/textareas, image-ish keys get an upload control,
 * arrays become repeatable cards — so every section stays editable without
 * bespoke forms.
 */

export const inputClass =
  "w-full rounded-lg border border-white/10 bg-ink/60 px-3.5 py-2.5 text-sm text-cream placeholder:text-mist/50 focus:border-stellar/60 focus:outline-none focus:ring-1 focus:ring-stellar/30";

const IMAGE_KEY = /(image|portrait|poster|cover|signature)/i;
const URL_KEY = /(url|link|domain)/i;
const LONG_KEY = /(body|bio|description|statement|intro|note|message|disclaimer|responsibilities)/i;

export function labelize(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function ValueEditor({
  value,
  onChange,
  name = "",
}: {
  value: unknown;
  onChange: (next: unknown) => void;
  name?: string;
}) {
  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-2.5 text-sm text-silver">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 accent-[#5b8cff]"
        />
        {labelize(name)}
      </label>
    );
  }

  if (typeof value === "number" || value === null) {
    return (
      <input
        type="number"
        value={value ?? ""}
        placeholder="empty = text-only"
        onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
        className={inputClass}
      />
    );
  }

  if (typeof value === "string") {
    if (name === "sourceType") {
      return (
        <select value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
          <option value="none">none — video not published yet</option>
          <option value="mp4">mp4 — direct video file URL</option>
          <option value="youtube">youtube — video link</option>
          <option value="vimeo">vimeo — video link</option>
        </select>
      );
    }
    if (IMAGE_KEY.test(name)) {
      return <ImageField value={value} onChange={(v) => onChange(v)} />;
    }
    const long = LONG_KEY.test(name) || value.length > 90 || value.includes("\n");
    if (long) {
      return (
        <textarea
          value={value}
          rows={Math.min(10, Math.max(3, Math.ceil(value.length / 90)))}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} resize-y`}
        />
      );
    }
    return (
      <input
        type={URL_KEY.test(name) ? "url" : "text"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    );
  }

  if (Array.isArray(value)) {
    return <ArrayEditor value={value} onChange={onChange} name={name} />;
  }

  if (typeof value === "object") {
    return <ObjectEditor value={value as Record<string, unknown>} onChange={onChange} />;
  }

  return null;
}

export function ObjectEditor({
  value,
  onChange,
}: {
  value: Record<string, unknown>;
  onChange: (next: Record<string, unknown>) => void;
}) {
  return (
    <div className="space-y-5">
      {Object.entries(value).map(([key, val]) => (
        <div key={key}>
          {typeof val !== "boolean" && (
            <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.14em] text-mist">
              {labelize(key)}
            </p>
          )}
          <ValueEditor
            value={val}
            name={key}
            onChange={(next) => onChange({ ...value, [key]: next })}
          />
        </div>
      ))}
    </div>
  );
}

function ArrayEditor({
  value,
  onChange,
  name,
}: {
  value: unknown[];
  onChange: (next: unknown[]) => void;
  name: string;
}) {
  const move = (from: number, to: number) => {
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };

  const addItem = () => {
    const template = value[value.length - 1];
    if (typeof template === "string") return onChange([...value, ""]);
    if (template && typeof template === "object") {
      const blank = Object.fromEntries(
        Object.entries(template as Record<string, unknown>).map(([k, v]) => [
          k,
          typeof v === "boolean" ? false : typeof v === "number" ? 0 : typeof v === "string" ? "" : v,
        ])
      );
      if ("id" in blank) blank.id = `item-${Date.now()}`;
      return onChange([...value, blank]);
    }
    onChange([...value, ""]);
  };

  return (
    <div className="space-y-3">
      {value.map((item, i) => (
        <div key={i} className="rounded-xl border border-white/10 bg-navy-2/60 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-stellar tabular">
              {labelize(name)} {i + 1}
            </span>
            <span className="flex gap-1">
              <IconButton label="Move up" onClick={() => move(i, i - 1)}>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden />
              </IconButton>
              <IconButton label="Move down" onClick={() => move(i, i + 1)}>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden />
              </IconButton>
              <IconButton
                label="Remove"
                onClick={() => onChange(value.filter((_, j) => j !== i))}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
              </IconButton>
            </span>
          </div>
          <ValueEditor
            value={item}
            name={name.replace(/s$/, "")}
            onChange={(next) => onChange(value.map((v, j) => (j === i ? next : v)))}
          />
        </div>
      ))}
      <button
        type="button"
        onClick={addItem}
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-silver transition-colors hover:border-stellar/50 hover:text-cream"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden /> Add item
      </button>
    </div>
  );
}

function IconButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 text-mist transition-colors hover:border-stellar/50 hover:text-cream"
    >
      {children}
    </button>
  );
}

export function ImageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Upload failed.");
      onChange(json.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          type="url"
          value={value}
          placeholder="https://… or upload →"
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 px-3.5 text-xs font-medium text-silver transition-colors hover:border-stellar/50 hover:text-cream disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" aria-hidden />
          {uploading ? "Uploading…" : "Upload"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={upload}
          className="hidden"
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
      {value && IMAGE_PREVIEW.test(value) && (
        <img src={value} alt="" className="mt-2 h-20 rounded-lg border border-white/10 object-cover" />
      )}
    </div>
  );
}

const IMAGE_PREVIEW = /\.(jpe?g|png|webp|avif|gif|svg)(\?|$)/i;
