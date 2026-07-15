"use client";

import { useState, type FormEvent } from "react";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";
import {
  Field,
  FormStatus,
  Honeypot,
  Select,
  SubmitButton,
  TextArea,
  TextInput,
} from "./ui/form";

const INTEREST_AREAS = [
  "Residential real estate",
  "Commercial real estate",
  "Infrastructure",
  "Technology & Stellar integration",
  "Community & partnerships",
  "General interest",
];

const INTEREST_RANGES = [
  "Prefer not to say",
  "Under $50,000",
  "$50,000 – $250,000",
  "$250,000 – $1,000,000",
  "Over $1,000,000",
];

/** Investor-interest form. Neutral wording: registers interest only. */
export function InvestorForm({
  kicker,
  title,
  intro,
  note,
}: {
  kicker: string;
  title: string;
  intro: string;
  note: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const errors: Record<string, string> = {};
    if (!String(data.full_name).trim()) errors.full_name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(String(data.email))) errors.email = "Please enter a valid email address.";
    if (!data.consent) errors.consent = "Please confirm consent so we may contact you.";
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/investor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(json.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <section id="invest" className="scroll-mt-20 relative overflow-hidden border-t hairline bg-navy">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_90%,rgba(143,123,255,0.1),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader kicker={kicker} title={title} intro={intro} />
            <Reveal delay={0.15}>
              <p className="mt-6 text-xs leading-relaxed text-mist">{note}</p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={onSubmit} noValidate className="relative grid gap-5 rounded-2xl border hairline border bg-ink/50 p-6 sm:grid-cols-2 sm:p-9">
              <Honeypot />

              <Field label="Full name" htmlFor="inv-name" required error={fieldErrors.full_name}>
                <TextInput id="inv-name" name="full_name" autoComplete="name" required />
              </Field>
              <Field label="Email" htmlFor="inv-email" required error={fieldErrors.email}>
                <TextInput id="inv-email" name="email" type="email" autoComplete="email" required />
              </Field>
              <Field label="Phone" htmlFor="inv-phone">
                <TextInput id="inv-phone" name="phone" type="tel" autoComplete="tel" />
              </Field>
              <Field label="Country" htmlFor="inv-country">
                <TextInput id="inv-country" name="country" autoComplete="country-name" />
              </Field>
              <Field label="Company" htmlFor="inv-company">
                <TextInput id="inv-company" name="company" autoComplete="organization" />
              </Field>
              <Field label="Area of interest" htmlFor="inv-area">
                <Select id="inv-area" name="interest_area" defaultValue={INTEREST_AREAS[5]}>
                  {INTEREST_AREAS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </Select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Estimated interest range" htmlFor="inv-range">
                  <Select id="inv-range" name="interest_range" defaultValue={INTEREST_RANGES[0]}>
                    {INTEREST_RANGES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </Select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Message" htmlFor="inv-message">
                  <TextArea id="inv-message" name="message" rows={4} placeholder="Tell us what interests you about the project." />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-xs leading-relaxed text-mist">
                  <input
                    type="checkbox"
                    name="consent"
                    value="yes"
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#5b8cff]"
                  />
                  I consent to being contacted about The Stellar City project and understand this
                  submission expresses interest only and is not an offer, commitment, or investment.
                </label>
                {fieldErrors.consent ? (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">{fieldErrors.consent}</p>
                ) : null}
              </div>

              <div className="sm:col-span-2 space-y-4">
                <FormStatus
                  status={status}
                  successMessage="Thank you — your interest has been registered. The team will be in touch."
                  errorMessage={errorMsg}
                />
                <SubmitButton loading={status === "loading"}>Register interest</SubmitButton>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
