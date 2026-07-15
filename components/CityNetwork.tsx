"use client";

import { useReducedMotion } from "framer-motion";
import {
  Building2,
  CreditCard,
  Landmark,
  TrainFront,
  Users,
  Wrench,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";

/**
 * Conceptual "digital city network": six city systems arranged around a
 * central Stellar hub, joined by softly animated light routes. Purely
 * illustrative — no transaction data, real or fake, is displayed.
 */

const NODES = [
  { icon: Building2, label: "Real estate", x: 50, y: 8 },
  { icon: Users, label: "Residents", x: 89, y: 30 },
  { icon: Landmark, label: "Businesses", x: 89, y: 70 },
  { icon: CreditCard, label: "Payments", x: 50, y: 92 },
  { icon: Wrench, label: "City maintenance", x: 11, y: 70 },
  { icon: TrainFront, label: "Public infrastructure", x: 11, y: 30 },
];

export function CityNetwork({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro: string;
}) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-y hairline bg-navy">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(143,123,255,0.1),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker text-stellar">{kicker}</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-metal text-balance">
            {title}
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-mist">{intro}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto mt-16 aspect-square w-full max-w-xl sm:aspect-[5/4]">
            {/* connection lines */}
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <defs>
                <linearGradient id="net" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#5b8cff" />
                  <stop offset="1" stopColor="#8f7bff" />
                </linearGradient>
              </defs>
              {NODES.map((node, i) => (
                <line
                  key={`base-${i}`}
                  x1="50"
                  y1="50"
                  x2={node.x}
                  y2={node.y}
                  stroke="rgba(139,148,168,0.18)"
                  strokeWidth="0.3"
                />
              ))}
              {!reduce &&
                NODES.map((node, i) => (
                  <line
                    key={`glow-${i}`}
                    x1="50"
                    y1="50"
                    x2={node.x}
                    y2={node.y}
                    stroke="url(#net)"
                    strokeWidth="0.45"
                    strokeLinecap="round"
                    strokeDasharray="6 60"
                    className="animate-route-dash"
                    style={{ animationDelay: `${i * -1.5}s` }}
                  />
                ))}
            </svg>

            {/* central hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full glass border border-stellar/40 shadow-[0_0_60px_rgba(91,140,255,0.35)]">
                {!reduce && (
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full border border-violet/30 animate-node-pulse"
                  />
                )}
                <span className="text-center text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-cream leading-tight">
                  Stellar
                  <br />
                  Network
                </span>
              </div>
            </div>

            {/* system nodes */}
            {NODES.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                >
                  <div className="flex flex-col items-center gap-2.5">
                    <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border hairline border bg-navy-3 text-silver transition-colors duration-300 hover:border-stellar/50 hover:text-cream">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="whitespace-nowrap text-[0.6875rem] sm:text-xs font-medium text-mist">
                      {node.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
