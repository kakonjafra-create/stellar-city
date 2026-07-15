/* eslint-disable @next/next/no-img-element */
import { ImageIcon } from "lucide-react";

/**
 * Elegant media slot. Renders the uploaded image when a URL is set;
 * otherwise an intentional, architectural placeholder panel with a faint
 * blueprint grid and a label describing the photograph to add.
 */
export function ImagePlaceholder({
  src,
  alt,
  label,
  className = "",
  tone = "dark",
}: {
  src?: string;
  alt: string;
  label: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      </div>
    );
  }

  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={`${alt} (image placeholder)`}
      className={`relative overflow-hidden ${
        dark
          ? "bg-gradient-to-br from-navy-3 via-navy to-ink"
          : "bg-gradient-to-br from-cream-2 via-cream to-white"
      } ${className}`}
    >
      {/* blueprint grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `linear-gradient(${dark ? "rgba(91,140,255,0.12)" : "rgba(10,16,31,0.08)"} 1px, transparent 1px),
            linear-gradient(90deg, ${dark ? "rgba(91,140,255,0.12)" : "rgba(10,16,31,0.08)"} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden
        className={`absolute inset-0 ${
          dark
            ? "bg-[radial-gradient(ellipse_at_30%_20%,rgba(143,123,255,0.14),transparent_55%)]"
            : "bg-[radial-gradient(ellipse_at_30%_20%,rgba(91,140,255,0.1),transparent_55%)]"
        }`}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full border ${
            dark ? "border-white/15 text-silver" : "border-ink/15 text-ink/50"
          }`}
        >
          <ImageIcon className="h-5 w-5" aria-hidden />
        </span>
        <span className={`kicker ${dark ? "text-mist" : "text-ink/40"}`}>{label}</span>
      </div>
    </div>
  );
}
