import { NextResponse } from "next/server";
import { EMAIL_RE, guardForm, str } from "@/lib/forms";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const full_name = str(body.full_name, 160);
  const email = str(body.email, 200);

  if (!full_name)
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  if (!EMAIL_RE.test(email))
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (body.consent !== "yes" && body.consent !== true)
    return NextResponse.json({ error: "Consent is required so we may contact you." }, { status: 400 });

  const guard = guardForm(request, body, "investor");
  if ("error" in guard) return guard.error;

  const { error } = await guard.supabase.from("investor_submissions").insert({
    full_name,
    email,
    phone: str(body.phone, 60),
    country: str(body.country, 120),
    company: str(body.company, 200),
    interest_area: str(body.interest_area, 120),
    interest_range: str(body.interest_range, 120),
    message: str(body.message, 5000),
    consent: true,
  });

  if (error) {
    console.error("investor insert failed:", error.message);
    return NextResponse.json({ error: "Could not save your submission. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
