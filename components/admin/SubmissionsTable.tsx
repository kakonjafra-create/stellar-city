"use client";

import { useEffect, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { labelize } from "./fields";

type Row = Record<string, unknown>;

/** Read-only table of form submissions with CSV export. */
export function SubmissionsTable({
  table,
  title,
  columns,
}: {
  table: "contact" | "investor" | "newsletter";
  title: string;
  columns: string[];
}) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/admin/submissions?table=${table}`);
        const json = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(json.error ?? "Failed to load.");
        if (!cancelled) setRows(json.rows);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load.");
          setRows([]);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [table]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-[-0.01em]">
          {title}
          {rows ? <span className="ml-2 text-sm font-normal text-mist">({rows.length})</span> : null}
        </h1>
        <a
          href={`/api/admin/submissions?table=${table}&format=csv`}
          download
          className="flex h-11 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium text-silver transition-colors hover:border-stellar/50 hover:text-cream"
        >
          <Download className="h-4 w-4" aria-hidden /> Export CSV
        </a>
      </div>

      {error && (
        <p role="alert" className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
          {error}
        </p>
      )}

      {rows === null ? (
        <p className="flex items-center gap-2 text-sm text-mist">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading…
        </p>
      ) : rows.length === 0 ? (
        <p className="text-sm text-mist">No entries yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-navy">
                {columns.map((col) => (
                  <th key={col} className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-mist">
                    {labelize(col)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={String(row.id ?? i)} className="border-b border-white/5 align-top last:border-0 hover:bg-white/[0.03]">
                  {columns.map((col) => (
                    <td key={col} className="max-w-xs px-4 py-3 text-silver/90">
                      <span className="line-clamp-4 break-words">
                        {col === "created_at" && row[col]
                          ? new Date(String(row[col])).toLocaleString("en-US")
                          : String(row[col] ?? "")}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
