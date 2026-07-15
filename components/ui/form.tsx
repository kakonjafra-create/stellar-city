"use client";

import { Loader2 } from "lucide-react";
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

/** Shared dark-theme form primitives so every form on the site matches. */

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-navy-3/60 px-4 py-3.5 text-sm text-cream placeholder:text-mist/60 transition-colors duration-200 focus:border-stellar/60 focus:outline-none focus:ring-2 focus:ring-stellar/25";

export function Field({
  label,
  required,
  error,
  children,
  htmlFor,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  htmlFor: string;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-medium tracking-wide text-silver">
        {label}
        {required && <span className="ml-1 text-stellar" aria-hidden>*</span>}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${fieldClass} ${props.className ?? ""}`} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${fieldClass} resize-y ${props.className ?? ""}`} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} className={`${fieldClass} appearance-none ${props.className ?? ""}`}>
      {props.children}
    </select>
  );
}

/** Honeypot field — invisible to people, tempting to bots. */
export function Honeypot() {
  return (
    <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
      <label>
        Company website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({
  children,
  loading,
}: {
  children: ReactNode;
  loading: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-cream px-8 text-sm font-semibold text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(91,140,255,0.3)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export function FormStatus({
  status,
  successMessage,
  errorMessage,
}: {
  status: "idle" | "loading" | "success" | "error";
  successMessage: string;
  errorMessage: string;
}) {
  if (status === "success") {
    return (
      <p role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
        {successMessage}
      </p>
    );
  }
  if (status === "error") {
    return (
      <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
        {errorMessage}
      </p>
    );
  }
  return null;
}
