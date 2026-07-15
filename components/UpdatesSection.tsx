import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectUpdate } from "@/lib/content";
import { ImagePlaceholder } from "./ui/ImagePlaceholder";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** Project journal preview on warm white — latest three posts. */
export function UpdatesSection({
  kicker,
  title,
  intro,
  updates,
}: {
  kicker: string;
  title: string;
  intro: string;
  updates: ProjectUpdate[];
}) {
  const latest = updates.slice(0, 3);

  return (
    <section id="updates" className="scroll-mt-20 bg-cream text-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader kicker={kicker} title={title} intro={intro} tone="light" />
          {updates.length > 3 && (
            <Reveal delay={0.1}>
              <Link
                href="/updates"
                className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-stellar"
              >
                All updates <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          )}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {latest.map((update, i) => (
            <Reveal key={update.id} delay={i * 0.08}>
              <Link
                href={`/updates/${update.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border hairline-dark border bg-white shadow-[0_20px_60px_-45px_rgba(10,16,31,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_-40px_rgba(10,16,31,0.5)]"
              >
                <div className="overflow-hidden">
                  <ImagePlaceholder
                    src={update.cover || undefined}
                    alt={update.title}
                    label="Add update cover"
                    tone="light"
                    className="aspect-[16/9] w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <time dateTime={update.date} className="text-xs font-medium text-ink/45">
                    {formatDate(update.date)}
                  </time>
                  <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.01em]">
                    {update.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/65">
                    {update.summary}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-navy transition-colors group-hover:text-stellar">
                    Read more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
