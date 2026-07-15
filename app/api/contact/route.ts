import { NextResponse } from "next/server";
import { EMAIL_RE, guardForm, str } from "@/lib/forms";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const subject = str(body.subject, 200);
  const message = str(body.message, 5000);

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email))
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!message) return NextResponse.json({ error: "Please write a message." }, { status: 400 });

  const guard = guardForm(request, body, "contact");
  if ("error" in guard) return guard.error;

  const { error } = await guard.supabase
    .from("contact_messages")
    .insert({ name, email, subject, message });

  if (error) {
    console.error("contact insert failed:", error.message);
    return NextResponse.json({ error: "Could not save your message. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
