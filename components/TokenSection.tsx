import { BookOpen, ExternalLink, Send, ShoppingBag } from "lucide-react";
import type { TokenContent } from "@/lib/content";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";

/**
 * Token details panel. Every field is editable from /admin; empty fields
 * render as "To be announced" and buttons without a configured URL are hidden.
 */
export function TokenSection({ token }: { token: TokenContent }) {
  const fields: { label: string; value: string; mono?: boolean }[] = [
    { label: "Token name", value: token.name },
    { label: "Asset code", value: token.assetCode, mono: true },
    { label: "Network", value: token.network },
    { label: "Issuer address", value: token.issuer, mono: true },
    { label: "Distribution address", value: token.distribution, mono: true },
    { label: "Total supply", value: token.totalSupply, mono: true },
    { label: "Home domain", value: token.homeDomain, mono: true },
    { label: "Asset status", value: token.status },
  ];

  const buttons = [
    { label: "Buy on LOBSTR", url: token.lobstrUrl, icon: ShoppingBag, primary: true },
    { label: "View on Stellar Expert", url: token.stellarExpertUrl, icon: ExternalLink, primary: false },
    { label: "Join Telegram", url: token.telegramUrl, icon: Send, primary: false },
    { label: "Read Whitepaper", url: token.whitepaperUrl, icon: BookOpen, primary: false },
  ].filter((b) => Boolean(b.url));

  return (
    <section id="token" className="scroll-mt-20 relative overflow-hidden border-y hairline bg-navy">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(91,140,255,0.1),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHeader kicker={token.kicker} title={token.title} intro={token.intro} />

        <Reveal delay={0.1}>
          <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-white/5 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.label} className="bg-navy px-7 py-6">
                <dt className="kicker text-mist">{field.label}</dt>
                <dd
                  className={`mt-2 break-all text-cream ${
                    field.mono ? "font-mono text-sm" : "text-base font-medium"
                  } ${!field.value ? "text-mist/70 italic" : ""}`}
                >
                  {field.value || "To be announced"}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {buttons.length > 0 && (
          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-4">
            {buttons.map((button) => {
              const Icon = button.icon;
              return (
                <a
                  key={button.label}
                  href={button.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-12 items-center gap-2.5 rounded-full px-7 text-sm font-semibold transition-all duration-300 ${
                    button.primary
                      ? "bg-cream text-ink hover:bg-white hover:shadow-[0_0_40px_rgba(91,140,255,0.35)]"
                      : "border border-white/15 text-cream hover:border-stellar/60 hover:bg-stellar/10"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {button.label}
                </a>
              );
            })}
          </Reveal>
        )}

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-mist">{token.disclaimer}</p>
        </Reveal>
      </div>
    </section>
  );
}
