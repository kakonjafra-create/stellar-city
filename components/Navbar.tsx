"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const LINKS = [
  { href: "#vision", label: "Vision" },
  { href: "#city", label: "City" },
  { href: "#leadership", label: "Leadership" },
  { href: "#technology", label: "Technology" },
  { href: "#token", label: "Token" },
  { href: "#updates", label: "Updates" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ siteName }: { siteName: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  // Only the homepage has a dark hero behind the nav; everywhere else stay solid.
  const transparentAtTop = usePathname() === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || !transparentAtTop ? "glass border-b hairline" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 sm:h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          className="flex items-baseline gap-2 text-sm font-semibold tracking-[0.18em] uppercase text-cream"
        >
          <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-gradient-to-br from-stellar to-violet" />
          {siteName}
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.8125rem] font-medium text-silver/80 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#invest"
            className="rounded-full border border-white/15 px-5 py-2 text-[0.8125rem] font-medium text-cream transition-all duration-300 hover:border-stellar/60 hover:bg-stellar/10"
          >
            Register Interest
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden flex h-11 w-11 items-center justify-center text-cream"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden glass border-b hairline"
          >
            <div className="flex flex-col px-5 pb-8 pt-2">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b hairline py-4 text-base font-medium text-silver transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#invest"
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full border border-stellar/50 bg-stellar/10 px-6 py-3.5 text-center text-sm font-semibold text-cream"
              >
                Register Interest
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
