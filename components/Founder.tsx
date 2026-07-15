import { PenLine } from "lucide-react";
import type { FounderContent } from "@/lib/content";
import { ImagePlaceholder } from "./ui/ImagePlaceholder";
import { Reveal } from "./ui/Reveal";

/** Founder presentation: large portrait, biography, statement, quote, signature. */
export function Founder({ content }: { content: FounderContent }) {
  return (
    <section id="founder" className="scroll-mt-20 relative overflow-hidden bg-ink">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_30%,rgba(91,140,255,0.08),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <ImagePlaceholder
                src={content.portrait || undefined}
                alt={`Portrait of ${content.name}`}
                label="Add founder portrait"
                className="aspect-[4/5] w-full rounded-2xl border hairline border"
              />
            </Reveal>
            <Reveal delay={0.15} className="mt-6 rounded-xl border hairline border bg-navy/60 p-5">
              <p className="text-xs leading-relaxed text-mist">{content.verificationNote}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="kicker text-stellar">{content.kicker}</p>
              <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-metal text-balance">
                {content.name}
              </h2>
              <p className="mt-3 text-sm font-medium text-silver">
                {content.role}
                {content.age ? <span className="text-mist"> · {content.age}</span> : null}
              </p>
            </Reveal>

            <div className="mt-8 space-y-5">
              {content.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.08 * i}>
                  <p className="text-base leading-relaxed text-silver/85 sm:text-lg">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <p className="mt-8 border-l-2 border-stellar/60 pl-5 text-base leading-relaxed text-silver/75 italic">
                {content.statement}
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <blockquote className="mt-12 font-serif text-2xl sm:text-3xl italic leading-snug text-cream">
                &ldquo;{content.quote}&rdquo;
              </blockquote>
            </Reveal>

            <Reveal delay={0.3} className="mt-10 flex items-end gap-6">
              {content.signatureImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={content.signatureImage}
                  alt={`Signature of ${content.name}`}
                  className="h-16 w-auto opacity-90"
                />
              ) : (
                <div className="flex h-16 w-52 items-center justify-center gap-2 rounded-lg border border-dashed border-white/15 text-mist">
                  <PenLine className="h-4 w-4" aria-hidden />
                  <span className="kicker">Signature</span>
                </div>
              )}
              <div className="pb-1">
                <p className="text-sm font-medium text-cream">{content.name}</p>
                <p className="text-xs text-mist">{content.role}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
