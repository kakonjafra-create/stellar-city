"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import type { HeroContent } from "@/lib/content";
import { ImagePlaceholder } from "./ui/ImagePlaceholder";

/**
 * Full-screen cinematic hero: city image slot, animated city-grid /
 * blockchain-route SVG overlay, oversized headline with a serif accent line.
 */
export function Hero({ content }: { content: HeroContent }) {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 36 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section id="top" className="relative flex min-h-dvh items-end overflow-hidden">
      {/* Media layer */}
      <div className="absolute inset-0">
        <ImagePlaceholder
          src={content.image || undefined}
          alt="Aerial visualization of The Stellar City master plan"
          label="Add hero city image"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_10%,rgba(143,123,255,0.16),transparent_50%)]" />
      </div>

      {/* Animated city grid + routes (decorative, lightweight) */}
      {!reduce && <CityGrid />}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-40 sm:px-8 sm:pb-28">
        <motion.p {...rise(0.1)} className="kicker text-stellar">
          {content.kicker}
        </motion.p>

        <motion.h1
          {...rise(0.25)}
          className="mt-6 text-[13vw] leading-[0.95] font-semibold tracking-[-0.04em] sm:text-7xl lg:text-[6.5rem]"
        >
          <span className="text-metal">{content.headline}</span>
          <br />
          <span className="font-serif italic font-normal tracking-[-0.01em] text-cream">
            {content.headlineAccent}
          </span>
        </motion.h1>

        <motion.p
          {...rise(0.4)}
          className="mt-8 max-w-xl text-base leading-relaxed text-silver/85 sm:text-lg"
        >
          {content.sub}
        </motion.p>

        <motion.div {...rise(0.55)} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#vision"
            className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-cream px-8 text-sm font-semibold text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(91,140,255,0.35)]"
          >
            {content.primaryCta}
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
          </a>
          <a
            href="#presentation"
            className="group inline-flex h-13 items-center justify-center gap-3 rounded-full border border-white/20 px-8 text-sm font-semibold text-cream transition-all duration-300 hover:border-stellar/70 hover:bg-stellar/10"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:border-stellar">
              <Play className="ml-px h-2.5 w-2.5 fill-current" aria-hidden />
            </span>
            {content.secondaryCta}
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-10 w-px bg-gradient-to-b from-transparent via-silver/50 to-transparent" />
        </motion.div>
      )}
    </section>
  );
}

/** Decorative animated overlay: city street grid, glowing routes, map nodes. */
function CityGrid() {
  return (
    <svg
      aria-hidden
      className="absolute inset-0 h-full w-full opacity-40 mix-blend-screen"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {/* faint street grid */}
      <g stroke="rgba(91,140,255,0.16)" strokeWidth="1">
        {[150, 340, 530, 720, 910, 1100, 1290].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="900" />
        ))}
        {[180, 360, 540, 720].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="1440" y2={y} />
        ))}
      </g>

      {/* glowing animated routes */}
      <g stroke="url(#route)" strokeWidth="1.5" strokeLinecap="round">
        <path
          d="M-40 540 H340 V360 H720 V180 H1100"
          strokeDasharray="120 360"
          className="animate-route-dash"
        />
        <path
          d="M1480 720 H910 V540 H530 V720 H150"
          strokeDasharray="90 390"
          className="animate-route-dash"
          style={{ animationDelay: "-4.5s" }}
        />
      </g>

      {/* map nodes */}
      {[
        [340, 360], [720, 180], [910, 540], [530, 720], [1100, 180], [150, 540],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="3.5"
          fill="rgba(143,123,255,0.9)"
          className="animate-node-pulse"
          style={{ animationDelay: `${i * 0.7}s`, transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}

      <defs>
        <linearGradient id="route" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5b8cff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#5b8cff" />
          <stop offset="1" stopColor="#8f7bff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
