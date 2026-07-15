import { Reveal } from "./Reveal";

/**
 * Shared editorial section header: small-caps kicker + large display title.
 * `tone` matches the section background (dark navy vs warm white).
 */
export function SectionHeader({
  kicker,
  title,
  intro,
  tone = "dark",
  align = "left",
}: {
  kicker: string;
  title: string;
  intro?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      <p className={`kicker ${dark ? "text-stellar" : "text-navy/60"}`}>{kicker}</p>
      <h2
        className={`mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-balance ${
          dark ? "text-metal" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-6 max-w-2xl text-base sm:text-lg leading-relaxed ${
            dark ? "text-mist" : "text-ink/60"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
