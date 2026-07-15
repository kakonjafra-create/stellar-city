import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteContent, getUpdates } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { formatDate } from "@/components/UpdatesSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Project Updates" };

export default async function UpdatesPage() {
  const [content, updates] = await Promise.all([getSiteContent(), getUpdates()]);

  return (
    <>
      <Navbar siteName={content.general.siteName} />
      <main className="bg-cream text-ink">
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-36 sm:px-8 sm:pb-36 sm:pt-44">
          <Reveal>
            <p className="kicker text-navy/60">{content.updates.kicker}</p>
            <h1 className="mt-4 text-4xl sm:text-6xl font-semibold tracking-[-0.03em]">
              {content.updates.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ink/60">
              {content.updates.intro}
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {updates.map((update, i) => (
              <Reveal key={update.id} delay={(i % 3) * 0.08}>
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
                    <h2 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.01em]">
                      {update.title}
                    </h2>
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
      </main>
      <Footer general={content.general} />
    </>
  );
}
