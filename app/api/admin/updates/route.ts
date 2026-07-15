import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { str } from "@/lib/forms";

/** Admin CRUD for project updates. */

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 80);
}

async function requireAdmin() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured. Add keys to .env.local first." },
      { status: 503 }
    );
  }
  return supabase;
}

export async function GET() {
  const supabase = await requireAdmin();
  if (supabase instanceof NextResponse) return supabase;

  const { data, error } = await supabase
    .from("project_updates")
    .select("*")
    .order("date", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ updates: data });
}

export async function POST(request: Request) {
  const supabase = await requireAdmin();
  if (supabase instanceof NextResponse) return supabase;

  const body = await request.json().catch(() => null);
  const title = str(body?.title, 200);
  if (!title) return NextResponse.json({ error: "Title is required." }, { status: 400 });

  const record = {
    title,
    slug: str(body.slug, 80) || slugify(title),
    date: str(body.date, 10) || new Date().toISOString().slice(0, 10),
    summary: str(body.summary, 1000),
    body: str(body.body, 50000),
    cover: str(body.cover, 1000),
    published: Boolean(body.published),
  };

  const { data, error } = await supabase
    .from("project_updates")
    .insert(record)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ update: data });
}

export async function PUT(request: Request) {
  const supabase = await requireAdmin();
  if (supabase instanceof NextResponse) return supabase;

  const body = await request.json().catch(() => null);
  const id = str(body?.id, 60);
  if (!id) return NextResponse.json({ error: "Missing update id." }, { status: 400 });

  const record = {
    title: str(body.title, 200),
    slug: str(body.slug, 80) || slugify(str(body.title, 200)),
    date: str(body.date, 10),
    summary: str(body.summary, 1000),
    body: str(body.body, 50000),
    cover: str(body.cover, 1000),
    published: Boolean(body.published),
  };

  const { error } = await supabase.from("project_updates").update(record).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const supabase = await requireAdmin();
  if (supabase instanceof NextResponse) return supabase;

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing update id." }, { status: 400 });

  const { error } = await supabase.from("project_updates").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
