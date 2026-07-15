import { getSupabase } from "./supabase";
import {
  DEFAULT_CONTENT,
  mergeSection,
  type ContentKey,
  type ProjectUpdate,
  type SiteContent,
} from "./content";

/** Load the full site content: Supabase overrides merged over defaults. */
export async function getSiteContent(): Promise<SiteContent> {
  const supabase = getSupabase();
  if (!supabase) return DEFAULT_CONTENT;

  try {
    const { data, error } = await supabase.from("site_content").select("key, value");
    if (error || !data) return DEFAULT_CONTENT;

    const content = { ...DEFAULT_CONTENT };
    for (const row of data) {
      const key = row.key as ContentKey;
      if (key in DEFAULT_CONTENT) {
        (content as Record<string, unknown>)[key] = mergeSection(key, row.value);
      }
    }
    return content;
  } catch {
    return DEFAULT_CONTENT;
  }
}

const SAMPLE_UPDATES: ProjectUpdate[] = [
  {
    id: "sample-1",
    slug: "welcome-to-the-stellar-city",
    title: "Introducing The Stellar City proposal",
    date: "2026-07-01",
    summary:
      "An overview of the proposed city concept — the land, the scale, and the long-term thinking behind it. (Sample post — replace from the admin panel.)",
    body: "This is a sample project update. Replace it from the admin panel at /admin.\n\nThe Stellar City is a proposed master-planned city concept for approximately 500,000 residents across 23,000 hectares in Orange County, California. This journal will document the proposal as it develops — planning studies, design work, and community dialogue.\n\nAll plans described here are conceptual and subject to feasibility studies, regulatory review, and government approval.",
    cover: "",
    published: true,
  },
];

/** Published updates, newest first. Falls back to one sample post. */
export async function getUpdates(): Promise<ProjectUpdate[]> {
  const supabase = getSupabase();
  if (!supabase) return SAMPLE_UPDATES;
  try {
    const { data, error } = await supabase
      .from("project_updates")
      .select("*")
      .eq("published", true)
      .order("date", { ascending: false });
    if (error || !data || data.length === 0) return SAMPLE_UPDATES;
    return data as ProjectUpdate[];
  } catch {
    return SAMPLE_UPDATES;
  }
}

export async function getUpdateBySlug(slug: string): Promise<ProjectUpdate | null> {
  const updates = await getUpdates();
  return updates.find((u) => u.slug === slug) ?? null;
}
