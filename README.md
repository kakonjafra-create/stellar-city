# The Stellar City — Website

A premium, cinematic website for The Stellar City: a proposed master-planned city concept
for approximately 500,000 residents across 23,000 hectares in Orange County, California.

Built with **Next.js 16 · TypeScript · Tailwind CSS 4 · Framer Motion · Supabase**.

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site runs immediately with built-in default content —
Supabase is only needed for forms, the admin panel, and content editing.

> Node.js 20+ is required. On this machine Node v24 was installed to
> `~/.local/node-v24.18.0-darwin-arm64` and added to `~/.zshrc`.

## Full setup (backend + admin)

1. **Create a Supabase project** (free) at [supabase.com](https://supabase.com).
2. **Run the schema**: open *SQL Editor → New query*, paste the contents of
   [`supabase/schema.sql`](supabase/schema.sql), and run it. This creates the content,
   updates, and form tables plus a public `media` storage bucket.
3. **Configure environment**: copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` — *Project Settings → API*
   - `SUPABASE_SERVICE_ROLE_KEY` — same page (server-only; never commit it)
   - `ADMIN_PASSWORD` — a long password of your choosing for `/admin`
4. Restart `npm run dev`.

## The admin panel — `/admin`

Sign in with `ADMIN_PASSWORD`. From there you can:

- **Edit every piece of website text** (hero, vision, stats, copy for all sections)
- **Edit founder details** and the verification note
- **Edit leadership profiles** (add/remove/reorder members)
- **Upload and replace images** (any image field has an Upload button → Supabase storage)
- **Add the presentation video** — set *Source type* to `mp4`, `youtube`, or `vimeo` and paste
  the URL (or upload an mp4 via the poster field's Upload button and paste its URL)
- **Edit token details** — fields left empty show "To be announced"; buttons (LOBSTR,
  Stellar Expert, Telegram, Whitepaper) stay hidden until their URL is set
- **Edit the timeline**, legal pages, and social links
- **Add project updates** (news posts with cover, summary, body, draft/published state)
- **View contact messages, investor submissions, and newsletter subscribers**
- **Export any submission table as CSV**

Changes save to Supabase and appear on the site immediately (pages render dynamically).

## Content honesty rules (already wired in)

- Everything unconfirmed is labelled *proposed / conceptual / subject to approval*.
- Founder and leadership bios are clearly marked editable placeholders — verify before publishing.
- The token section publishes **no** prices, volumes, holders, or returns; empty fields stay empty.
- Legal pages carry a visible "must be reviewed by qualified legal professionals" banner.

## Project structure

```
app/                  Pages (App Router) + API routes
  page.tsx            Homepage (all 15 sections)
  updates/            Updates index + individual update pages
  legal/[slug]/       Privacy, Terms, Risk, Digital Asset Disclaimer
  admin/              Protected admin dashboard
  api/                Form endpoints + admin CRUD (validation, honeypot, rate limiting)
components/           One file per homepage section + ui/ primitives + admin/
lib/
  content.ts          ← ALL default website text lives here (typed, editable)
  data.ts             Supabase fetch with graceful fallback to defaults
  supabase.ts         Client helpers (site works without env vars)
  admin-auth.ts       Signed-cookie admin sessions
  rate-limit.ts       In-memory rate limiter
supabase/schema.sql   Database schema + storage bucket
```

To change default text without Supabase, edit `lib/content.ts`.

## Deployment (Vercel)

1. Push the repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) (framework auto-detected).
3. Add the same environment variables from `.env.local` in *Project → Settings →
   Environment Variables*.
4. Deploy. Any host that runs Next.js 16 (Netlify, Railway, a Node server via
   `npm run build && npm start`) works the same way.

Note: rate limiting is in-memory per server instance — fine for a single deployment;
use a shared store (e.g. Upstash) if you scale to many instances.

## Accessibility & motion

- Honors `prefers-reduced-motion` (animations collapse to simple fades).
- Keyboard-navigable: visible focus rings, labelled inputs, ARIA on the video modal and menus.
- Responsive from 375 px phones to wide desktops.
