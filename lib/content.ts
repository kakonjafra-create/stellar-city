/**
 * The editable content model for The Stellar City.
 *
 * Every piece of website text lives here as a typed default. When Supabase is
 * configured, rows in the `site_content` table (key -> JSON) override these
 * defaults section by section, so the site works with or without a backend.
 */

export type HeroContent = {
  kicker: string;
  headline: string;
  headlineAccent: string;
  sub: string;
  primaryCta: string;
  secondaryCta: string;
  image: string; // URL; empty = elegant placeholder
};

export type StatItem = {
  value: number | null; // null = text-only stat
  suffix: string;
  text: string; // shown when value is null
  label: string;
  note: string;
};

export type VisionContent = {
  kicker: string;
  title: string;
  paragraphs: string[];
  pillars: string[];
  image: string;
};

export type FounderContent = {
  kicker: string;
  name: string;
  age: string;
  role: string;
  portrait: string;
  signatureImage: string;
  paragraphs: string[];
  statement: string;
  quote: string;
  verificationNote: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  portrait: string;
  bio: string;
  responsibilities: string;
  quote: string;
  social: string; // URL
};

export type VideoContent = {
  title: string;
  description: string;
  poster: string;
  /** "none" until the owner configures a source in /admin */
  sourceType: "none" | "mp4" | "youtube" | "vimeo";
  url: string;
};

export type ExperienceItem = {
  title: string;
  description: string;
  image: string;
};

export type StellarContent = {
  kicker: string;
  title: string;
  intro: string;
  items: { title: string; description: string }[];
  disclaimer: string;
};

export type TokenContent = {
  kicker: string;
  title: string;
  intro: string;
  name: string;
  assetCode: string;
  network: string;
  issuer: string;
  distribution: string;
  totalSupply: string;
  homeDomain: string;
  status: string;
  whitepaperUrl: string;
  stellarExpertUrl: string;
  lobstrUrl: string;
  telegramUrl: string;
  disclaimer: string;
};

export type TimelinePhase = {
  phase: string;
  title: string;
  date: string;
  description: string;
  confirmed: boolean;
};

export type ProjectUpdate = {
  id: string;
  slug: string;
  title: string;
  date: string; // ISO
  summary: string;
  body: string; // paragraphs separated by blank lines
  cover: string;
  published: boolean;
};

export type LegalDoc = { title: string; body: string };

export type SiteContent = {
  general: {
    siteName: string;
    location: string;
    email: string;
    telegramUrl: string;
    xUrl: string;
    linkedinUrl: string;
    instagramUrl: string;
    footerNote: string;
  };
  hero: HeroContent;
  stats: { kicker: string; title: string; items: StatItem[] };
  vision: VisionContent;
  founder: FounderContent;
  team: { kicker: string; title: string; intro: string; members: TeamMember[] };
  video: VideoContent;
  experience: { kicker: string; title: string; intro: string; items: ExperienceItem[] };
  network: { kicker: string; title: string; intro: string };
  stellar: StellarContent;
  token: TokenContent;
  timeline: { kicker: string; title: string; intro: string; phases: TimelinePhase[] };
  updates: { kicker: string; title: string; intro: string };
  investor: { kicker: string; title: string; intro: string; note: string };
  contact: { kicker: string; title: string; intro: string };
  legal: {
    privacy: LegalDoc;
    terms: LegalDoc;
    risk: LegalDoc;
    disclaimer: LegalDoc;
  };
};

export const DEFAULT_CONTENT: SiteContent = {
  general: {
    siteName: "The Stellar City",
    location: "Orange County, California",
    email: "",
    telegramUrl: "",
    xUrl: "",
    linkedinUrl: "",
    instagramUrl: "",
    footerNote:
      "The Stellar City is a proposed development concept. All plans, figures, timelines, and technology integrations described on this site are conceptual and subject to feasibility studies, regulatory review, and government approval.",
  },

  hero: {
    kicker: "A proposed city concept — Orange County, California",
    headline: "A New City",
    headlineAccent: "Is Beginning",
    sub: "A long-term vision for approximately 500,000 residents across 23,000 hectares in Orange County, California.",
    primaryCta: "Discover the Vision",
    secondaryCta: "Watch the Presentation",
    image: "",
  },

  stats: {
    kicker: "The proposal at a glance",
    title: "Scale, considered.",
    items: [
      { value: 500000, suffix: "", text: "", label: "Proposed residents", note: "Long-term planning target" },
      { value: 23000, suffix: "", text: "", label: "Hectares of land", note: "Approximate master-plan area" },
      { value: null, suffix: "", text: "Orange County", label: "California, USA", note: "Proposed location" },
      { value: null, suffix: "", text: "Mixed districts", label: "Residential · Commercial · Green", note: "Conceptual land use" },
    ],
  },

  vision: {
    kicker: "The Vision",
    title: "A city designed as one continuous idea.",
    paragraphs: [
      "The Stellar City is a proposed master-planned community that treats a city as a single, coherent design problem — where homes, workplaces, parks, and infrastructure are conceived together rather than assembled by accident.",
      "The concept combines residential neighborhoods with business and innovation districts, continuous green space, and smart transportation — supported by sustainable infrastructure planned from the first drawing, not retrofitted later.",
      "Daily life would run on familiar US dollar payments, while the Stellar blockchain is being explored as an additional layer for transparent records, tokenized real-estate concepts, and fast, low-cost payments.",
    ],
    pillars: [
      "Residential communities",
      "Business & innovation districts",
      "Green spaces",
      "Sustainable infrastructure",
      "Smart transportation",
      "USD payments & Stellar integration",
    ],
    image: "",
  },

  founder: {
    kicker: "The Founder",
    name: "Founder Name",
    age: "94",
    role: "Founder & Chairman",
    portrait: "",
    signatureImage: "",
    paragraphs: [
      "[Editable biography — confirm before publishing.] The project story describes a founder with more than six decades of experience in master-planned community development in Irvine, California — work that helped shape one of America's most studied planned cities.",
      "[Editable biography — confirm before publishing.] After a lifetime spent watching Irvine grow from ranch land into a city of hundreds of thousands, the founder proposes to apply those lessons — long-horizon planning, patient capital, and design discipline — to a new city for the next century.",
    ],
    statement:
      "[Editable personal statement — confirm before publishing.] \"I have spent my life learning what makes a city work. The Stellar City is a proposal to apply everything we have learned — carefully, patiently, and in the open.\"",
    quote: "Cities are not built in years. They are built in generations.",
    verificationNote:
      "Founder biography shown here is placeholder text supplied by the project and must be verified before publication.",
  },

  team: {
    kicker: "Leadership",
    title: "Experience, assembled.",
    intro:
      "A leadership group drawn from city development, real estate, and infrastructure. Biographies below are editable placeholders — verify all credentials before publishing.",
    members: [
      {
        id: "frank-abeling",
        name: "Frank Abeling",
        role: "Position — to be confirmed",
        portrait: "",
        bio: "[Editable placeholder — add a verified biography for Frank Abeling before publishing.]",
        responsibilities: "[Editable — areas of responsibility to be confirmed.]",
        quote: "[Editable — add an approved quote.]",
        social: "",
      },
      {
        id: "jonathan-brinsden",
        name: "Jonathan Brinsden",
        role: "Position — to be confirmed",
        portrait: "",
        bio: "[Editable placeholder — add a verified biography for Jonathan Brinsden before publishing.]",
        responsibilities: "[Editable — areas of responsibility to be confirmed.]",
        quote: "[Editable — add an approved quote.]",
        social: "",
      },
      {
        id: "future-member",
        name: "Future Team Member",
        role: "Position open",
        portrait: "",
        bio: "Additional leadership profiles will be announced as the team grows.",
        responsibilities: "",
        quote: "",
        social: "",
      },
    ],
  },

  video: {
    title: "The Presentation",
    description:
      "A cinematic introduction to the proposed Stellar City — the land, the plan, and the long-term vision.",
    poster: "",
    sourceType: "none",
    url: "",
  },

  experience: {
    kicker: "The City",
    title: "Four ways to live one city.",
    intro:
      "The master-plan concept organizes daily life into connected districts — each with its own character, all within reach of green space.",
    items: [
      {
        title: "Residential districts",
        description:
          "Neighborhoods planned around walkable streets, schools, and shared courtyards — from family homes to modern apartments.",
        image: "",
      },
      {
        title: "Business & innovation",
        description:
          "A commercial core designed for companies of every size, with space reserved for research, startups, and advanced industry.",
        image: "",
      },
      {
        title: "Green infrastructure",
        description:
          "Continuous parkland, shaded corridors, and water-conscious landscaping woven through every district — not appended to the edge.",
        image: "",
      },
      {
        title: "Culture & community",
        description:
          "Civic spaces, galleries, markets, and gathering places intended to give the city a life beyond its buildings.",
        image: "",
      },
    ],
  },

  network: {
    kicker: "The Network",
    title: "One city, connected by design.",
    intro:
      "A conceptual view of how Stellar technology could link the systems a city runs on — from property records to everyday payments. Illustrative only; no live network data is shown.",
  },

  stellar: {
    kicker: "Technology",
    title: "Where Stellar could fit.",
    intro:
      "The Stellar network is being explored as an optional digital layer alongside traditional USD payments. Possible applications under consideration:",
    items: [
      {
        title: "Digital asset records",
        description: "Tamper-evident records of city-related digital assets, maintained on a public ledger.",
      },
      {
        title: "Tokenized real-estate concepts",
        description: "Exploring how property-linked digital instruments could be represented, subject to legal and regulatory review.",
      },
      {
        title: "Fast international payments",
        description: "Near-instant, low-cost transfers for residents and businesses with global connections.",
      },
      {
        title: "Transparent public transactions",
        description: "Public-facing records for selected city transactions, open to inspection by anyone.",
      },
      {
        title: "USD interoperability",
        description: "Everyday life stays on familiar dollar payments; blockchain rails remain optional, never required.",
      },
    ],
    disclaimer:
      "Token ownership does not automatically provide property ownership, equity, residency rights, legal title, or any guaranteed return. All blockchain integrations described here are conceptual and subject to legal, regulatory, and technical review.",
  },

  token: {
    kicker: "The Token",
    title: "Token details.",
    intro:
      "Technical details of the project token on the Stellar network. Fields below are published only once confirmed — empty fields are intentionally blank.",
    name: "",
    assetCode: "",
    network: "Stellar",
    issuer: "",
    distribution: "",
    totalSupply: "",
    homeDomain: "",
    status: "To be announced",
    whitepaperUrl: "",
    stellarExpertUrl: "",
    lobstrUrl: "",
    telegramUrl: "",
    disclaimer:
      "No token price, trading volume, holder count, or return is stated anywhere on this site. Token ownership does not provide property ownership, equity, residency, or legal title. A proposed permanent 1% micro-tax intended to support premium city maintenance is a concept under study and is not a commitment.",
  },

  timeline: {
    kicker: "Timeline",
    title: "A century begins with a plan.",
    intro:
      "Proposed development stages. All dates and phases are conceptual and subject to feasibility studies and approvals.",
    phases: [
      { phase: "01", title: "Vision", date: "Proposed", description: "Concept definition, master-plan principles, and early community dialogue.", confirmed: false },
      { phase: "02", title: "Planning", date: "Proposed", description: "Feasibility studies, environmental review, land strategy, and regulatory engagement.", confirmed: false },
      { phase: "03", title: "Infrastructure", date: "Proposed", description: "Core utilities, transport corridors, and green framework ahead of vertical construction.", confirmed: false },
      { phase: "04", title: "First districts", date: "Proposed", description: "Initial residential and commercial districts open, anchored by public space.", confirmed: false },
      { phase: "05", title: "Expansion", date: "Proposed", description: "Phased growth across the master plan as demand and approvals allow.", confirmed: false },
      { phase: "06", title: "Long-term development", date: "Proposed", description: "A multi-generation build-out toward the full 23,000-hectare vision.", confirmed: false },
    ],
  },

  updates: {
    kicker: "Updates",
    title: "Project journal.",
    intro: "News and progress notes from the team, published as the proposal develops.",
  },

  investor: {
    kicker: "Investor Interest",
    title: "Register your interest.",
    intro:
      "If you would like to receive information about The Stellar City as the proposal develops, share a few details below. This form expresses interest only — it is not an offer, solicitation, or commitment of any kind.",
    note: "Submissions are stored securely and used solely to contact you about this project.",
  },

  contact: {
    kicker: "Contact",
    title: "Talk to the team.",
    intro: "Questions, ideas, press, or partnerships — send a message and the team will respond.",
  },

  legal: {
    privacy: {
      title: "Privacy Policy",
      body: "This is placeholder legal text and must be reviewed and replaced by qualified legal professionals before launch.\n\nThis Privacy Policy describes how The Stellar City project collects, uses, and protects personal information submitted through this website, including contact messages, investor-interest submissions, and newsletter subscriptions.\n\nInformation you submit is stored securely and used only to respond to your enquiry or to send project updates you have requested. We do not sell personal data.\n\nYou may request access to, correction of, or deletion of your personal data at any time by contacting the team.",
    },
    terms: {
      title: "Terms of Use",
      body: "This is placeholder legal text and must be reviewed and replaced by qualified legal professionals before launch.\n\nThis website presents a proposed development concept. Nothing on this site constitutes an offer to sell, a solicitation to buy, or a commitment to develop. All plans, figures, images, and timelines are conceptual and subject to change without notice.\n\nUse of this website does not create any relationship between you and the project. Content is provided for information only.",
    },
    risk: {
      title: "Risk Disclosure",
      body: "This is placeholder legal text and must be reviewed and replaced by qualified legal professionals before launch.\n\nThe Stellar City is a proposed project. It has not received government approvals, permits, or entitlements unless expressly stated otherwise in writing. Development may be delayed, modified, or may not proceed at all.\n\nAny digital asset associated with the project may lose some or all of its value. Digital assets are volatile, may be illiquid, and may be affected by regulatory change. Never commit funds you cannot afford to lose.\n\nNothing on this website is investment, legal, or tax advice.",
    },
    disclaimer: {
      title: "Digital Asset Disclaimer",
      body: "This is placeholder legal text and must be reviewed and replaced by qualified legal professionals before launch.\n\nAny token referenced on this website is a digital asset on the Stellar network. Token ownership does not automatically provide property ownership, equity, residency rights, legal title, dividends, or any guaranteed return.\n\nThe proposed 1% micro-tax concept intended to support premium city maintenance is a concept under study, is not implemented, and is not a commitment.\n\nNo statement on this website should be read as a prediction of token value. The project does not publish price targets, expected returns, or trading advice.",
    },
  },
};

/** Section keys that can be overridden from the `site_content` table. */
export type ContentKey = keyof SiteContent;

export const CONTENT_KEYS = Object.keys(DEFAULT_CONTENT) as ContentKey[];

/** Shallow-merge a stored section over its default so new fields never break old data. */
export function mergeSection<K extends ContentKey>(
  key: K,
  stored: unknown
): SiteContent[K] {
  const def = DEFAULT_CONTENT[key];
  if (!stored || typeof stored !== "object") return def;
  return { ...def, ...(stored as object) } as SiteContent[K];
}
