import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getSiteContent, getUpdateBySlug } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { formatDate } from "@/components/UpdatesSection";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const update = await getUpdateBySlug(slug);
  return { title: update?.title ?? "Update" };
}

export default async function UpdatePage({ params }: Props) {
  const { slug } = await params;
  const [content, update] = await Promise.all([getSiteContent(), getUpdateBySlug(slug)]);
  if (!update) notFound();

  return (
    <>
      <Navbar siteName={content.general.siteName} />
      <main className="bg-cream text-ink">
        <article className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8 sm:pb-36 sm:pt-44">
          <Link
            href="/updates"
            className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-stellar"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> All updates
          </Link>

          <header className="mt-8">
            <time dateTime={update.date} className="text-sm font-medium text-ink/45">
              {formatDate(update.date)}
            </time>
            <h1 className="mt-3 text-3xl sm:text-5xl font-semibold leading-[1.1] tracking-[-0.03em] text-balance">
              {update.title}
            </h1>
            {update.summary ? (
              <p className="mt-5 text-lg leading-relaxed text-ink/60">{update.summary}</p>
            ) : null}
          </header>

          <ImagePlaceholder
            src={update.cover || undefined}
            alt={update.title}
            label="Add update cover"
            tone="light"
            className="mt-10 aspect-[16/9] w-full rounded-2xl border hairline-dark border"
          />

          <div className="mt-10 space-y-6">
            {update.body
              .split(/\n{2,}/)
              .filter(Boolean)
              .map((paragraph, i) => (
                <p key={i} className="text-base sm:text-lg leading-relaxed text-ink/75">
                  {paragraph}
                </p>
              ))}
          </div>
        </article>
      </main>
      <Footer general={content.general} />
    </>
  );
}
