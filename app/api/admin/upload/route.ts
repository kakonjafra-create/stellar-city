import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

/** POST multipart/form-data { file } -> uploads to the public `media` bucket. */

const MAX_BYTES = 100 * 1024 * 1024; // 100 MB (allows mp4 presentation files)
const ALLOWED = /^(image\/(jpeg|png|webp|avif|gif|svg\+xml)|video\/mp4|application\/pdf)$/;

export async function POST(request: Request) {
  if (!(await isAdminRequest()))
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const supabase = getSupabaseAdmin();
  if (!supabase)
    return NextResponse.json(
      { error: "Supabase is not configured. Add keys to .env.local first." },
      { status: 503 }
    );

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File))
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  if (!ALLOWED.test(file.type))
    return NextResponse.json(
      { error: "Unsupported file type. Use JPEG, PNG, WebP, AVIF, GIF, SVG, MP4, or PDF." },
      { status: 400 }
    );
  if (file.size > MAX_BYTES)
    return NextResponse.json({ error: "File too large (max 100 MB)." }, { status: 400 });

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "bin";
  const safeBase = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 40);
  const path = `${Date.now()}-${safeBase}.${ext}`;

  const { error } = await supabase.storage
    .from("media")
    .upload(path, await file.arrayBuffer(), { contentType: file.type });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl });
}
