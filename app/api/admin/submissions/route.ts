import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

/**
 * GET ?table=contact|investor|newsletter[&format=csv]
 * Lists submissions for the admin panel, optionally as a CSV download.
 */

const TABLES: Record<string, string> = {
  contact: "contact_messages",
  investor: "investor_submissions",
  newsletter: "newsletter_subscribers",
};

function toCsv(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const escape = (value: unknown) => {
    const s = value == null ? "" : String(value);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [
    headers.join(","),
    ...rows.map((row) => headers.map((h) => escape(row[h])).join(",")),
  ].join("\n");
}

export async function GET(request: Request) {
  if (!(await isAdminRequest()))
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const supabase = getSupabaseAdmin();
  if (!supabase)
    return NextResponse.json(
      { error: "Supabase is not configured. Add keys to .env.local first." },
      { status: 503 }
    );

  const url = new URL(request.url);
  const table = TABLES[url.searchParams.get("table") ?? ""];
  if (!table) return NextResponse.json({ error: "Unknown table." }, { status: 400 });

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(2000);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (url.searchParams.get("format") === "csv") {
    return new NextResponse(toCsv(data ?? []), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${table}-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }
  return NextResponse.json({ rows: data });
}
