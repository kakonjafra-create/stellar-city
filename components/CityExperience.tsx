import type { ExperienceItem } from "@/lib/content";
import { ImagePlaceholder } from "./ui/ImagePlaceholder";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";

/** "City experience" gallery: four districts in an editorial asymmetric grid. */
export function CityExperience({
  kicker,
  title,
  intro,
  items,
}: {
  kicker: string;
  title: string;
  intro: string;
  items: ExperienceItem[];
}) {
  const placeholderLabels = [
    "Add residential photo",
    "Add business district photo",
    "Add green infrastructure photo",
    "Add culture & community photo",
  ];

  return (
    <section id="city" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHeader kicker={kicker} title={title} intro={intro} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className={i % 3 === 0 ? "sm:mt-0" : "sm:mt-10"}>
              <article className="group overflow-hidden rounded-2xl border hairline border bg-navy transition-colors duration-300 hover:border-stellar/30">
                <div className="overflow-hidden">
                  <ImagePlaceholder
                    src={item.image || undefined}
                    alt={item.title}
                    label={placeholderLabels[i] ?? "Add city photo"}
                    className="aspect-[16/10] w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-medium text-stellar tabular">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.01em] text-cream">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-mist">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
