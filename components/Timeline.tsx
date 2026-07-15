"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { TimelinePhase } from "@/lib/content";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";

/** Development timeline: a light-filled spine that draws itself as you scroll. */
export function Timeline({
  kicker,
  title,
  intro,
  phases,
}: {
  kicker: string;
  title: string;
  intro: string;
  phases: TimelinePhase[];
}) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHeader kicker={kicker} title={title} intro={intro} />

        <ol ref={ref} className="relative mt-16 space-y-14 pl-8 sm:space-y-16 sm:pl-12">
          {/* spine */}
          <div aria-hidden className="absolute left-[5px] top-1 bottom-1 w-px bg-white/10 sm:left-[7px]" />
          <motion.div
            aria-hidden
            className="absolute left-[5px] top-1 bottom-1 w-px origin-top bg-gradient-to-b from-stellar to-violet sm:left-[7px]"
            style={{ scaleY: reduce ? 1 : lineScale }}
          />

          {phases.map((phase, i) => (
            <Reveal as="li" key={phase.phase} delay={i * 0.05} className="relative">
              <span
                aria-hidden
                className="absolute -left-8 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-stellar bg-ink sm:-left-12 sm:h-[15px] sm:w-[15px]"
              />
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="text-xs font-semibold text-stellar tabular">{phase.phase}</span>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-cream">
                  {phase.title}
                </h3>
                <span
                  className={`rounded-full border px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.15em] ${
                    phase.confirmed
                      ? "border-stellar/40 text-stellar"
                      : "border-white/15 text-mist"
                  }`}
                >
                  {phase.confirmed ? phase.date : `${phase.date} · unconfirmed`}
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-mist">
                {phase.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
