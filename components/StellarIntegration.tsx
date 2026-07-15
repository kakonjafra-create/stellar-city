import { AlertCircle, FileCheck2, Globe2, Landmark, Layers, Wallet } from "lucide-react";
import type { StellarContent } from "@/lib/content";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";

const ICONS = [FileCheck2, Layers, Globe2, Landmark, Wallet];

/** Possible Stellar-network applications, with a clear legal disclaimer. */
export function StellarIntegration({ content }: { content: StellarContent }) {
  return (
    <section id="technology" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHeader kicker={content.kicker} title={content.title} intro={content.intro} />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={item.title} delay={i * 0.06} className="group bg-ink p-8 transition-colors duration-300 hover:bg-navy">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border hairline border text-stellar transition-colors duration-300 group-hover:border-stellar/50">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em] text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{item.description}</p>
              </Reveal>
            );
          })}
          {/* filler cell keeps the grid rhythm on 3-col layouts */}
          <Reveal delay={0.3} className="hidden bg-ink p-8 lg:block">
            <div aria-hidden className="flex h-full items-end">
              <p className="font-serif italic text-2xl text-silver/40">
                Optional rails. Familiar money.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-8 flex gap-4 rounded-2xl border border-violet/25 bg-violet/[0.06] p-6 sm:p-7">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-violet" aria-hidden />
            <p className="text-sm leading-relaxed text-silver/85">{content.disclaimer}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
