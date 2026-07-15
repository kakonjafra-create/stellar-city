import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { CONTENT_KEYS, type ContentKey } from "@/lib/content";
import { getSiteContent } from "@/lib/data";

/** GET: full merged site content. PUT: save one section { key, value }. */

export async function GET() {
  if (!(await isAdminRequest()))
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const content = await getSiteContent();
  return NextResponse.json({ content, backend: Boolean(getSupabaseAdmin()) });
}

export async function PUT(request: Request) {
  if (!(await isAdminRequest()))
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const supabase = getSupabaseAdmin();
  if (!supabase)
    return NextResponse.json(
      { error: "Supabase is not configured. Add keys to .env.local to save changes." },
      { status: 503 }
    );

  const body = await request.json().catch(() => null);
  const key = body?.key as ContentKey | undefined;
  if (!key || !CONTENT_KEYS.includes(key) || typeof body.value !== "object" || body.value === null) {
    return NextResponse.json({ error: "Invalid section payload." }, { status: 400 });
  }

  const { error } = await supabase
    .from("site_content")
    .upsert({ key, value: body.value, updated_at: new Date().toISOString() });

  if (error) {
    console.error("content save failed:", error.message);
    return NextResponse.json({ error: `Save failed: ${error.message}` }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
