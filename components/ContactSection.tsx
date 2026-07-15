"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";
import {
  Field,
  FormStatus,
  Honeypot,
  SubmitButton,
  TextArea,
  TextInput,
} from "./ui/form";

/** Contact form + newsletter signup, side by side. */
export function ContactSection({
  kicker,
  title,
  intro,
  telegramUrl,
}: {
  kicker: string;
  title: string;
  intro: string;
  telegramUrl: string;
}) {
  return (
    <section id="contact" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHeader kicker={kicker} title={title} intro={intro} />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.1}>
              <NewsletterCard />
            </Reveal>
            {telegramUrl ? (
              <Reveal delay={0.15}>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border hairline border bg-navy p-7 transition-colors duration-300 hover:border-stellar/40"
                >
                  <div>
                    <p className="text-base font-semibold text-cream">Community on Telegram</p>
                    <p className="mt-1 text-sm text-mist">Join the conversation.</p>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-silver transition-all duration-300 group-hover:border-stellar group-hover:text-stellar">
                    <Send className="h-5 w-5" aria-hidden />
                  </span>
                </a>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const errors: Record<string, string> = {};
    if (!String(data.name).trim()) errors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(data.email))) errors.email = "Please enter a valid email address.";
    if (!String(data.message).trim()) errors.message = "Please write a message.";
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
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
    <form onSubmit={onSubmit} noValidate className="relative grid h-full gap-5 rounded-2xl border hairline border bg-navy p-6 sm:grid-cols-2 sm:p-9">
      <Honeypot />
      <Field label="Name" htmlFor="ct-name" required error={fieldErrors.name}>
        <TextInput id="ct-name" name="name" autoComplete="name" required />
      </Field>
      <Field label="Email" htmlFor="ct-email" required error={fieldErrors.email}>
        <TextInput id="ct-email" name="email" type="email" autoComplete="email" required />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Subject" htmlFor="ct-subject">
          <TextInput id="ct-subject" name="subject" />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="Message" htmlFor="ct-message" required error={fieldErrors.message}>
          <TextArea id="ct-message" name="message" rows={5} required />
        </Field>
      </div>
      <div className="sm:col-span-2 space-y-4">
        <FormStatus
          status={status}
          successMessage="Message sent — thank you. The team will respond soon."
          errorMessage={errorMsg}
        />
        <SubmitButton loading={status === "loading"}>Send message</SubmitButton>
      </div>
    </form>
  );
}

function NewsletterCard() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!/^\S+@\S+\.\S+$/.test(String(data.email))) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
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
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-2xl border hairline border bg-navy p-7 sm:p-9">
      <Honeypot />
      <p className="text-base font-semibold text-cream">Follow the project</p>
      <p className="mt-1 text-sm leading-relaxed text-mist">
        Occasional updates on the proposal. No spam, unsubscribe anytime.
      </p>
      <div className="mt-5">
        <Field label="Email" htmlFor="nl-email" required>
          <TextInput id="nl-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </Field>
      </div>
      <div className="mt-4 space-y-4">
        <FormStatus
          status={status}
          successMessage="Subscribed — welcome aboard."
          errorMessage={errorMsg}
        />
        <SubmitButton loading={status === "loading"}>Subscribe</SubmitButton>
      </div>
    </form>
  );
}
