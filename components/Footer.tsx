import Link from "next/link";
import { Send } from "lucide-react";
import { InstagramIcon, LinkedInIcon, XIcon } from "./ui/social-icons";
import type { SiteContent } from "@/lib/content";

const NAV = [
  { href: "/#vision", label: "Vision" },
  { href: "/#city", label: "City" },
  { href: "/#leadership", label: "Leadership" },
  { href: "/#technology", label: "Technology" },
  { href: "/#token", label: "Token" },
  { href: "/updates", label: "Updates" },
  { href: "/#contact", label: "Contact" },
];

const LEGAL = [
  { href: "/legal/privacy", label: "Privacy Policy" },
  { href: "/legal/terms", label: "Terms of Use" },
  { href: "/legal/risk", label: "Risk Disclosure" },
  { href: "/legal/digital-asset-disclaimer", label: "Digital Asset Disclaimer" },
];

export function Footer({ general }: { general: SiteContent["general"] }) {
  const socials = [
    { url: general.telegramUrl, icon: Send, label: "Telegram" },
    { url: general.xUrl, icon: XIcon, label: "X (Twitter)" },
    { url: general.linkedinUrl, icon: LinkedInIcon, label: "LinkedIn" },
    { url: general.instagramUrl, icon: InstagramIcon, label: "Instagram" },
  ].filter((s) => Boolean(s.url));

  return (
    <footer className="border-t hairline bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-baseline gap-2 text-sm font-semibold tracking-[0.18em] uppercase text-cream">
              <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-gradient-to-br from-stellar to-violet" />
              {general.siteName}
            </p>
            <p className="mt-3 text-sm text-mist">{general.location}</p>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-silver transition-all duration-300 hover:border-stellar/60 hover:text-cream"
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="kicker text-mist">Explore</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-silver/80 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal" className="lg:col-span-4">
            <p className="kicker text-mist">Legal</p>
            <ul className="mt-5 space-y-3">
              {LEGAL.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-silver/80 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 border-t hairline pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-mist/80">{general.footerNote}</p>
          <p className="mt-4 text-xs text-mist/60">
            © {new Date().getFullYear()} {general.siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
