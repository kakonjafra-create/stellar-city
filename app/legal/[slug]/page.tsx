import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { getSiteContent } from "@/lib/data";
import type { SiteContent } from "@/lib/content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

const SLUG_TO_KEY: Record<string, keyof SiteContent["legal"]> = {
  privacy: "privacy",
  terms: "terms",
  risk: "risk",
  "digital-asset-disclaimer": "disclaimer",
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const key = SLUG_TO_KEY[slug];
  if (!key) return { title: "Legal" };
  const content = await getSiteContent();
  return { title: content.legal[key].title };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  const key = SLUG_TO_KEY[slug];
  if (!key) notFound();

  const content = await getSiteContent();
  const doc = content.legal[key];

  return (
    <>
      <Navbar siteName={content.general.siteName} />
      <main className="bg-cream text-ink">
        <div className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8 sm:pb-36 sm:pt-44">
          <p className="kicker text-navy/60">Legal</p>
          <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.03em]">{doc.title}</h1>

          <div className="mt-8 flex gap-4 rounded-2xl border border-amber-600/25 bg-amber-500/[0.08] p-6">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden />
            <p className="text-sm leading-relaxed text-ink/75">
              This page contains placeholder legal content. It must be reviewed and replaced by
              qualified legal professionals before the website is launched publicly.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {doc.body
              .split(/\n{2,}/)
              .filter(Boolean)
              .map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-ink/75">
                  {paragraph}
                </p>
              ))}
          </div>
        </div>
      </main>
      <Footer general={content.general} />
    </>
  );
}
