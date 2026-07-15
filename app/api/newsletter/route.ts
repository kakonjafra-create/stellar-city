import { NextResponse } from "next/server";
import { EMAIL_RE, guardForm, str } from "@/lib/forms";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const email = str(body.email, 200).toLowerCase();
  if (!EMAIL_RE.test(email))
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  const guard = guardForm(request, body, "newsletter");
  if ("error" in guard) return guard.error;

  const { error } = await guard.supabase
    .from("newsletter_subscribers")
    .upsert({ email }, { onConflict: "email", ignoreDuplicates: true });

  if (error) {
    console.error("newsletter insert failed:", error.message);
    return NextResponse.json({ error: "Could not subscribe. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
