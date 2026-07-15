import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "./rate-limit";
import { getSupabaseAdmin } from "./supabase";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Shared guards for the public form endpoints. */

export const EMAIL_RE = /^\S+@\S+\.\S+$/;

export function str(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Runs the common checks (honeypot, rate limit, backend configured) and
 * returns either an error response or the Supabase client to write with.
 */
export function guardForm(
  request: Request,
  body: Record<string, unknown>,
  route: string
): { error: NextResponse } | { supabase: SupabaseClient } {
  // Honeypot: bots fill the invisible "website" field. Pretend success.
  if (str(body.website)) {
    return { error: NextResponse.json({ ok: true }) };
  }

  const limited = rateLimit(`${route}:${clientIp(request)}`);
  if (!limited.ok) {
    return {
      error: NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429, headers: { "Retry-After": String(limited.retryAfterSeconds) } }
      ),
    };
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return {
      error: NextResponse.json(
        { error: "The form backend is not configured yet. Please try again later." },
        { status: 503 }
      ),
    };
  }

  return { supabase };
}
