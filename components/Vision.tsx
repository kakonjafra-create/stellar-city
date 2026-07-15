import type { VisionContent } from "@/lib/content";
import { ImagePlaceholder } from "./ui/ImagePlaceholder";
import { Reveal } from "./ui/Reveal";

/** Editorial vision section on warm white — magazine layout with one large image. */
export function Vision({ content }: { content: VisionContent }) {
  return (
    <section id="vision" className="scroll-mt-20 bg-cream text-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker text-navy/60">{content.kicker}</p>
              <h2 className="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.05] tracking-[-0.03em] text-balance">
                {content.title}
              </h2>
            </Reveal>
            <div className="mt-8 space-y-5">
              {content.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.08 * i}>
                  <p className="text-base sm:text-lg leading-relaxed text-ink/70">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <Reveal delay={0.15}>
              <ImagePlaceholder
                src={content.image || undefined}
                alt="Master-plan visualization of The Stellar City"
                label="Add master-plan image"
                tone="light"
                className="aspect-[4/3] w-full rounded-2xl border hairline-dark border shadow-[0_30px_80px_-40px_rgba(10,16,31,0.35)]"
              />
            </Reveal>

            <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
              {content.pillars.map((pillar, i) => (
                <Reveal as="li" key={pillar} delay={0.05 * i} className="flex items-start gap-3">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-stellar to-violet" />
                  <span className="text-sm font-medium leading-snug text-ink/80">{pillar}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
